<template>
    <div class="product-management">
        <div class="header">
            <h2>商品管理</h2>
            <el-button type="primary" @click="handleAddCategory">
                <el-icon>
                    <Plus />
                </el-icon>
                添加商品大类
            </el-button>
        </div>

        <div class="table-card">
            <div v-if="loading" class="loading-container">
                <el-icon class="is-loading">
                    <Loading />
                </el-icon>
                <span>加载中...</span>
            </div>
            <el-table v-else :data="flattenedData" style="width: 100%" row-key="id" empty-text="暂无数据"
                :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" :row-class-name="getRowClassName"
                size="small">
                <!-- 序号列 -->
                <!-- <el-table-column type="index" label="展开" width="50" align="center" /> -->
                <!-- 名称列 -->
                <el-table-column prop="name" label="名称" min-width="80">
                    <template #default="{ row }">
                        <div class="name-cell">
                            <span class="name-text">{{ row.name }}</span>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="image" label="图片" min-width="80" align="center">
                    <template #default="{ row }">
                        <div class="image-cell">
                            <el-image v-if="row.image" :src="row.image" fit="cover" class="product-image"
                                @click="previewTableImage(row.image)" />
                            <div v-else class="no-image">
                                <el-icon>
                                    <Picture />
                                </el-icon>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <!-- 创建时间列 -->
                <el-table-column prop="createdAt" label="创建时间" min-width="80">
                    <template #default="{ row }">
                        <span>{{ formatDate(row.createdAt) }}</span>
                    </template>
                </el-table-column>

                <!-- 操作列 -->
                <el-table-column label="操作" width="280" fixed="right">
                    <template #default="{ row }">
                        <div class="action-buttons">
                            <!-- 商品大类的操作 -->
                            <template v-if="row.type === 'category'">
                                <el-button size="small" type="primary" @click="handleAddBrand(row)">
                                    <el-icon>
                                        <Plus />
                                    </el-icon>添加品牌
                                </el-button>
                                <el-button size="small" type="warning" @click="handleEdit(row)">
                                    <el-icon>
                                        <Edit />
                                    </el-icon>编辑
                                </el-button>
                                <el-button size="small" type="danger" @click="handleDelete(row)">
                                    <el-icon>
                                        <Delete />
                                    </el-icon>删除
                                </el-button>
                            </template>

                            <!-- 品牌的操作 -->
                            <template v-else-if="row.type === 'brand'">
                                <el-button size="small" type="primary" @click="handleAddSeries(row)">
                                    <el-icon>
                                        <Plus />
                                    </el-icon>添加系列
                                </el-button>
                                <el-button size="small" type="warning" @click="handleEdit(row)">
                                    <el-icon>
                                        <Edit />
                                    </el-icon>编辑
                                </el-button>
                                <el-button size="small" type="danger" @click="handleDelete(row)">
                                    <el-icon>
                                        <Delete />
                                    </el-icon>删除
                                </el-button>
                            </template>

                            <!-- 系列的操作 -->
                            <template v-else>
                                <el-button size="small" type="warning" @click="handleEdit(row)">
                                    <el-icon>
                                        <Edit />
                                    </el-icon>编辑
                                </el-button>
                                <el-button size="small" type="danger" @click="handleDelete(row)">
                                    <el-icon>
                                        <Delete />
                                    </el-icon>删除
                                </el-button>
                            </template>
                        </div>
                    </template>
                </el-table-column>
            </el-table>
        </div>

        <!-- 添加/编辑对话框 -->
        <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px" @close="resetForm" :z-index="2000">
            <el-form ref="formRef" :model="formData" :rules="formRules" label-width="80px">
                <el-form-item label="名称" prop="name">
                    <el-input v-model="formData.name" placeholder="请输入名称" />
                </el-form-item>
                <!-- <el-form-item label="描述" prop="description">
                    <el-input v-model="formData.description" type="textarea" :rows="3" placeholder="请输入描述" />
                </el-form-item> -->
                <el-form-item label="图片" prop="image">
                    <div class="image-upload-container">
                        <el-upload class="image-uploader" :show-file-list="false" :auto-upload="true"
                            :http-request="customUpload" :before-upload="beforeImageUpload" accept="image/*"
                            ref="uploadRef">
                            <img v-if="formData.image" :src="formData.image" class="uploaded-image"
                                @click="previewImage" />
                            <el-icon v-else class="upload-icon">
                                <Plus />
                            </el-icon>
                        </el-upload>

                        <!-- 删除图片按钮 -->
                        <div v-if="formData.image" class="image-actions">
                            <el-button size="small" type="danger" @click="handleDeleteFormImage"
                                class="delete-image-btn">
                                <el-icon>
                                    <Delete />
                                </el-icon>
                                删除图片
                            </el-button>
                        </div>
                    </div>
                    <div class="upload-tip">
                        <el-text size="small" type="info">支持 jpg、png、webp 格式，文件大小不超过 2MB</el-text>
                    </div>
                </el-form-item>
            </el-form>
            <template #footer>
                <span class="dialog-footer">
                    <el-button @click="dialogVisible = false">取消</el-button>
                    <el-button type="primary" @click="handleSubmit" :loading="submitting">确定</el-button>
                </span>
            </template>
        </el-dialog>

        <!-- 全局图片预览组件 -->
        <el-image-viewer v-if="previewVisible" :url-list="[previewImageUrl]" :initial-index="0"
            @close="previewVisible = false" :z-index="99999" />
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules, ElImageViewer } from 'element-plus'
import { Plus, Edit, Delete, Folder, Star, Collection, Picture, Loading } from '@element-plus/icons-vue'
import { getProductHierarchy, createCategory, updateCategory, deleteCategory, createBrand, updateBrand, deleteBrand, createSeries, updateSeries, deleteSeries } from '@/api/product'
import http from '@/config/baseRequset'

