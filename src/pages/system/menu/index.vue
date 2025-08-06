<template>
  <div>
    <div class="m-2 fixed z-2">
      <el-button @click="openDialog" type="primary" ml-2>添加</el-button>
      <el-button @click="edit" type="primary" ml-2>编辑</el-button>
      <el-button @click="resetItem" type="danger" ml-2>重置选项</el-button>
      <el-button @click="deleteRow" type="danger" ml-2>删除</el-button>
    </div>
    <el-card header="菜单管理" m-4 mt-14 p-2>
      <div>
        <el-tree
          default-expand-all
          show-checkbox
          :data="menuList"
          :props="defaultProps"
          check-strictly
          node-key="id"
          ref="tree"
          @check-change="handleCheckChange"
        />
      </div>
    </el-card>
    <el-dialog v-model="dialogVisible" title="弹框" width="40%">
      <el-form :model="form" :rules="rulesRegister" label-width="70px">
        <el-form-item prop="pMenuname" label="父级菜单">
          <el-input disabled v-model="pMenuname" placeholder="父级菜单"> </el-input>
        </el-form-item>
        <el-form-item prop="menuname" label="菜单名" :required="true">
          <el-input v-model.trim="form.menuname" placeholder="菜单名" />
        </el-form-item>
        <el-form-item prop="path" label="路径">
          <el-input v-model.trim="form.path" placeholder="路径"> </el-input>
        </el-form-item>
        <el-form-item prop="icon" label="图标名称">
          <elIconPick @checkIcon="pickName" :name="form.icon"> </elIconPick>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="close">关闭</el-button>
          <el-button type="primary" @click="save"> 保存 </el-button>
        </span>
      </template>
    </el-dialog>
    <SvgIcon name="Edit" size="20px"></SvgIcon>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive } from 'vue'
import _ from 'lodash'
import { addMenu, updateMenu, delMenu, getMenuList, findMenu } from '@/api/menu'
import type { Router } from 'vue-router'
import type { menu } from './type'
import type { FormRules } from 'element-plus'
import { commonStore } from '@/stores/common'
import elIconPick from '@/components/iconPick/index.vue'
import { useTimeoutFn } from '@vueuse/core'
const pickName = (val: string) => {
  form.icon = val
}

const common = commonStore()
const proxy = inject<any>('proxy')
const total = ref<number>(0)
const router = inject<Router>('router')
let currentMenu = ref<any>({})
let currentMenuList = reactive<any>([])
let pMenuname = ref<string>('')
let tree = ref<any>(null)
let icon = ref<string>('')
//表单
interface formType {
  children?: any[]
  menuname: string
  path: string
  pid: string
  icon: string
  id: string | number
}
const form = reactive<any>({
  children: [],
  menuname: '',
  path: '',
  pid: '0',
  icon: '',
  id: 0
})
const defaultProps = {
  children: 'children',
  label: 'menuname'
}
const rulesRegister = reactive<typeof FormRules>({
  menuname: { type: 'string', message: '菜单名不能为空', trigger: 'blur', required: true },
  path: { type: 'string', message: '路径名称不能为空', trigger: 'blur', required: true }
})

const handleCheckChange = (data: menu, checked: boolean) => {
  // console.log(tree.value.getCheckedKeys(true));

  if (checked) {
    currentMenu.value = data
    currentMenuList.splice(0, 0, data)
  } else {
    _.pullAllWith(currentMenuList, [data], _.isEqual)
  }
}

function resetItem() {
  tree.value.setCheckedKeys([])
}

//清空数据
const resetForm = reactive({ ...form })
//表格数据
const menuList = ref([])
//弹框开关
const dialogVisible = ref<boolean>(false)
const openDialog = () => {
  if (currentMenuList.length > 1) {
    resetItem()
    currentMenuList = []
    common.message('warning', '添加或者编辑时只允许操作一个菜单')
    return false
  } else if (currentMenuList.length == 0) {
    pMenuname.value = ''
    currentMenu.value = {}
  }
  dialogVisible.value = true
  Object.assign(form, resetForm)
  form.pid = currentMenu.value?.id || '0'
  pMenuname.value = currentMenu.value?.menuname ?? ''
}
//初始化表格数据
const init = async () => {
  const list = await getMenuList()
  menuList.value = list?.data ?? []
  total.value = list?.total ?? 0
}
init()

//保存 和修改 表格数据
const save = async () => {
  delete form.children
  let res: { msg: string }
  if (form.id) {
    res = await updateMenu(form)
  } else {
    res = await addMenu(form)
  }
  useTimeoutFn(async () => {
    await init()
    currentMenuList = []
    common.message('success', res.msg)
  }, 200)
  close()
}
//删除
const deleteRow = async () => {
  const arr = common.map<menu, 'id'>(currentMenuList, 'id')
  // const { msg } = await delMenu({ id: currentMenu.value.id })
  const { msg } = await delMenu({ id: arr })
  currentMenuList = []
  useTimeoutFn(async () => {
    await init()
    common.message('success', msg)
  }, 100)
}
//获取 详情
const edit = async () => {
  if (currentMenuList.length == 0) {
    common.message('warning', '需要选中一个菜单进行编辑')
    return false
  } else if (currentMenuList.length > 1) {
    resetItem()
    currentMenuList = []
    common.message('warning', '添加或者编辑时只允许操作一个菜单')
    return false
  }
  pMenuname.value = ''
  dialogVisible.value = true
  if (currentMenu.value?.pid != 0) {
    const { menuname } = await findMenu({ id: currentMenu.value?.pid })
    pMenuname.value = menuname
  }
  Object.assign(form, unref(currentMenu))
}
//关闭弹框
const close = () => {
  dialogVisible.value = false
}
</script>

<style lang="scss" scoped>
[class^='el-icon-fa'],
[class*=' el-icon-fa'] {
  display: inline-block;
  font: normal normal normal 14px/1 FontAwesome !important;
  font-size: inherit;
  text-rendering: auto;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
