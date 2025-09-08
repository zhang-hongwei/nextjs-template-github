import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  getMealRecordById,
  updateMealRecord,
  deleteMealRecord,
} from "@/database/queries/mealRecords";

const updateMealRecordSchema = z.object({
  description: z.string().optional(),
  location: z.string().optional(),
  rating: z.number().min(0).max(5).optional(),
  calories: z.string().optional(),
  protein: z.string().optional(),
  carbs: z.string().optional(),
  fat: z.string().optional(),
  tags: z.array(z.string()).optional(),
  isPublic: z.number().min(0).max(1).optional(),
});

// GET /api/meal-records/[id] - 获取单个饮食记录
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // 临时使用固定的userId，生产环境需要从session获取
    const userId = "00000000-0000-0000-0000-000000000001";

    const record = await getMealRecordById(params.id);
    if (!record) {
      return NextResponse.json(
        { error: "Meal record not found" },
        { status: 404 }
      );
    }

    // 检查权限
    if (record.userId !== userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json({ data: record });
  } catch (error) {
    console.error("Error fetching meal record:", error);
    return NextResponse.json(
      { error: "Failed to fetch meal record" },
      { status: 500 }
    );
  }
}

// PUT /api/meal-records/[id] - 更新饮食记录
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // 临时使用固定的userId，生产环境需要从session获取
    const userId = "00000000-0000-0000-0000-000000000001";

    // 检查记录是否存在并验证权限
    const existingRecord = await getMealRecordById(params.id);
    if (!existingRecord) {
      return NextResponse.json(
        { error: "Meal record not found" },
        { status: 404 }
      );
    }
    if (existingRecord.userId !== userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const validatedData = updateMealRecordSchema.parse(body);

    const updatedRecord = await updateMealRecord(params.id, validatedData);

    return NextResponse.json({ data: updatedRecord });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error updating meal record:", error);
    return NextResponse.json(
      { error: "Failed to update meal record" },
      { status: 500 }
    );
  }
}

// DELETE /api/meal-records/[id] - 删除饮食记录
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // 临时使用固定的userId，生产环境需要从session获取
    const userId = "00000000-0000-0000-0000-000000000001";

    // 检查记录是否存在并验证权限
    const existingRecord = await getMealRecordById(params.id);
    if (!existingRecord) {
      return NextResponse.json(
        { error: "Meal record not found" },
        { status: 404 }
      );
    }
    if (existingRecord.userId !== userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await deleteMealRecord(params.id);

    return NextResponse.json({ message: "Meal record deleted successfully" });
  } catch (error) {
    console.error("Error deleting meal record:", error);
    return NextResponse.json(
      { error: "Failed to delete meal record" },
      { status: 500 }
    );
  }
}