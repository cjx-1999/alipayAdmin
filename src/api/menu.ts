import http from '@/config/baseRequset'
import { commonStore } from '@/stores/common';
const store = commonStore()
export const addMenu = (data: any) => http.post(`/menu${store.role}`, data).then(res => res.data)

export const getMenuList = (data?: any) => http.get(`/menu${store.role}`, data).then(res => res.data)

export const delMenu = (data: { id: string[] | string }) => http.delete(`/menu${store.role}`, data).then(res => res.data)

export const findMenu = (data: { id: any }) => http.get(`/menu/${data.id}${store.role}`).then(res => res.data)

export const updateMenu = (data: { id: any }) => http.patch(`/menu/${data.id}${store.role}`, data).then(res => res.data)