<template>
    <div class="container-wrapper">
        <router-view></router-view>
    </div>
</template>
<script setup lang="ts"></script>
<style scoped lang="scss">
.container-wrapper {
    min-height: 100%;
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(0, 0, 0, 0.05);

    // 深色模式适配
    @media (prefers-color-scheme: dark) {
        background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
        color: #fff;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }
}

// 确保内容区域有合适的间距
:deep(.el-card) {
    margin-bottom: 16px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

:deep(.el-table) {
    border-radius: 8px;
    overflow: hidden;
}

// 优化页面标题样式
:deep(h1, h2, h3, h4, h5, h6) {
    margin-bottom: 16px;
    color: var(--el-text-color-primary);
}

// 优化按钮组样式
:deep(.el-button-group) {
    .el-button {
        border-radius: 4px;
    }
}
</style>
