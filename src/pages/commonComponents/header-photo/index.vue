<template>
    <div>
        <el-card shadow="always" :body-style="{ padding: '20px' }">
            <el-alert my-4 title="使用了vue-image-crop-upload实现裁剪上传的功能" type="success" effect="light"
                :closable="false"></el-alert>
            <el-button my-4 type="primary" size="default" @click="toggleShow">设置头像</el-button>
            <div>
                <el-avatar mt-2 mr-2 icon="el-icon-user-solid" size="large" shape="square" :src="imgUrl"
                    fit="fill"></el-avatar>
                <el-avatar mt-2 icon="el-icon-user-solid" size="large" shape="circle" :src="imgUrl"
                    fit="fill"></el-avatar>
            </div>
            <my-upload field="file" @crop-success="cropSuccess" @crop-upload-success="cropUploadSuccess" v-model="show"
                @crop-upload-fail="cropUploadFail" :width="300" :height="300" url="/api/upload/album"
                img-format="webp"></my-upload>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import 'babel-polyfill'; // es6 shim
import { baseUrl } from '@/config/baseUrl';
import myUpload from 'vue-image-crop-upload';
const show = ref<boolean>(false)
const headers = reactive({
    smail: '*_~'
})
const file = ref<string>('')
const imgUrl = ref<string>(`${baseUrl}/jximg/1671599786714.webp`)
function toggleShow() {
    console.log('改变显示状态');
    show.value = !show.value;
}

function cropSuccess(url: string, field: any) {
    file.value = url;
}

function cropUploadSuccess(jsonData: { data: { data: { name: any } } }, field: string) {
    console.log(jsonData.data.data?.name);

    imgUrl.value = `/api/jximg/${jsonData.data.data?.name}`;
}

function cropUploadFail(status: any, field: string) {
    console.log('-------- upload fail --------');
    console.log(status);
    console.log('field: ' + field);
}


</script>