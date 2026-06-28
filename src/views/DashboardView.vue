<template>
  <div class="dashboard">
    <!-- Stats Row -->
    <section class="stats-grid">
      <div class="stat-card" v-for="s in stats" :key="s.label">
        <div class="stat-icon" :style="{ background: s.bg }">
          <span v-html="s.icon"></span>
        </div>
        <div class="stat-body">
          <p class="stat-value">
            <span v-if="loadingUsers && loadingPosts">—</span>
            <AnimatedNumber v-else :to="s.value" />
          </p>
          <p class="stat-label">{{ s.label }}</p>
        </div>
        <div class="stat-trend" :class="s.trend > 0 ? 'up' : s.trend < 0 ? 'down' : 'zero'">
          {{ s.trend > 0 ? '+' : '' }}{{ s.trend !== 0 ? s.trend + '%' : '—' }}
        </div>
      </div>
    </section>

    <!-- Two-column grid -->
    <div class="content-grid">
      <!-- Users preview -->
      <section class="card">
        <div class="card__head">
          <h2 class="card__title">Pengguna Terbaru</h2>
          <router-link to="/users" class="card__link">Lihat semua →</router-link>
        </div>

        <div v-if="loadingUsers" class="skeleton-list">
          <div class="skeleton-row" v-for="i in 6" :key="i">
            <div class="sk sk--circle"></div>
            <div class="sk-lines">
              <div class="sk sk--line" style="width:55%"></div>
              <div class="sk sk--line" style="width:35%"></div>
            </div>
          </div>
        </div>

        <ul v-else class="user-list">
          <li
            v-for="u in users.slice(0, 6)"
            :key="u.id"
            class="user-row"
            @click="$router.push(`/users/${u.id}`)"
          >
            <img
              :src="`https://i.pravatar.cc/40?img=${u.id}`"
              :alt="u.name"
              class="user-avatar"
            />
            <div class="user-info">
              <p class="user-name">{{ u.name }}</p>
              <p class="user-email">{{ u.email }}</p>
            </div>
            <span class="user-badge">ID #{{ u.id }}</span>
          </li>
        </ul>
      </section>

      <!-- Posts sebagai Sumber Daya -->
      <section class="card">
        <div class="card__head">
          <h2 class="card__title">Post Terbaru</h2>
          <span class="tag-live">Live API</span>
        </div>

        <div v-if="loadingPosts" class="skeleton-list">
          <div class="skeleton-row" v-for="i in 6" :key="i">
            <div class="sk sk--icon"></div>
            <div class="sk-lines">
              <div class="sk sk--line" style="width:70%"></div>
              <div class="sk sk--line" style="width:40%"></div>
            </div>
          </div>
        </div>

        <ul v-else class="post-list">
          <li v-for="p in posts" :key="p.id" class="post-row">
            <div class="post-num">#{{ p.id }}</div>
            <div class="post-info">
              <p class="post-title">{{ p.title }}</p>
              <p class="post-user">User ID: {{ p.userId }}</p>
            </div>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useApi } from '../composables/useApi.js'
import AnimatedNumber from '../components/AnimatedNumber.vue'

const { getUsers, getPosts } = useApi()

const users       = ref([])
const posts       = ref([])
const loadingUsers = ref(true)
const loadingPosts = ref(true)

const stats = computed(() => [
  {
    label: 'Total Pengguna',
    value: users.value.length,
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2"><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>`,
    bg: '#1D4ED820', trend: 12,
  },
  {
    label: 'Total Post',
    value: posts.value.length,
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
    bg: '#10B98120', trend: 5,
  },
  {
    label: 'Rata-rata Post/User',
    value: users.value.length ? Math.round(posts.value.length / users.value.length) : 0,
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3"/></svg>`,
    bg: '#F59E0B20', trend: -2,
  },
  {
    label: 'Status API',
    value: 200,
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    bg: '#8B5CF620', trend: 0,
  },
])