// 类型定义
interface ProductCategory {
    id: string;
    name: string;
    description?: string;
    image?: string;
    sortOrder?: number;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
    brands?: Brand[];
    type?: 'category';
}

interface Brand {
    id: string;
    name: string;
    categoryId: string;
    description?: string;
    image?: string;
    sortOrder?: number;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
    series?: Series[];
    type?: 'brand';
}

interface Series {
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

interface ProductForm {
    id?: string;
    name: string;
    description?: string;
    image?: string;
    parentId?: string;
    type: 'category' | 'brand' | 'series';
}

// 响应式数据
const loading = ref(false)
const submitting = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('')
const formRef = ref<FormInstance>()
const productData = ref<ProductCategory[]>([])
const previewVisible = ref(false)
const previewImageUrl = ref('')

// 表单数据
const formData = reactive<ProductForm>({
    id: '',
    name: '',
    description: '',
    image: '',
    parentId: '',
    type: 'category'
})

// 表单验证规则
const formRules: FormRules = {
    name: [
        { required: true, message: '请输入名称', trigger: 'blur' },
        { min: 1, max: 50, message: '名称长度在 1 到 50 个字符', trigger: 'blur' }
    ],
    description: [
        { max: 200, message: '描述长度不能超过 200 个字符', trigger: 'blur' }
    ]
}

// 获取商品数据
const fetchProductData = async () => {
    loading.value = true
    try {
        const response = await getProductHierarchy()
        console.log('API返回的完整响应:', response)

        const categories = response.data.data || []
        console.log('提取的categories:', categories)

        if (Array.isArray(categories)) {
            productData.value = categories
            processDataWithType(productData.value)
            console.log('处理后的数据:', productData.value)
        } else {
            console.error('categories不是数组:', categories)
            productData.value = []
        }
    } catch (error) {
        ElMessage.error('获取商品数据失败')
        console.error('获取商品数据失败:', error)
        productData.value = []
    } finally {
        loading.value = false
    }
}

// 为数据添加type标识
const processDataWithType = (categories: ProductCategory[]) => {
    categories.forEach(category => {
        category.type = 'category'
        if (category.brands) {
            category.brands.forEach((brand: any) => {
                brand.type = 'brand'
                if (brand.series) {
                    brand.series.forEach((series: any) => {
                        series.type = 'series'
                    })
                }
            })
        }
    })
}

// 将三级结构数据扁平化为树形结构
const flattenedData = computed(() => {
    const result: any[] = []

    productData.value.forEach(category => {
        const categoryNode = {
            ...category,
            type: 'category',
            children: [] as any[]
        }

        if (category.brands && category.brands.length > 0) {
            category.brands.forEach((brand: any) => {
                const brandNode = {
                    ...brand,
                    type: 'brand',
                    children: [] as any[]
                }

                if (brand.series && brand.series.length > 0) {
                    brand.series.forEach((series: any) => {
                        const seriesNode = {
                            ...series,
                            type: 'series'
                        }
                        console.log('系列节点:', seriesNode)
                        brandNode.children.push(seriesNode)
                    })
                }

                categoryNode.children.push(brandNode)
            })
        }

        result.push(categoryNode)
    })

    console.log('扁平化后的数据:', result)
    return result
})

// 格式化日期
const formatDate = (dateStr: string) => {
    if (!dateStr) return '-'
    return new Date(dateStr).toLocaleString('zh-CN')
}

// 图片上传成功回调（已废弃，使用customUpload替代）
// const handleImageSuccess = (response: any) => {
//     if (response.code === 200) {
//         formData.image = response.data.url || response.data
//         ElMessage.success('图片上传成功')
//     } else {
//         ElMessage.error('图片上传失败')
//     }
// }

// 图片上传错误回调（已废弃，使用customUpload替代）
// const handleImageError = () => {
//     ElMessage.error('图片上传失败')
// }

const uploadRef = ref()

// 自定义上传方法
const customUpload = async (options: any) => {
    try {
        // 立即上传文件
        const uploadFormData = new FormData()
        uploadFormData.append('file', options.file)

        const response = await http.post('/upload/album', uploadFormData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })

        const result = response.data

        if (result.data && result.code === 200) {
            const imageUrl = result.data.url
            formData.image = imageUrl
            console.log('图片上传成功，URL:', imageUrl)
            ElMessage.success('图片上传成功')

            // 调用成功回调
            if (options.onSuccess) {
                options.onSuccess(result)
            }
        } else {
            ElMessage.error('图片上传失败')
            if (options.onError) {
                options.onError(new Error('上传失败'))
            }
        }
    } catch (error) {
        console.error('customUpload 错误:', error)
        ElMessage.error('图片上传失败')
        if (options.onError) {
            options.onError(error)
        }
    }
}

