import { API_PREFIX } from "@/const/prefix";
import { post, get } from "@/lib/fetch";
import type { GetV1ApiLoginVerifyQuery, LoginVerifyResponse } from "./types";

/**
 * @description 登录验证接口
 * @name getV1ApiLoginVerify
 * @summary 用户登录验证
 * @request GET:/login/verify
 */
export async function getV1ApiLoginVerify(
  query: GetV1ApiLoginVerifyQuery
): Promise<LoginVerifyResponse> {
  return get(`${API_PREFIX}/login/verify`, query);
}
