<template>
  <div class="owners">
    <h2>Owners</h2>
    <p>User profile management</p>
    <ul>
      <li>Julianna Mejia</li>
      <li>Caroline Walter</li>
      <li>Naomi Day</li>
      <li>Lillian Roach</li>
    </ul>
    <div class="actions">
      <button @click="goToAdmins" class="nav-button">
        Go to Admins
      </button>
    </div>
  </div>
</template>

<script>
import { basePath } from '../constants';

export default {
  name: 'Owners',
  methods: {
    goToAdmins() {
      window.dispatchEvent(new CustomEvent('child-navigation', {
        detail: { path: `${basePath}/admins`, replace: false }
      }));
    },
  }
};
</script>

<style scoped>
.owners {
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
