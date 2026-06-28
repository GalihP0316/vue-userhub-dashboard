<template>
  <div class="users-view">
    <div class="view-header">
      <div>
        <h1 class="view-title">Daftar Pengguna</h1>
        <p class="view-sub">Data dari JSONPlaceholder — {{ users.length }} pengguna</p>
      </div>
      <div class="search-box">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input v-model="search" type="text" placeholder="Cari nama atau email..." class="search-input" />
      </div>
    </div>

    <!-- Loading skeleton -->
    <div v-if="loading" class="users-grid">
      <div class="user-card sk-card" v-for="i in 10" :key="i">
        <div class="sk sk--avatar"></div>
        <div class="sk sk--name"></div>
        <div class="sk sk--email"></div>
      </div>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="error-state">
      <p>⚠️ Gagal mengambil data: {{ error }}</p>
      <button @click="fetchUsers" class="btn-retry">Coba lagi</button>
    </div>

    <!-- Grid -->
    <div v-else class="users-grid">
      <div
        v-for="u in filtered"
        :key="u.id"
        class="user-card"
        @click="$router.push(`/users/${u.id}`)"
      >
        <img :src="`https://i.pravatar.cc/80?img=${u.id}`" :alt="u.name" class="uc-avatar" />
        <p class="uc-name">{{ u.name }}</p>
        <p class="uc-email">{{ u.email }}</p>
        <p class="uc-company">{{ u.company.name }}</p>
        <span class="uc-id">ID #{{ u.id }}</span>
      </div>
    </div>

    <!-- Empty -->
    <div v-if="!loading && filtered.length === 0 && !error" class="empty-state">
      Tidak ada pengguna yang cocok dengan "<strong>{{ search }}</strong>"
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useApi } from '../composables/useApi.js'

const { loading, error, getUsers } = useApi()
const users  = ref([])
const search = ref('')

const filtered = computed(() => {
  if (!search.value.trim()) return users.value
  const q = search.value.toLowerCase()
  return users.value.filter(u =>
    u.name.toLowerCase().includes(q) ||
    u.email.toLowerCase().includes(q) ||
    u.company.name.toLowerCase().includes(q)
  )
})

async function fetchUsers() {
  const data = await getUsers()
  if (data) users.value = data
}

onMounted(fetchUsers)
</script>

<style scoped>
.view-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
.view-title  { font-size: 1.4rem; font-weight: 700; color: var(--text); }
.view-sub    { font-size: .82rem; color: var(--text-muted); margin-top: 4px; }

.search-box { display: flex; align-items: center; gap: 8px; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 9px 14px; color: var(--text-muted); transition: border-color .2s; }
.search-box:focus-within { border-color: var(--blue); }
.search-input { background: none; border: none; outline: none; color: var(--text); font-size: .88rem; width: 220px; font-family: inherit; }
.search-input::placeholder { color: var(--slate); }

.users-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 16px; margin-bottom: 28px; }
.user-card  { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px 20px; text-align: center; cursor: pointer; transition: border-color .2s, transform .2s; }
.user-card:hover { border-color: var(--blue); transform: translateY(-2px); }
.uc-avatar  { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; border: 3px solid var(--border); margin: 0 auto 12px; display: block; }
.uc-name    { font-size: .95rem; font-weight: 600; color: var(--text); }
.uc-email   { font-size: .72rem; color: var(--text-muted); margin-top: 4px; word-break: break-all; }
.uc-company { font-size: .72rem; color: var(--blue-light); margin-top: 3px; font-style: italic; }
.uc-id      { display: inline-block; margin-top: 10px; font-size: .7rem; padding: 2px 8px; background: var(--blue-dim); color: var(--blue-light); border-radius: 999px; font-weight: 500; }

/* Skeleton */
.sk-card { pointer-events: none; }
.sk { background: var(--bg-hover); animation: shimmer 1.5s infinite; border-radius: 6px; }
.sk--avatar { width: 72px; height: 72px; border-radius: 50%; margin: 0 auto 12px; }
.sk--name   { height: 14px; width: 70%; margin: 0 auto 8px; }
.sk--email  { height: 11px; width: 90%; margin: 0 auto; }
@keyframes shimmer { 0%,100%{opacity:.4} 50%{opacity:.8} }

.error-state, .empty-state { text-align: center; padding: 60px 20px; color: var(--text-muted); font-size: .9rem; }
.btn-retry { margin-top: 12px; background: var(--blue); border: none; color: #fff; padding: 8px 20px; border-radius: var(--radius-sm); cursor: pointer; font-family: inherit; font-size: .85rem; }
</style>
