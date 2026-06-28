<template>
  <div class="app-shell">
    <!-- Sidebar -->
    <aside class="sidebar" :class="{ 'sidebar--open': sidebarOpen }">
      <div class="sidebar__brand">
        <div class="brand-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="#3B82F6"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#3B82F6" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <span class="brand-name">UserHub</span>
      </div>

      <nav class="sidebar__nav">
        <p class="nav-label">MENU</p>
        <router-link to="/dashboard" class="nav-item" @click="closeSidebar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
            <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
          </svg>
          Dashboard
        </router-link>
        <router-link to="/users" class="nav-item" @click="closeSidebar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0-3-3.85"/>
          </svg>
          Pengguna
        </router-link>
      </nav>

      <div class="sidebar__footer">
        <div class="api-badge">
          <span class="api-dot"></span>
          reqres.in API
        </div>
      </div>
    </aside>

    <!-- Overlay mobile -->
    <div class="overlay" v-if="sidebarOpen" @click="closeSidebar"></div>

    <!-- Main area -->
    <div class="main-area">
      <header class="topbar">
        <button class="burger" @click="sidebarOpen = !sidebarOpen">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
        <div class="topbar__title">
          <span class="breadcrumb">{{ currentPageLabel }}</span>
        </div>
        <div class="topbar__right">
          <div class="avatar-pill">
            <img src="https://i.pravatar.cc/32?img=5" alt="Admin" class="avatar-img" />
            <span>Admin</span>
          </div>
        </div>
      </header>

      <main class="page-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const sidebarOpen = ref(false)
const route = useRoute()

const labels = {
  dashboard: 'Dashboard',
  users: 'Daftar Pengguna',
  'user-detail': 'Detail Pengguna',
}
const currentPageLabel = computed(() => labels[route.name] || 'UserHub')

function closeSidebar() {
  sidebarOpen.value = false
}
</script>

<style>
/* ─── Design Tokens ─── */
:root {
  --bg-dark:    #0F172A;
  --bg-card:    #1E293B;
  --bg-hover:   #263346;
  --blue:       #3B82F6;
  --blue-light: #60A5FA;
  --blue-dim:   #1D4ED820;
  --emerald:    #10B981;
  --slate:      #64748B;
  --text:       #F8FAFC;
  --text-muted: #94A3B8;
  --border:     #2D3F55;
  --sidebar-w:  240px;
  --topbar-h:   64px;
  --radius:     12px;
  --radius-sm:  8px;
}

/* ─── Layout shell ─── */
.app-shell {
  display: flex;
  min-height: 100vh;
  background: var(--bg-dark);
}

/* ─── Sidebar ─── */
.sidebar {
  width: var(--sidebar-w);
  background: var(--bg-card);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0; left: 0; bottom: 0;
  z-index: 100;
  transition: transform .25s ease;
}
.sidebar__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 22px 20px;
  border-bottom: 1px solid var(--border);
}
.brand-icon {
  width: 36px; height: 36px;
  background: var(--blue-dim);
  border-radius: 8px;
  display: grid; place-items: center;
}
.brand-name {
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: -.02em;
  color: var(--text);
}
.sidebar__nav {
  flex: 1;
  padding: 20px 12px;
}
.nav-label {
  font-size: .65rem;
  font-weight: 600;
  letter-spacing: .1em;
  color: var(--slate);
  padding: 0 8px;
  margin-bottom: 8px;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  color: var(--text-muted);
  text-decoration: none;
  font-size: .9rem;
  font-weight: 500;
  transition: background .15s, color .15s;
  margin-bottom: 4px;
}
.nav-item:hover { background: var(--bg-hover); color: var(--text); }
.nav-item.router-link-active {
  background: var(--blue-dim);
  color: var(--blue-light);
  border: 1px solid #3B82F620;
}
.sidebar__footer {
  padding: 16px 20px;
  border-top: 1px solid var(--border);
}
.api-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: .75rem;
  color: var(--slate);
}
.api-dot {
  width: 7px; height: 7px;
  background: var(--emerald);
  border-radius: 50%;
  box-shadow: 0 0 6px #10B981;
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0%,100% { opacity: 1; } 50% { opacity: .5; }
}

/* ─── Overlay (mobile) ─── */
.overlay {
  display: none;
  position: fixed; inset: 0;
  background: #00000066;
  z-index: 99;
}

/* ─── Main area ─── */
.main-area {
  flex: 1;
  margin-left: var(--sidebar-w);
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* ─── Topbar ─── */
.topbar {
  height: var(--topbar-h);
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  padding: 0 24px;
  gap: 16px;
  position: sticky;
  top: 0; z-index: 50;
}
.burger {
  display: none;
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
}
.burger:hover { color: var(--text); }
.topbar__title { flex: 1; }
.breadcrumb {
  font-size: .95rem;
  font-weight: 600;
  color: var(--text);
}
.topbar__right { display: flex; align-items: center; gap: 12px; }
.avatar-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-hover);
  border: 1px solid var(--border);
  padding: 5px 12px 5px 5px;
  border-radius: 999px;
  font-size: .85rem;
  font-weight: 500;
  color: var(--text);
}
.avatar-img {
  width: 26px; height: 26px;
  border-radius: 50%;
  object-fit: cover;
}

/* ─── Page content ─── */
.page-content {
  flex: 1;
  padding: 28px 28px;
  overflow-y: auto;
}

/* ─── Transitions ─── */
.fade-enter-active, .fade-leave-active { transition: opacity .2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* ─── Responsive ─── */
@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
  }
  .sidebar--open {
    transform: translateX(0);
  }
  .overlay { display: block; }
  .main-area { margin-left: 0; }
  .burger { display: flex; }
  .page-content { padding: 20px 16px; }
}
</style>
