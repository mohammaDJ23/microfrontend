<template>
  <nav class="internal-nav">
    <button 
      @click="navigateTo('/dashboard')"
    >
      Go To Dashboard
    </button>
  </nav>
</template>

<script>
export default {
  name: 'InternalNavigation',
  methods: {
    navigateTo(path) {
      window.dispatchEvent(new CustomEvent('child-navigation', {
        detail: { path, replace: false }
      }));
    }
  }
};
</script>

<style scoped>
.internal-nav {
  padding: 15px;
  border-bottom: 1px solid #ddd;
  margin-bottom: 20px;
}

button {
  margin-right: 10px;
  padding: 8px 16px;
  background-color: #f0f0f0;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
}

button.active {
  background-color: #e74c3c;
  color: white;
}
</style>