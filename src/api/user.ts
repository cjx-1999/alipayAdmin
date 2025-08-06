import http from '@/config/baseRequset'
import type { Role } from '@/pages/system/role/type'
import { commonStore } from '@/stores/common'
const store = commonStore()
console.log(store.userInfo)
export const addUser = (data: any) => http.post(`/user${store.role}`, data).then((res) => res.data)

export const setRoles = (data: any) =>
  http
    .post(`/user/setRole${store.role}username=${store.userInfo.username}`, data)
    .then((res) => res.data)

export const getList = (data: any) => http.get(`/user${store.role}`, data).then((res) => res.data)

export const findUser = (data: { id: any; [propName: string]: any }) =>
  http.get(`/user/${data.id}${store.role}index=${data.index}`).then((res) => res.data)

export const delUser = (data: { id: any }) =>
  http.delete(`/user/${data.id}${store.role}`).then((res) => res.data)

export const updateUser = (data: { id: any }) =>
  http.patch(`/user/${data.id}${store.role}`, data).then((res) => res.data)
