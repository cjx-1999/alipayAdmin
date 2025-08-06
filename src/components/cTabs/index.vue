<template>
  <div class="box">
    <el-scrollbar ref="scrollbarRef" :vertical="false">
      <div class="tabs">
        <div :id="`tab-${i}`" v-for="(v, i) in tabList" :key="v.routerPath" @click="changePage(v, i)">
          <div class="tab" :class="{ 'tab-active': store.currentTab === v.routerPath }">
            <span class="title">{{ v.title }}</span>
            <span class="close" v-show="store.currentTab === v.routerPath" @click="removeTab(v.routerPath)">
              <SvgIcon name="ele-Close" size="14px"></SvgIcon>
            </span>
          </div>
          <!-- <span v-show="i === 0" class="glider glider-move"></span> -->
        </div>
      </div>
    </el-scrollbar>
  </div>
</template>
<script setup lang="ts">
import { tabStore } from '@/stores/tabs'
import type { tabs } from '@/stores/type'
import type { ElScrollbar } from 'element-plus'
import { useRouter } from 'vue-router'
const router = useRouter()
const store = tabStore()
const scrollbarRef = ref<InstanceType<typeof ElScrollbar>>()
// interface Props {
//   tabList: tabs[]
//   currentTab: string
// }
let moveX = ref<string>()
// const props = withDefaults(defineProps<Props>(), {})
let currentTab = toRef(store, 'currentTab')
let tabList = toRef(store, 'tabList')
let myTabList = ref<tabs[]>()

const changePage = (tab: tabs, index: number) => {
  const path: string = tab.routerPath
  store.$patch(() => {
    store.$state.currentTab = path
    store.$state.currentMenu = tab.title
  })
  router.push({
    path
  })
}
const removeTab = (name: any) => {
  store.removeTab(name)
}
let _left = ref<string>('0')
watch(
  currentTab,
  (newVal) => {
    let index = store.tabList.findIndex((v) => v.routerPath == newVal)
    index = index == -1 ? 0 : index
    const el = document.getElementById(`tab-${index}`)
    const left = el?.getBoundingClientRect().left
    // moveX.value = `translateX(calc(${index} * (100% + 0.3rem)))`
    moveX.value = `translateX(calc(${left}px))`
    const cWidth = document.querySelector('.tabs')?.clientWidth
    if (cWidth && left && left > cWidth) {
      cWidth && scrollbarRef.value?.setScrollLeft(left - cWidth + 117 * 2)
    }
  },
  { immediate: true }
)
// watch(
//   tabList,
//   (newVal) => {
//     myTabList.value = newVal.reverse()
//   },
//   { immediate: true }
// )
</script>
<style lang="scss" scoped>
$primary-color: var(--el-color-primary);
$close-color: rgba(52, 58, 64, 0.6);
$secondary-color: var(--el-color-primary);

.box {
  width: 100%;
  height: 32px;
  display: flex;
  align-items: center;
  position: relative;
  left: 0;
  overflow: hidden;
}

.tabs {
  display: flex;
  width: 100%;
  height: 100%;
  // position: absolute;
  padding: 0.1rem;
  margin-bottom: 0.1rem;
  overflow-x: auto;
  overflow-y: hidden;
  // left: v-bind(_left);
}

.tab {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  width: 90px;
  font-size: 0.75rem;
  font-weight: 500;
  border: 0.1rem solid $primary-color;
  border-radius: 99px;
  margin-right: 0.3rem;
  cursor: pointer;
  position: relative;
  color: $primary-color;
  transition: color 0.15s ease-in;

  .title {
    display: block;
    text-align: center;
    flex: 1;
  }
}

.tab-active {
  color: #fff;
  background-color: $secondary-color;
}

.close {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 4px;
  background-color: $close-color;
  color: #fff;
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  transition: 0.15s ease-in;
  z-index: 1;
}

.glider-move {
  transform: v-bind(moveX);
}

.glider {
  position: absolute;
  top: 0.1rem;
  height: 28px;
  width: 90px;
  background-color: $secondary-color;
  z-index: -1;
  border-radius: 99px;
  transition: 0.25s ease-out;
}
</style>
