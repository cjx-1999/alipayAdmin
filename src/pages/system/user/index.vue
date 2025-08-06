<template>
  <div>
    <el-card header="用户管理" m-4 p-2>
      <div>
        <el-input v-model="search.keyWord" style="width: 300px"></el-input>
        <el-button @click="init" style="margin-left: 10px">搜索</el-button>
        <el-button @click="openDialog" type="primary" style="margin-left: 10px">添加</el-button>
      </div>
      <el-table border :data="tableData" style="width: 100%; margin-top: 30px">
        <el-table-column type="index" label="序号" width="80"></el-table-column>
        <el-table-column prop="username" label="账户" />
        <el-table-column prop="phone" label="手机号" />
        <el-table-column prop="password" label="密码" />
        <el-table-column prop="create_time" label="创建时间" />
        <el-table-column label="操作" width="270" fixed="right">
          <template #default="scope">
            <div v-if="scope.row.username !== 'admin'">
              <el-button type="primary" @click="edit(scope.row)">编辑</el-button>
              <el-button type="primary" @click="deleteRow(scope.row)">删除</el-button>
              <el-button type="primary" @click="setRole(scope.row)">分配角色</el-button>
            </div>
            <div v-else><span>不可操作</span></div>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        @current-change="changeSize"
        style="float: right; margin-top: 10px"
        background
        layout="prev, pager, next"
        :total="total"
      />
    </el-card>
    <el-dialog v-model="dialogVisible" title="弹框" width="50%">
      <el-form :rules="rulesRegister" :model="form" label-width="80px">
        <el-form-item prop="username" label="账号">
          <el-input :disabled="form.id != 0" v-model="form.username" placeholder="名称" />
        </el-form-item>
        <el-form-item prop="password" label="密码">
          <el-input v-model="form.password" placeholder="密码"> </el-input>
        </el-form-item>
        <el-form-item prop="phone" label="手机号">
          <el-input v-model.number="form.phone" placeholder="手机号"> </el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="close">关闭</el-button>
          <el-button type="primary" @click="save"> 保存 </el-button>
        </span>
      </template>
    </el-dialog>
    <el-dialog v-model="dialogVisible1" title="分配角色" width="340px">
      <div>
        <el-select v-model="selectRole" multiple placeholder="Select" style="width: 300px">
          <el-option
            v-for="item in roleList"
            :key="item?.rolename"
            :label="item?.rolename"
            :value="item?.id"
          />
        </el-select>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible1 = false">关闭</el-button>
          <el-button type="primary" @click="saveRole"> 保存 </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, type ComponentPublicInstance } from 'vue'
import { addUser, updateUser, delUser, getList, findUser, setRoles } from '@/api/user'
import type { FormRules } from 'element-plus/es/tokens/form'
import type { UserInfo } from './type'
import { getRoleList } from '@/api/role'

const proxy = inject<any>('proxy')
const total = ref<number>(0)
//搜索框
const search = reactive({
  keyWord: '',
  page: 1,
  pageSize: 10
})
//表单
const form = reactive({
  username: '',
  password: '',
  phone: '',
  id: 0
})
//清空数据
const resetForm = reactive({ ...form })
//表格数据
const tableData = ref([])
//弹框开关
const dialogVisible = ref<boolean>(false)
const openDialog = () => {
  dialogVisible.value = true
  Object.assign(form, resetForm)
}
//初始化表格数据
const init = async () => {
  const list = await getList(search)
  tableData.value = list?.data ?? []
  total.value = list?.total ?? 0
}
init()
const changeSize = (page: any) => {
  search.page = page
  init()
}
//保存 和修改 表格数据
const save = async () => {
  let res
  if (form.id) {
    res = await updateUser(form)
  } else {
    res = await addUser(form)
  }
  message(res.msg)
  close()
  init()
}
//删除表格数据
const deleteRow = async (row: any) => {
  const { msg } = await delUser({ id: row.id })
  message(msg)
  init()
}
//获取 详情
const edit = (row: any) => {
  dialogVisible.value = true
  Object.assign(form, row)
}
//关闭弹框
const close = () => {
  dialogVisible.value = false
}
const message = (msg: string, type: string = 'success') => {
  proxy.$message[type](msg)
}

//获取全部角色
let userinfo = ref<any>()
const roleList = ref<any>([])
let dialogVisible1 = ref(false)
let selectRole = ref<any>([])
//分配角色
const setRole = async (row: UserInfo) => {
  let { username } = row
  userinfo.value = await findUser({ id: username, index: 1 })
  selectRole.value = userinfo.value?.roles?.map((item: any) => {
    return item?.id
  })
  let { data } = await getRoleList({})
  roleList.value = data ?? []
  dialogVisible1.value = true
}
const saveRole = async () => {
  const { msg } = await setRoles({ list: selectRole.value, userid: userinfo.value?.id })
  dialogVisible1.value = false
  message(msg)
}
//手机号验证
let checkPhone = (rule: any, value: string, callback: (arg0?: Error | undefined) => void) => {
  let reg = /^1[345789]\d{9}$/
  if (!reg.test(value)) {
    callback(new Error('请输入11位手机号'))
  } else {
    callback()
  }
}
const rulesRegister = reactive<FormRules>({
  phone: { type: 'number', validator: checkPhone, message: '请输入正确的手机号', trigger: 'blur' }
})
</script>

<style lang="scss" scoped></style>
