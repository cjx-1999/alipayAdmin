import http from '@/config/baseRequset'

export const login = (data: any) => http.post('/login', data).then(res => res.data)

export const register = (data: any) => http.post('/login/createUser', data).then(res => res.data)