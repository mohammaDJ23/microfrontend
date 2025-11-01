<template>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { basePath } from '../constants';

const router = useRouter();
const route = useRoute();

const handleContainerNavigation = (event) => {
  const { path } = event.detail;
  if (path.startsWith(basePath)) {
    const internalPath = path.replace(basePath, '') || '/';
    if (internalPath !== route.path) {
      router.push(internalPath);
    }
  }
};

onMounted(() => {
  window.addEventListener('container-navigation', handleContainerNavigation);
});

onUnmounted(() => {
  window.removeEventListener('container-navigation', handleContainerNavigation);
});

router.afterEach((to) => {
  const fullPath = `${basePath}${to.fullPath}`;
  window.dispatchEvent(new CustomEvent('child-navigation', {
    detail: { path: fullPath }
  }));
});
</script>