onMounted(async () => {
  const [ud, pd] = await Promise.all([getUsers(), getPosts()])
  if (ud) users.value = ud
  loadingUsers.value = false
  if (pd) posts.value = pd
  loadingPosts.value = false
})
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}
.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  transition: border-color .2s;
}
.stat-card:hover { border-color: var(--blue); }
.stat-icon { width: 44px; height: 44px; border-radius: var(--radius-sm); display: grid; place-items: center; flex-shrink: 0; }
.stat-body { flex: 1; }
.stat-value { font-size: 1.6rem; font-weight: 800; line-height: 1; letter-spacing: -.03em; }
.stat-label { font-size: .75rem; color: var(--text-muted); margin-top: 4px; }
.stat-trend { font-size: .78rem; font-weight: 600; padding: 3px 8px; border-radius: 999px; white-space: nowrap; }
.stat-trend.up   { background: #10B98120; color: #10B981; }
.stat-trend.down { background: #EF444420; color: #EF4444; }
.stat-trend.zero { background: var(--bg-hover); color: var(--slate); }

.content-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

.card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; }
.card__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
.card__title { font-size: 1rem; font-weight: 600; }
.card__link { font-size: .8rem; color: var(--blue-light); text-decoration: none; font-weight: 500; }
.card__link:hover { opacity: .7; }
.tag-live { font-size: .7rem; font-weight: 600; padding: 3px 8px; background: #10B98115; color: var(--emerald); border-radius: 999px; border: 1px solid #10B98130; }

/* Skeleton */
.skeleton-list { display: flex; flex-direction: column; gap: 12px; }
.skeleton-row { display: flex; align-items: center; gap: 12px; }
.sk { background: var(--bg-hover); border-radius: 6px; animation: shimmer 1.5s infinite; }
.sk--circle { width: 38px; height: 38px; border-radius: 50%; flex-shrink: 0; }
.sk--icon   { width: 32px; height: 32px; border-radius: 6px; flex-shrink: 0; }
.sk-lines { flex: 1; display: flex; flex-direction: column; gap: 6px; }
.sk--line { height: 12px; }
@keyframes shimmer { 0%,100%{opacity:.4} 50%{opacity:.8} }

/* User list */
.user-list { list-style: none; display: flex; flex-direction: column; gap: 4px; }
.user-row { display: flex; align-items: center; gap: 12px; padding: 10px 8px; border-radius: var(--radius-sm); cursor: pointer; transition: background .15s; }
.user-row:hover { background: var(--bg-hover); }
.user-avatar { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 2px solid var(--border); }
.user-info { flex: 1; min-width: 0; }
.user-name  { font-size: .88rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.user-email { font-size: .72rem; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.user-badge { font-size: .7rem; padding: 2px 8px; background: var(--blue-dim); color: var(--blue-light); border-radius: 999px; font-weight: 500; flex-shrink: 0; }

/* Post list */
.post-list { list-style: none; display: flex; flex-direction: column; gap: 4px; }
.post-row { display: flex; align-items: flex-start; gap: 12px; padding: 10px 8px; border-radius: var(--radius-sm); transition: background .15s; }
.post-row:hover { background: var(--bg-hover); }
.post-num { font-size: .75rem; font-weight: 700; color: var(--blue-light); background: var(--blue-dim); width: 32px; height: 32px; border-radius: 6px; display: grid; place-items: center; flex-shrink: 0; }
.post-info { flex: 1; min-width: 0; }
.post-title { font-size: .83rem; font-weight: 500; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-transform: capitalize; }
.post-user  { font-size: .72rem; color: var(--text-muted); margin-top: 2px; }

@media (max-width: 1100px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 768px)  { .stats-grid { grid-template-columns: 1fr 1fr; } .content-grid { grid-template-columns: 1fr; } }
@media (max-width: 480px)  { .stats-grid { grid-template-columns: 1fr; } }
</style>