// 预览图片
const previewImage = () => {
    if (formData.image) {
        previewImageUrl.value = formData.image
        previewVisible.value = true
    }
}

// 预览表格中的图片
const previewTableImage = (imageUrl: string) => {
    if (imageUrl) {
        previewImageUrl.value = imageUrl
        previewVisible.value = true
    }
}

// 删除表单中的图片
const handleDeleteFormImage = async () => {
    try {
        await ElMessageBox.confirm(
            '确定要删除这张图片吗？',
            '确认删除',
            {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            }
        )

        // 如果有图片URL，直接删除线上的图片
        if (formData.image) {
            try {
                // 从图片URL中提取文件名
                const imageUrl = formData.image
                const filename = imageUrl.split('/').pop()

                const response = await http.delete(`/upload/remove?name=${filename}`)
                const result = response.data

                if (result.data && result.code === 200) {
                    ElMessage.success('图片删除成功')
                } else {
                    ElMessage.error('图片删除失败')
                    return
                }
            } catch (error) {
                ElMessage.error('图片删除失败')
                console.error('图片删除失败:', error)
                return
            }
        }

        // 清除表单中的图片
        formData.image = ''
        ElMessage.success('图片已删除')
    } catch (error) {
        // 用户取消删除
    }
}

// 图片上传前验证
const beforeImageUpload = (file: File) => {
    const isImage = file.type.startsWith('image/')
    const isLt2M = file.size / 1024 / 1024 < 2

    if (!isImage) {
        ElMessage.error('只能上传图片文件!')
        return false
    }
    if (!isLt2M) {
        ElMessage.error('图片大小不能超过 2MB!')
        return false
    }
    return true
}

// 获取行样式类名
const getRowClassName = ({ row }: { row: any }) => {
    console.log('行数据:', row)
    console.log('行类型:', row.type)
    if (row.type === 'category') {
        console.log('应用category-row样式')
        return 'category-row'
    }
    if (row.type === 'brand') {
        console.log('应用brand-row样式')
        return 'brand-row'
    }
    if (row.type === 'series') {
        console.log('应用series-row样式')
        return 'series-row'
    }
    console.log('未找到匹配的类型，返回空字符串')
    return ''
}

// 添加商品大类
const handleAddCategory = () => {
    dialogTitle.value = '添加商品大类'
    formData.type = 'category'
    formData.id = ''
    formData.parentId = ''
    formData.image = ''
    dialogVisible.value = true
}

// 添加品牌
const handleAddBrand = (category: any) => {
    dialogTitle.value = '添加品牌'
    formData.type = 'brand'
    formData.id = ''
    formData.parentId = category.id
    formData.image = ''
    dialogVisible.value = true
}

// 添加系列
const handleAddSeries = (brand: any) => {
    dialogTitle.value = '添加系列'
    formData.type = 'series'
    formData.id = ''
    formData.parentId = brand.id
    formData.image = ''
    dialogVisible.value = true
}

