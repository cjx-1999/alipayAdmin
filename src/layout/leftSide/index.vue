<template>
  <el-scrollbar height="100vh" class="left-side">
    <el-menu :default-active="store.currentMenu" :router="true" class="el-menu-verticale" :collapse="common.isExpand"
      @select="menuSelect" text-color="#fff">
      <el-menu-item route="/home" index="logo" id="logo">
        <el-icon>
          <SvgIcon name="rabbit" size="40"></SvgIcon>
        </el-icon>
        <template #title>
          <span mx-2 class="text-2xl font-bold ml-4" style="color: var(--el-color-primary)">BREEZE</span>
        </template>
      </el-menu-item>
      <el-menu-item route="/home" index="首页">
        <el-icon size="20px">
          <div i-ic-sharp-home></div>
        </el-icon>
        <template #title>首页</template>
      </el-menu-item>
      <!-- 遍历多级菜单 -->
      <TreeMenu :data="routerList"></TreeMenu>
    </el-menu>
  </el-scrollbar>
</template>

<script setup lang="ts">
import { tabStore } from '@/stores/tabs'
import { useWindowSize } from '@vueuse/core'
import TreeMenu from '@/components/treeMenu/index.vue'
import { commonStore } from '@/stores/common'
import type { menu } from '@/pages/system/menu/type'
import { changeRootVar } from '@/utils/tools'

let { menuList, changExpand } = commonStore()
let common = commonStore()
let routerList: menu[] = menuList
const { width, height } = useWindowSize()
const store = tabStore()
let wd = ref<string>('200px')

watch(width, (val) => {
  if (width.value < 1000) {
    changExpand(true)
  } else {
    changExpand(false)
  }
})

const menuSelect = (...any: any) => {
  const item = any[2]
  if (item.index != 'logo') {
    store.addTab({ routerPath: item.route, title: item.index })
  }
  store.$patch({ currentTab: item.route, currentMenu: item.index })
}

if (common.isExpand) {
  wd.value = 'auto'
} else {
  wd.value = '200px'
}
</script>

<style scoped lang="scss">
.left-side {
  background: #262626;
  height: 100vh;
  overflow: hidden;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
}

:deep(.el-menu) {
  border-right: 0 !important;
  background: #262626 !important;
}

:deep(.el-menu--collapse) {
  background: #262626 !important;
}

:deep(.el-menu-item) {
  background: #262626 !important;
  color: #fff !important;

  &:hover {
    background: #404040 !important;
    color: #fff !important;
  }

  &.is-active {
    background: linear-gradient(135deg, var(--el-color-primary) 0%, #00a497 100%) !important;
    color: #fff !important;
    box-shadow: 0 2px 8px rgba(0, 164, 151, 0.3) !important;
  }
}

:deep(.el-sub-menu) {
  background: #262626 !important;

  .el-sub-menu__title {
    background: #262626 !important;
    color: #fff !important;

    &:hover {
      background: #404040 !important;
      color: #fff !important;
    }
  }
}

:deep(.el-sub-menu.is-active) {
  .el-sub-menu__title {
    background: linear-gradient(135deg, var(--el-color-primary) 0%, #00a497 100%) !important;
    color: #fff !important;
    box-shadow: 0 2px 8px rgba(0, 164, 151, 0.3) !important;
  }
}

:deep(.el-menu--popup) {
  background: #262626 !important;

  .el-menu-item {
    background: #262626 !important;
    color: #fff !important;

    &:hover {
      background: #404040 !important;
      color: #fff !important;
    }

    &.is-active {
      background: linear-gradient(135deg, var(--el-color-primary) 0%, #00a497 100%) !important;
      color: #fff !important;
      box-shadow: 0 2px 8px rgba(0, 164, 151, 0.3) !important;
    }
  }
}

.el-menu-item,
.el-sub-menu {
  width: v-bind(wd) !important;
}

// 确保图标在折叠时也能正确显示
:deep(.el-menu--collapse) {

  .el-menu-item,
  .el-sub-menu__title {
    padding: 0 20px !important;
  }
}
</style>
