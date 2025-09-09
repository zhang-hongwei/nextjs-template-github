import { eq, and, inArray, sql } from "drizzle-orm";
import { getDb } from "../client";
import { 
  roles, 
  permissions, 
  userRoles, 
  rolePermissions,
  type NewRole, 
  type NewPermission 
} from "../schema/auth";
import {
  userPermissions,
  resources
} from "../schema/rbac-extra";
import { users } from "../schema/users";

// ========== 角色相关查询 ==========

export async function createRole(data: NewRole) {
  const db = getDb();
  const [role] = await db.insert(roles).values(data).returning();
  return role;
}

export async function getRoleById(id: string) {
  const db = getDb();
  const [role] = await db.select().from(roles).where(eq(roles.id, id));
  return role ?? null;
}

export async function getRoleByName(name: string) {
  const db = getDb();
  const [role] = await db.select().from(roles).where(eq(roles.name, name));
  return role ?? null;
}

export async function listRoles() {
  const db = getDb();
  return db.select().from(roles).orderBy(roles.created_at);
}

export async function updateRole(id: string, data: Partial<NewRole>) {
  const db = getDb();
  const [role] = await db
    .update(roles)
    .set({ ...data, updated_at: new Date() })
    .where(eq(roles.id, id))
    .returning();
  return role;
}

export async function deleteRole(id: string) {
  const db = getDb();
  // 检查是否为系统角色
  const [role] = await db.select().from(roles).where(eq(roles.id, id));
  if (role?.is_system) {
    throw new Error("Cannot delete system role");
  }
  await db.delete(roles).where(eq(roles.id, id));
}

// ========== 权限相关查询 ==========

export async function createPermission(data: NewPermission) {
  const db = getDb();
  const [permission] = await db.insert(permissions).values(data).returning();
  return permission;
}

export async function getPermissionById(id: string) {
  const db = getDb();
  const [permission] = await db.select().from(permissions).where(eq(permissions.id, id));
  return permission ?? null;
}

export async function getPermissionByCode(code: string) {
  const db = getDb();
  const [permission] = await db.select().from(permissions).where(eq(permissions.code, code));
  return permission ?? null;
}

export async function listPermissions() {
  const db = getDb();
  return db.select().from(permissions).orderBy(permissions.created_at);
}

// ========== 用户角色关联 ==========

export async function assignRoleToUser(userId: string, roleId: string, assignedBy?: string) {
  const db = getDb();
  await db.insert(userRoles).values({
    user_id: userId,
    role_id: roleId,
    assigned_by: assignedBy,
  }).onConflictDoNothing();
}

export async function removeRoleFromUser(userId: string, roleId: string) {
  const db = getDb();
  await db.delete(userRoles).where(
    and(
      eq(userRoles.user_id, userId),
      eq(userRoles.role_id, roleId)
    )
  );
}

export async function getUserRoles(userId: string) {
  const db = getDb();
  return db
    .select({
      id: roles.id,
      name: roles.name,
      description: roles.description,
      is_system: roles.is_system,
      assigned_at: userRoles.assigned_at,
    })
    .from(userRoles)
    .innerJoin(roles, eq(userRoles.role_id, roles.id))
    .where(eq(userRoles.user_id, userId));
}

// ========== 角色权限关联 ==========

export async function assignPermissionToRole(roleId: string, permissionId: string) {
  const db = getDb();
  await db.insert(rolePermissions).values({
    role_id: roleId,
    permission_id: permissionId,
  }).onConflictDoNothing();
}

export async function removePermissionFromRole(roleId: string, permissionId: string) {
  const db = getDb();
  await db.delete(rolePermissions).where(
    and(
      eq(rolePermissions.role_id, roleId),
      eq(rolePermissions.permission_id, permissionId)
    )
  );
}

export async function getRolePermissions(roleId: string) {
  const db = getDb();
  return db
    .select({
      id: permissions.id,
      code: permissions.code,
      name: permissions.name,
      resource: permissions.resource,
      action: permissions.action,
      description: permissions.description,
    })
    .from(rolePermissions)
    .innerJoin(permissions, eq(rolePermissions.permission_id, permissions.id))
    .where(eq(rolePermissions.role_id, roleId));
}