// 编辑
const handleEdit = (row: any) => {
    dialogTitle.value = '编辑'
    formData.id = row.id
    formData.name = row.name
    formData.description = row.description || ''
    formData.image = row.image || ''
    formData.type = row.type || 'category'
    dialogVisible.value = true
}

// 删除
const handleDelete = async (row: any) => {
    try {
        await ElMessageBox.confirm(
            `确定要删除"${row.name}"吗？`,
            '确认删除',
            {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            }
        )

        let success = false
        switch (row.type) {
            case 'category':
                await deleteCategory(row.id)
                success = true
                break
            case 'brand':
                await deleteBrand(row.id)
                success = true
                break
            case 'series':
                await deleteSeries(row.id)
                success = true
                break
        }

        if (success) {
            ElMessage.success('删除成功')
            await fetchProductData()
        }
    } catch (error) {
        if (error !== 'cancel') {
            ElMessage.error('删除失败')
            console.error('删除失败:', error)
        }
    }
}

// 提交表单
const handleSubmit = async () => {
    if (!formRef.value) return

    try {
        await formRef.value.validate()
        submitting.value = true

        // 直接使用formData.image，因为已经上传过了
        let imageUrl = formData.image

        let success = false
        if (formData.id) {
            // 编辑
            switch (formData.type) {
                case 'category':
                    await updateCategory(formData.id, {
                        name: formData.name,
                        description: formData.description,
                        image: imageUrl,
                        isActive: true,
                        sortOrder: 0
                    } as any)
                    success = true
                    break
                case 'brand':
                    await updateBrand(formData.id, {
                        name: formData.name,
                        description: formData.description,
                        image: imageUrl,
                        isActive: true,
                        sortOrder: 0
                    } as any)
                    success = true
                    break
                case 'series':
                    await updateSeries(formData.id, {
                        name: formData.name,
                        description: formData.description,
                        image: imageUrl,
                        isActive: true,
                        sortOrder: 0
                    } as any)
                    success = true
                    break
            }
        } else {
            // 新增
            switch (formData.type) {
                case 'category':
                    await createCategory({
                        name: formData.name,
                        description: formData.description,
                        image: imageUrl,
                        isActive: true,
                        sortOrder: 0
                    } as any)
                    success = true
                    break
                case 'brand':
                    await createBrand({
                        name: formData.name,
                        description: formData.description,
                        categoryId: formData.parentId!,
                        image: imageUrl,
                        isActive: true,
                        sortOrder: 0
                    } as any)
                    success = true
                    break
                case 'series':
                    await createSeries({
                        name: formData.name,
                        description: formData.description,
                        brandId: formData.parentId!,
                        image: imageUrl,
                        isActive: true,
                        sortOrder: 0
                    } as any)
                    success = true
                    break
            }
        }

        if (success) {
            ElMessage.success(formData.id ? '更新成功' : '添加成功')
            dialogVisible.value = false
            await fetchProductData()
        }
    } catch (error) {
        ElMessage.error('操作失败')
        console.error('操作失败:', error)
    } finally {
        submitting.value = false
    }
}

// 重置表单
const resetForm = () => {
    if (formRef.value) {
        formRef.value.resetFields()
    }
    Object.assign(formData, {
        id: '',
        name: '',
        description: '',
        image: '',
        parentId: '',
        type: 'category'
    })
}

// 页面加载时获取数据
onMounted(() => {
    productData.value = []
    fetchProductData()
})
</script>

<style scoped lang="scss">
// 确保图片预览在最上层
:global(.el-image-viewer) {
    z-index: 99999 !important;
}

