import http from '@/config/baseRequset'
import { commonStore } from '@/stores/common';
const store = commonStore()
export const addRole = (data: any) => http.post('/role', data).then(res => res.data)

export const getRoleList = (data: any) => http.get('/role', data).then(res => res.data)

export const setMenus = (data: any) => http.post(`/role/setMenu${store.role}`, data).then(res => res.data)

export const findRole = (data: { id: any, [propName: string]: any }) => http.get(`/role/${data.id}?index=${data.index}`).then(res => res.data)

export const delRole = (data: { id: any }) => http.delete(`/role/${data.id}`).then(res => res.data)

export const updateRole = (data: { id: any }) => http.patch(`/role/${data.id}`, data).then(res => res.data)