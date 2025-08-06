<template>
    <div p-4>
        <el-card header="一次上传单张">
            <el-alert my-4 title="基于el-upload组件完成,一次只能上传一张图片,上传的图片在预览时可以进行下载" type="success" effect="light"
                :closable="false"></el-alert>
            <el-upload class="avatar-uploader" action="/api/upload/album" :on-success="handleAvatarSuccess"
                list-type="picture-card" :before-upload="beforeAvatarUpload" :on-preview="handlePictureCardPreview"
                :on-remove="handleRemove">
                <el-icon>
                    <Plus />
                </el-icon>
            </el-upload>
        </el-card>

        <el-card header="一次上传多张" mt-2>
            <el-alert my-4 title="基于el-upload组件完成,可以同时上传多张图片,上传的图片在预览时可以进行下载" type="success" effect="light"
                :closable="false"></el-alert>
            <el-upload class="avatar-uploader" action="/api/upload/albumMany" :multiple="true"
                :on-success="handleAvatarSuccess" list-type="picture-card" :before-upload="beforeAvatarUpload"
                :on-preview="handlePictureCardPreview" :on-remove="handleRemove">
                <el-icon>
                    <Plus />
                </el-icon>
            </el-upload>
        </el-card>

        <el-dialog v-model="dialogVisible" width="30%" top="5vh">
            <img w-full :src="dialogImageUrl" style="width:100%" alt="Preview Image" />
            <br />
            <el-button type="primary" @click="downloadZip(name)">zip下载</el-button>
            <el-button type="primary" @click="download(name)">下载</el-button>
        </el-dialog>
    </div>

</template>
<script setup lang='ts'>
import { ref, reactive, inject } from 'vue'
import type { UploadProps } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
const proxy = inject<any>('proxy')
const imageUrl = ref('')

const handleAvatarSuccess: typeof UploadProps['onSuccess'] = (
    response: any,
    uploadFile: { raw: Blob | MediaSource; }
) => {
    imageUrl.value = URL.createObjectURL(uploadFile.raw!)
}

const beforeAvatarUpload: typeof UploadProps['beforeUpload'] = (rawFile: { type: string; size: number; }) => {
    // 可以上传jpg jpeg webp png
    const type = ['image/jpeg', 'image/webp', 'image/png']
    if (!type.includes(rawFile.type)) {
        proxy.$message.error('只能上传jpg、webp、png的图片')
        return false
    } else if (rawFile.size / 1024 / 1024 > 2) {
        proxy.$message.error('Avatar picture size can not exceed 2MB!')
        return false
    }
    return true
}

const dialogImageUrl = ref('')
const dialogVisible = ref(false)
let name = ''
const handleRemove: typeof UploadProps['onRemove'] = async (uploadFile: any, uploadFiles: any) => {
    console.log(uploadFile, uploadFiles)
    name = uploadFile.response?.data.name;
    const res = await fetch(`/api/upload/remove?name=${name}`, {
        method: "POST",
        headers: {
            'content-type': 'application/json'
        }
    }).then(res => res.json())
    proxy.$message({
        type: 'success',
        message: res.message
    })
}

const handlePictureCardPreview: typeof UploadProps['onPreview'] = (uploadFile: any) => {
    name = uploadFile.response?.data?.data.name;
    dialogImageUrl.value = uploadFile.url!
    dialogVisible.value = true
}

const useFetch = async (url: string) => {
    const res = await fetch(url).then(res => res.arrayBuffer())
    console.log(res)
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([res], {
        // type:"image/png"
    }))
    a.download = 'jx.zip'
    a.click()
}
//压缩下载
const downloadZip = async (str: string) => {
    console.log(name);
    useFetch(`/api/upload/stream?name=${str}`)
}
//普通下载
const download = async (str: string) => {
    // await fetch(`/api/upload/export?name=${str}`)
    window.open(`/api/upload/export?name=${str}`)
}
</script>
<style scoped></style>
