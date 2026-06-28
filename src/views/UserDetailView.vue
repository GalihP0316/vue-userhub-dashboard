<template>
  <div class="detail-view">
    <button class="btn-back" @click="$router.back()">← Kembali</button>

    <div v-if="loading" class="card" style="padding:48px;text-align:center">
      <div class="sk" style="width:96px;height:96px;border-radius:50%;margin:0 auto 16px"></div>
      <div class="sk" style="height:18px;width:50%;margin:0 auto 10px;border-radius:6px"></div>
      <div class="sk" style="height:13px;width:70%;margin:0 auto;border-radius:6px"></div>
    </div>

    <div v-else-if="error" class="error-state"><p>⚠️ Pengguna tidak ditemukan.</p></div>

    <div v-else-if="user" class="detail-layout">
      <!-- Profile card -->
      <div class="profile-card">
        <div class="profile-hero">
          <div class="profile-glow" :style="{ background: glowColor }"></div>
          <img :src="`https://i.pravatar.cc/120?img=${user.id}`" :alt="user.name" class="profile-avatar" />
        </div>
        <h1 class="profile-name">{{ user.name }}</h1>
        <p class="profile-username">@{{ user.username }}</p>
        <p class="profile-email">{{ user.email }}</p>
        <div class="profile-meta">
          <div class="meta-item">
            <span class="meta-label">User ID</span>
            <span class="meta-val">#{{ user.id }}</span>
          </div>
          <div class="meta-divider"></div>
          <div class="meta-item">
            <span class="meta-label">Status</span>
            <span class="meta-val status-active">● Aktif</span>
          </div>
          <div class="meta-divider"></div>
          <div class="meta-item">
            <span class="meta-label">Phone</span>
            <span class="meta-val" style="font-size:.72rem">{{ user.phone.split(' ')[0] }}</span>
          </div>
        </div>
      </div>

      <!-- Detail panels -->
      <div class="details-panel">
        <!-- Info pribadi -->
        <div class="detail-section">
          <h2 class="section-title">Informasi Pribadi</h2>
          <div class="detail-rows">
            <div class="detail-row"><span class="dr-label">Nama Lengkap</span><span class="dr-val">{{ user.name }}</span></div>
            <div class="detail-row"><span class="dr-label">Username</span><span class="dr-val">@{{ user.username }}</span></div>
            <div class="detail-row"><span class="dr-label">Email</span><span class="dr-val">{{ user.email }}</span></div>
            <div class="detail-row"><span class="dr-label">Telepon</span><span class="dr-val">{{ user.phone }}</span></div>
            <div class="detail-row"><span class="dr-label">Website</span>
              <a :href="`http://${user.website}`" target="_blank" class="dr-link">{{ user.website }}</a>
            </div>
          </div>
        </div>

        <!-- Alamat -->
        <div class="detail-section">
          <h2 class="section-title">Alamat</h2>
          <div class="detail-rows">
            <div class="detail-row"><span class="dr-label">Jalan</span><span class="dr-val">{{ user.address.street }}, {{ user.address.suite }}</span></div>
            <div class="detail-row"><span class="dr-label">Kota</span><span class="dr-val">{{ user.address.city }}</span></div>
            <div class="detail-row"><span class="dr-label">Kode Pos</span><span class="dr-val">{{ user.address.zipcode }}</span></div>
          </div>
        </div>

        <!-- Perusahaan -->
        <div class="detail-section">
          <h2 class="section-title">Perusahaan</h2>
          <div class="detail-rows">
            <div class="detail-row"><span class="dr-label">Nama</span><span class="dr-val">{{ user.company.name }}</span></div>
            <div class="detail-row"><span class="dr-label">Slogan</span><span class="dr-val" style="font-style:italic;color:var(--text-muted)">{{ user.company.catchPhrase }}</span></div>
            <div class="detail-row"><span class="dr-label">Bidang</span><span class="dr-val">{{ user.company.bs }}</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useApi } from '../composables/useApi.js'

const route = useRoute()
const { loading, error, getUser } = useApi()
const user = ref(null)

const glowColors = [
  'rgba(59,130,246,.4)', 'rgba(16,185,129,.4)', 'rgba(245,158,11,.4)',
  'rgba(139,92,246,.4)', 'rgba(239,68,68,.4)',   'rgba(236,72,153,.4)',
  'rgba(20,184,166,.4)', 'rgba(249,115,22,.4)',  'rgba(132,204,22,.4)',
  'rgba(234,179,8,.4)',
]
const glowColor = computed(() =>
  user.value ? glowColors[(user.value.id - 1) % glowColors.length] : 'transparent'
)

onMounted(async () => {
  const data = await getUser(route.params.id)
  if (data) user.value = data
})
</script>

<style scoped>
.btn-back { background: var(--bg-card); border: 1px solid var(--border); color: var(--text-muted); padding: 8px 16px; border-radius: var(--radius-sm); cursor: pointer; font-size: .85rem; margin-bottom: 24px; font-family: inherit; transition: color .15s, border-color .15s; }
.btn-back:hover { color: var(--text); border-color: var(--blue); }

.detail-layout { display: grid; grid-template-columns: 300px 1fr; gap: 20px; align-items: start; }

.profile-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 32px 24px; text-align: center; position: relative; overflow: hidden; }
.profile-hero { position: relative; margin-bottom: 16px; }
.profile-glow { width: 120px; height: 120px; border-radius: 50%; position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); filter: blur(30px); z-index: 0; }
.profile-avatar { width: 96px; height: 96px; border-radius: 50%; object-fit: cover; border: 3px solid var(--border); position: relative; z-index: 1; }
.profile-name     { font-size: 1.15rem; font-weight: 700; color: var(--text); margin-bottom: 2px; }
.profile-username { font-size: .8rem; color: var(--blue-light); margin-bottom: 4px; }
.profile-email    { font-size: .78rem; color: var(--text-muted); margin-bottom: 20px; word-break: break-all; }

.profile-meta { display: flex; justify-content: center; border-top: 1px solid var(--border); padding-top: 20px; }
.meta-item    { flex: 1; }
.meta-label   { display: block; font-size: .65rem; color: var(--slate); text-transform: uppercase; letter-spacing: .06em; margin-bottom: 4px; }
.meta-val     { font-size: .82rem; font-weight: 600; color: var(--text); }
.status-active { color: var(--emerald); }
.meta-divider { width: 1px; background: var(--border); margin: 0 6px; }

.details-panel  { display: flex; flex-direction: column; gap: 16px; }
.detail-section { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; }
.section-title  { font-size: .9rem; font-weight: 600; color: var(--text); margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
.detail-rows    { display: flex; flex-direction: column; }
.detail-row     { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--border); font-size: .85rem; gap: 12px; }
.detail-row:last-child { border-bottom: none; }
.dr-label { color: var(--text-muted); flex-shrink: 0; }
.dr-val   { font-weight: 500; color: var(--text); text-align: right; }
.dr-link  { color: var(--blue-light); text-decoration: none; font-weight: 500; }
.dr-link:hover { text-decoration: underline; }

.sk { background: var(--bg-hover); animation: shimmer 1.5s infinite; }
@keyframes shimmer { 0%,100%{opacity:.4} 50%{opacity:.8} }
.error-state { text-align: center; padding: 60px; color: var(--text-muted); }
.card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); }

@media (max-width: 860px) { .detail-layout { grid-template-columns: 1fr; } }
</style>