// ========== 用户权限查询（组合） ==========

export async function getUserPermissions(userId: string): Promise<string[]> {
  const db = getDb();
  
  // 1. 获取用户的所有角色
  const userRolesList = await getUserRoles(userId);
  const roleIds = userRolesList.map(r => r.id);
  
  if (roleIds.length === 0) {
    // 如果用户没有角色，只返回直接权限
    const directPerms = await db
      .select({ code: permissions.code })
      .from(userPermissions)
      .innerJoin(permissions, eq(userPermissions.permission_id, permissions.id))
      .where(eq(userPermissions.user_id, userId));
    
    return directPerms.map(p => p.code);
  }
  
  // 2. 获取角色的权限
  const rolePerms = await db
    .select({ code: permissions.code })
    .from(rolePermissions)
    .innerJoin(permissions, eq(rolePermissions.permission_id, permissions.id))
    .where(inArray(rolePermissions.role_id, roleIds));
  
  // 3. 获取用户的直接权限
  const directPerms = await db
    .select({ code: permissions.code })
    .from(userPermissions)
    .innerJoin(permissions, eq(userPermissions.permission_id, permissions.id))
    .where(eq(userPermissions.user_id, userId));
  
  // 4. 合并并去重
  const allPermissions = new Set<string>();
  rolePerms.forEach(p => allPermissions.add(p.code));
  directPerms.forEach(p => allPermissions.add(p.code));
  
  // 5. 检查是否有超级管理员角色
  const isSuperAdmin = userRolesList.some(r => r.name === 'super_admin');
  if (isSuperAdmin) {
    return ['*']; // 返回所有权限通配符
  }
  
  return Array.from(allPermissions);
}

// ========== 用户直接权限 ==========

export async function grantPermissionToUser(
  userId: string, 
  permissionId: string, 
  resourceId?: string,
  grantedBy?: string
) {
  const db = getDb();
  await db.insert(userPermissions).values({
    user_id: userId,
    permission_id: permissionId,
    resource_id: resourceId,
    granted_by: grantedBy,
  }).onConflictDoNothing();
}

export async function revokePermissionFromUser(
  userId: string, 
  permissionId: string,
  resourceId?: string
) {
  const db = getDb();
  const conditions = [
    eq(userPermissions.user_id, userId),
    eq(userPermissions.permission_id, permissionId),
  ];
  
  if (resourceId) {
    conditions.push(eq(userPermissions.resource_id, resourceId));
  }
  
  await db.delete(userPermissions).where(and(...conditions));
}

// ========== 资源权限 ==========

export async function createResource(
  type: string, 
  resourceId: string, 
  ownerId: string
) {
  const db = getDb();
  const [resource] = await db.insert(resources).values({
    type,
    resource_id: resourceId,
    owner_id: ownerId,
  }).returning();
  return resource;
}

export async function getResourceOwner(type: string, resourceId: string) {
  const db = getDb();
  const [resource] = await db
    .select({ owner_id: resources.owner_id })
    .from(resources)
    .where(
      and(
        eq(resources.type, type),
        eq(resources.resource_id, resourceId)
      )
    );
  return resource?.owner_id ?? null;
}

export async function checkUserPermission(
  userId: string, 
  permissionCode: string,
  resourceType?: string,
  resourceId?: string
): Promise<boolean> {
  const userPermissions = await getUserPermissions(userId);
  
  // 超级管理员
  if (userPermissions.includes('*')) {
    return true;
  }
  
  // 检查通配符权限
  const parts = permissionCode.split(':');
  if (parts.length > 1) {
    const wildcardPerm = parts[0] + ':*';
    if (userPermissions.includes(wildcardPerm)) {
      return true;
    }
  }
  
  // 标准权限检查
  if (userPermissions.includes(permissionCode)) {
    return true;
  }
  
  // 检查所有权限限
  if (resourceType && resourceId) {
    const ownPermission = permissionCode + ':own';
    if (userPermissions.includes(ownPermission)) {
      const ownerId = await getResourceOwner(resourceType, resourceId);
      return ownerId === userId;
    }
  }
  
  return false;
}