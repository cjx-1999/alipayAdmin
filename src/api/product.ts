import http from '@/config/baseRequset'
import type { ProductHierarchy, ProductForm, ProductCategory, Brand, Series } from '@/pages/product/type'

// 获取完整的商品层级结构
export const getProductHierarchy = () =>
    http.get('/maintenance/hierarchy/full')

// 创建商品大类
export const createCategory = (data: Omit<ProductCategory, 'id' | 'brands' | 'type'>) =>
    http.post('/category', data)

// 更新商品大类
export const updateCategory = (id: string, data: Partial<ProductCategory>) =>
    http.patch(`/category/${id}`, data)

// 删除商品大类
export const deleteCategory = (id: string) =>
    http.delete(`/category/${id}`)

// 创建品牌
export const createBrand = (data: Omit<Brand, 'id' | 'series' | 'type'>) =>
    http.post('/brand', data)

// 更新品牌
export const updateBrand = (id: string, data: Partial<Brand>) =>
    http.patch(`/brand/${id}`, data)

// 删除品牌
export const deleteBrand = (id: string) =>
    http.delete(`/brand/${id}`)

// 创建系列
export const createSeries = (data: Omit<Series, 'id' | 'type'>) =>
    http.post('/series', data)

// 更新系列
export const updateSeries = (id: string, data: Partial<Series>) =>
    http.patch(`/series/${id}`, data)

// 删除系列
export const deleteSeries = (id: string) =>
    http.delete(`/series/${id}`) 