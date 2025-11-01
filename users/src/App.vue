<template>
  <div class="vue-app">
    <h3 style="color: #e74c3c; margin-bottom: 10px;">Users</h3>
    <InternalNavigation />
    <NavigationSync />
    <router-view />
  </div>
</template>

<script>
import InternalNavigation from './components/InternalNavigation.vue';
import NavigationSync from './components/NavigationSync.vue';

export default {
  name: 'App',
  components: {
    InternalNavigation,
    NavigationSync,
  },
};
</script>

<style scoped>
.vue-app {
  border: 2px solid #e74c3c;
  border-radius: 8px;
  margin: 10px;
  padding: 10px;
}
</style>