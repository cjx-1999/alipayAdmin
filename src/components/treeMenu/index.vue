<template>
  <component v-for="item in data" :route="item.path" :index="String(item.menuname)"
    :is="item.children != undefined ? 'el-sub-menu' : 'el-menu-item'">
    <el-icon v-if="item?.icon && item.children == undefined">
      <SvgIcon :name="item?.icon"></SvgIcon>
    </el-icon>
    <template #title>
      <el-icon v-if="item?.icon && item.children != undefined" size="20px">
        <SvgIcon :name="item?.icon"></SvgIcon>
      </el-icon>
      <span>{{ item.menuname }}</span>
    </template>
    <TreeMenu @tree-nodeClick="treeClick" v-if="JSON.stringify(item.children) !== '[]'" :data="item.children">
    </TreeMenu>
  </component>
</template>
<script lang="ts" setup>
import type { Menu } from '@/stores/type'
import TreeMenu from '@/components/treeMenu/index.vue'

type props = {
  data?: Menu[]
}

const emit = defineEmits(['tree-nodeClick'])
const treeClick = (treeList: Menu) => {
  emit('tree-nodeClick', treeList)
}

defineProps<props>()
</script>
<style scoped lang="scss">
// 确保TreeMenu组件在侧边栏中正确显示
:deep(.el-menu-item) {
  background: var(--left-side-bg) !important;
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
  background: var(--left-side-bg) !important;

  .el-sub-menu__title {
    background: var(--left-side-bg) !important;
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

// 确保图标颜色正确
:deep(.el-icon) {
  color: inherit !important;
}

// 确保文字颜色正确
:deep(span) {
  color: inherit !important;
}
</style>
