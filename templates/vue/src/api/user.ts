import { http } from '@/utils/request'
import type { UserInfo } from '@/stores/user'

/** 登录参数 */
export interface LoginParams {
  username: string
  password: string
}

/** 登录响应 */
export interface LoginResult {
  token: string
  userInfo: UserInfo
}

/** 用户登录 */
export function loginApi(data: LoginParams) {
  return http.post<LoginResult>('/auth/login', data)
}

/** 获取用户信息 */
export function getUserInfoApi() {
  return http.get<UserInfo>('/user/info')
}

/** 退出登录 */
export function logoutApi() {
  return http.post('/auth/logout')
}

