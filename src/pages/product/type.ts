// 商品大类
export interface ProductCategory {
    id: string;
    name: string;
    description?: string;
    logo?: string;
    sortOrder?: number;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
    brands?: Brand[];
    type?: 'category';
}

// 品牌
export interface Brand {
    id: string;
    name: string;
    categoryId: string;
    description?: string;
    logo?: string;
    sortOrder?: number;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
    series?: Series[];
    type?: 'brand';
}

// 系列
export interface Series {
    id: string;
    name: string;
    brandId?: string;
    description?: string;
    image?: string;
    sortOrder?: number;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
    type?: 'series';
}

// 完整的商品层级结构
export interface ProductHierarchy {
    categories: ProductCategory[];
}

// API响应类型
export interface ApiResponse<T> {
    code: number;
    message: string;
    data: T;
}

// 表单数据
export interface ProductForm {
    id?: string;
    name: string;
    description?: string;
    parentId?: string;
    type: 'category' | 'brand' | 'series';
} 