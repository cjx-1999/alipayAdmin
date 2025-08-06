<template>
    <el-card header="验证码" m-4 p-2>
        <el-form label-width="100px" :model="formLabelAlign" style="max-width: 460px">
            <el-form-item label="账号">
                <el-input v-model="formLabelAlign.name" />
            </el-form-item>
            <el-form-item label="密码">
                <el-input type="password" v-model="formLabelAlign.password" />
            </el-form-item>
            <el-form-item label="验证码">
                <div style="display:flex">
                    <el-input v-model="formLabelAlign.code" />
                    <img @click="resetCode" :src="codeUrl" alt="">
                </div>
            </el-form-item>
            <el-form-item>
                <el-button @click="submit">登录</el-button>
            </el-form-item>
        </el-form>
    </el-card>
</template>
    
<script setup lang='ts'>
import { onMounted, reactive, ref, inject } from 'vue';
const proxy = inject<any>('proxy')

const codeUrl = ref<string>('/api/login/code')

const resetCode = async () => {
    codeUrl.value = codeUrl.value + '?' + Math.random()
}


const formLabelAlign = reactive({
    name: "admin",
    password: "1234565",
    code: ""
})

const submit = async () => {
    const { data } = await fetch('/api/login/createcode', {
        method: "POST",
        body: JSON.stringify(formLabelAlign),
        headers: {
            'content-type': 'application/json'
        }
    }).then(res => res.json())
    // alert('123456')
    proxy.$message({
        type: 'success',
        message: data.message
    })
}





</script>
    
<style scoped>

</style>