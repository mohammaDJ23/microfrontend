<template>
  <div class="admins">
    <h2>Admins</h2>
    <p>User profile management</p>
    <ul>
      <li>Royal Fleming</li>
      <li>Brynleigh Woods</li>
      <li>Rosalyn Best</li>
      <li>Elisabeth Robertson</li>
    </ul>
    <div class="actions">
      <button @click="goToOwners" class="nav-button">
        Go to Owners
      </button>
    </div>
  </div>
</template>

<script>
import { basePath } from '../constants';

export default {
  name: 'Admins',
  methods: {
    goToOwners() {
      window.dispatchEvent(new CustomEvent('child-navigation', {
        detail: { path: `${basePath}/owners`, replace: false }
      }));
    },
  }
};
</script>

<style scoped>
.admins {
  padding: 20px;
}

.actions {
  margin-top: 20px;
}

.nav-button {
  padding: 10px 20px;
  margin-right: 10px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.nav-button:hover {
  background-color: #2980b9;
}
</style>
