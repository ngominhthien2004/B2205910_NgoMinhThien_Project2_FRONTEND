<!-- filepath: d:\HocTap\PTUngDungWeb\project2\frontend\src\App.vue -->
<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <router-link class="navbar-brand" to="/">
          <i class="bi bi-book"></i> Library Management
        </router-link>
        
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <router-link class="nav-link" to="/books">Books</router-link>
            </li>
            <li class="nav-item" v-if="user">
              <router-link class="nav-link" to="/my-requests">My Requests</router-link>
            </li>
            <li class="nav-item" v-if="user && user.role === 'admin'">
              <router-link class="nav-link" to="/admin">Admin Panel</router-link>
            </li>
          </ul>
          
          <ul class="navbar-nav">
            <li class="nav-item" v-if="!user">
              <router-link class="nav-link" to="/login">Login</router-link>
            </li>
            <li class="nav-item" v-if="!user">
              <router-link class="nav-link" to="/register">Register</router-link>
            </li>
            <li class="nav-item dropdown" v-if="user" @click="toggleDropdown" @blur="closeDropdown" tabindex="0">
              <button
                class="nav-link dropdown-toggle"
                type="button"
                :class="{ show: dropdownOpen }"
                aria-expanded="dropdownOpen"
              >
                {{ user.name }}
              </button>
              <ul class="dropdown-menu" :class="{ show: dropdownOpen }">
                <li><a class="dropdown-item" @click="logout">Logout</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <main class="container mt-4">
      <router-view />
    </main>
  </div>
</template>

<script>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'App',
  setup() {
    const user = ref(null)
    const router = useRouter()
    const dropdownOpen = ref(false)

    const checkAuth = () => {
      const token = localStorage.getItem('token')
      const userData = localStorage.getItem('user')
      if (token && userData) {
        user.value = JSON.parse(userData)
      } else {
        user.value = null
      }
    }

    // Listen for storage changes (e.g., login in another tab or after reload)
    window.addEventListener('storage', checkAuth)

    // Watch for route changes to update user state after login/logout
    watch(
      () => router.currentRoute.value.fullPath,
      () => {
        checkAuth()
      }
    )

    const logout = () => {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      user.value = null
      router.push('/login')
    }

    const toggleDropdown = () => {
      dropdownOpen.value = !dropdownOpen.value
    }

    const closeDropdown = () => {
      dropdownOpen.value = false
    }

    onMounted(() => {
      checkAuth()
    })

    return {
      user,
      logout,
      dropdownOpen,
      toggleDropdown,
      closeDropdown
    }
  }
}
</script>