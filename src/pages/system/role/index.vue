<template>
  <div>
    <el-card header="角色管理" m-4 p-2>
      <div>
        <el-input v-model="search.keyWord" style="width: 300px"></el-input>
        <el-button @click="init" style="margin-left: 10px">搜索</el-button>
        <el-button @click="openDialog" type="primary" style="margin-left: 10px">添加</el-button>
      </div>
      <el-table border :data="tableData" style="width: 100%; margin-top: 30px">
        <!-- <el-table-column prop="id" label="uuid" /> -->
        <el-table-column type="index" label="序号" width="80"></el-table-column>
        <el-table-column prop="rolename" label="角色名" />
        <el-table-column prop="desc" label="描述" />
        <el-table-column prop="create_time" label="创建时间" />
        <el-table-column label="操作">
          <template #default="scope">
            <div v-if="scope.row.rolename !== 'root'">
              <el-button type="primary" @click="edit(scope.row)">编辑</el-button>
              <el-button type="primary" @click="deleteRow(scope.row)">删除</el-button>
              <el-button type="primary" style="margin-left: 16px" @click="open(scope.row)">
                分配菜单
              </el-button>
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
    <!-- 弹窗 -->
    <el-dialog v-model="dialogVisible" title="弹框" width="40%">
      <el-form :model="form" label-width="70px">
        <el-form-item prop="rolename" label="角色名" :required="true">
          <el-input :disabled="form.id != 0" v-model="form.rolename" placeholder="角色名" />
        </el-form-item>
        <el-form-item prop="desc" label="描述">
          <el-input v-model="form.desc" placeholder="描述"> </el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="close">关闭</el-button>
          <el-button type="primary" @click="save"> 保存 </el-button>
        </span>
      </template>
    </el-dialog>
    <!--  -->
    <el-drawer v-model="drawer" :direction="direction">
      <template #title>
        <h4>分配菜单</h4>
      </template>
      <template #default>
        <div>
          <el-tree
            default-expand-all
            show-checkbox
            :data="menuList"
            :props="defaultProps"
            node-key="id"
            ref="tree"
            check-strictly
            @check-change="handleCheckChange"
          />
        </div>
      </template>
      <template #footer>
        <div style="flex: auto">
          <el-button @click="cancelClick">关闭</el-button>
          <el-button type="primary" @click="confirmClick">保存</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { getMenuList } from '@/api/menu'
import { addRole, updateRole, delRole, getRoleList, findRole, setMenus } from '@/api/role'
import type { menu } from '../menu/type'
import type { Role } from './type'
import { useTimeoutFn } from '@vueuse/core'

const proxy = inject<any>('proxy')
const total = ref<number>(0)
let tree = ref<any>(null)
let menuList = reactive([])
let currentMenuList = reactive<any>([])

const defaultProps = {
  children: 'children',
  label: 'menuname'
}

const handleCheckChange = (data: menu, checked: boolean) => {
  // console.log(tree.value.getCheckedKeys(true));
  let id = data.id
  if (checked) {
    if (!currentMenuList.includes(id)) {
      currentMenuList.push(id)
    }
  } else {
    let index = currentMenuList.indexOf(id)
    if (index !== -1) {
      currentMenuList.splice(index, 1)
      console.log(currentMenuList)
    }
  }
  // console.log(currentMenuList, 'currentMenuList');
}
//搜索框
const search = reactive({
  keyWord: '',
  page: 1,
  pageSize: 10
})
//表单
const form = reactive({
  rolename: '',
  desc: '',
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
  const list = await getRoleList(search)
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
    res = await updateRole(form)
  } else {
    res = await addRole(form)
  }
  message(res.msg)
  close()
  init()
}
//删除表格数据
const deleteRow = async (row: Role) => {
  const { msg } = await delRole({ id: row.id })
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

const drawer = ref(false)
// "ltr" | "rtl" | "ttb" | "btt"
const direction = ref<any>('ltr')
const radio1 = ref('Option 1')
let info = ref<Role>()

//分配菜单
const open = async (row: Role) => {
  currentMenuList = []
  let { rolename } = row
  info.value = await findRole({ id: rolename, index: 1 })
  const menus = info.value?.menus ?? []
  const idList = menus.map((item) => item.id) //选中的id
  const list = await getMenuList()
  menuList = list?.data ?? []
  if (menuList.length != 0) {
    useTimeoutFn(() => {
      tree.value.setCheckedKeys(idList)
    }, 100)
  }
  drawer.value = true
}

function cancelClick() {
  drawer.value = false
}
async function confirmClick() {
  const { msg } = await setMenus({ list: currentMenuList, roleid: info.value?.id })
  message(msg)
  drawer.value = false
}

const message = (msg: string, type: string = 'success') => {
  proxy.$message({
    type: type,
    message: msg
  })
}
</script>

<style lang="scss" scoped></style>