.product-management {
    padding: 20px;

    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;

        h2 {
            margin: 0;
            color: var(--el-text-color-primary);
        }
    }

    .table-card {
        border-radius: 12px;
        border: 1px solid #e4e7ed;

        .image-cell {
            display: flex;
            align-items: center;
            justify-content: center;

            .product-image {
                width: 50px;
                height: 50px;
                border-radius: 4px;
                object-fit: cover;
            }

            .no-image {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 50px;
                height: 50px;
                border: 1px dashed #d9d9d9;
                border-radius: 4px;
                color: #999;
                font-size: 16px;
            }
        }

        .name-cell {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-left: 30px;

            .category-icon {
                color: var(--el-color-primary);
                font-size: 16px;
            }

            .brand-icon {
                color: var(--el-color-warning);
                font-size: 14px;
            }

            .series-icon {
                color: var(--el-color-success);
                font-size: 12px;
            }

            .name-text {
                font-weight: 500;
            }
        }

        .action-buttons {
            display: flex;
            gap: 6px;
        }

        // 层级样式
        :deep(.category-row) {
            background-color: #f0f8ff;
            border-left: 4px solid #409eff;
            font-weight: 600;
            margin: 2px 0;

            .el-table__expand-icon {
                color: #409eff;
            }

            .name-text {
                color: #303133;
            }

            .el-table__cell {
                color: #303133;
            }
        }

        :deep(.brand-row) {
            background-color: #fdf6ec;
            border-left: 4px solid #e6a23c;
            font-weight: 500;
            margin: 1px 0;

            .el-table__expand-icon {
                color: #e6a23c;
            }

            .name-text {
                color: #303133;
            }

            .el-table__cell {
                color: #303133;
            }
        }

        :deep(.series-row) {
            background-color: #e8f5e8;
            border-left: 6px solid #67c23a;
            font-weight: 400;
            margin: 1px 0;

            .el-table__expand-icon {
                color: #67c23a;
            }

            .name-text {
                color: #303133;
            }

            .el-table__cell {
                color: #303133;
            }
        }

        // 调整表格行高
        :deep(.el-table__row) {
            height: 50px;
        }

        // 优化展开箭头样式
        :deep(.el-table__expand-icon) {
            font-size: 14px;
            font-weight: bold;
        }

        // 优化表格整体样式
        :deep(.el-table) {
            border-radius: 12px;
            overflow: hidden;
            background: transparent;
            border: none;
            z-index: 1;
        }

        :deep(.el-table__header) {
            background-color: #f5f7fa;
        }

        :deep(.el-table__header th) {
            background-color: #f5f7fa;
            color: #606266;
            font-weight: 600;
            border-bottom: 1px solid #ebeef5;
            padding: 12px 0;
        }

        :deep(.el-table__body) {
            background: transparent;
        }

        :deep(.el-table__row) {
            background: transparent;
            border: none;
            transition: all 0.3s ease;
        }

        :deep(.el-table__cell) {
            border: none;
            padding: 12px 0;
            background: transparent;
        }

        // 确保层级样式优先级
        :deep(.el-table__row.category-row) {
            background-color: #f0f8ff !important;
            border-left: 4px solid #409eff !important;
            font-weight: 600 !important;
        }

        :deep(.el-table__row.brand-row) {
            background-color: #fdf6ec !important;
            border-left: 4px solid #e6a23c !important;
            font-weight: 500 !important;
        }

        :deep(.el-table__row.series-row) {
            background-color: #e8f5e8 !important;
            border-left: 6px solid #67c23a !important;
            font-weight: 400 !important;
            color: #303133 !important;
        }

        // 确保展开图标颜色
        :deep(.category-row .el-table__expand-icon) {
            color: #409eff !important;
        }

        :deep(.brand-row .el-table__expand-icon) {
            color: #e6a23c !important;
        }

        :deep(.series-row .el-table__expand-icon) {
            color: #67c23a !important;
        }



        // 优化按钮样式
        :deep(.el-button--small) {
            padding: 6px 12px;
            font-size: 12px;
            border-radius: 4px;
            font-weight: 500;
            transition: all 0.2s ease;

            &:hover {
                transform: translateY(-1px);
            }
        }

        .action-buttons {
            display: flex;
            gap: 6px;
            flex-wrap: wrap;
        }
    }
}

.image-upload-container {
    display: flex;
    flex-direction: column;
    gap: 10px;

    .image-uploader {
        .uploaded-image {
            width: 100px;
            height: 100px;
            display: block;
            border-radius: 4px;
            object-fit: cover;
            border: 1px solid #e4e7ed;
        }

        .upload-icon {
            font-size: 28px;
            color: #8c939d;
            width: 100px;
            height: 100px;
            text-align: center;
            border: 1px dashed #d9d9d9;
            border-radius: 4px;
            cursor: pointer;
            position: relative;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;

            &:hover {
                border-color: var(--el-color-primary);
                color: var(--el-color-primary);
            }
        }
    }

    .image-actions {
        display: flex;
        gap: 8px;

        .delete-image-btn {
            padding: 4px 8px;
            font-size: 12px;
        }
    }
}

// 确保图片预览在最上层
:deep(.el-image-viewer) {
    z-index: 99999 !important;
}

// 确保表格层级较低
:deep(.el-table) {
    z-index: 1 !important;
}

.upload-tip {
    margin-top: 8px;
    color: #909399;
    font-size: 12px;
}

.loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px;
    color: var(--el-text-color-secondary);

    .el-icon {
        font-size: 24px;
        margin-bottom: 8px;
        animation: rotate 1s linear infinite;
    }
}

@keyframes rotate {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}
</style>