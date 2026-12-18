<script setup lang="ts">
import { computed } from 'vue';
import { FiCloud, FiCloudOff } from 'vue-icons-plus/fi';
import { LuRefreshCcw } from 'vue-icons-plus/lu';
import { useOnlineStatus } from '@/composables/useOnlineStatus';
import { gitSyncStatus, syncAllWrapper } from '@/services/gitSync';

const { isOnline } = useOnlineStatus();
const status = computed(() => (isOnline.value ? gitSyncStatus.value : 'offline'));
</script>

<template>
  <button
    type="button"
    class="sync-status"
    :title="$t(`syncStatus.${status}`)"
    :aria-label="$t(`syncStatus.${status}`)"
    :aria-description="$t('actions.syncCalendars')"
    :disabled="status === 'syncing'"
    @click="syncAllWrapper()"
  >
    <FiCloudOff v-if="status === 'offline'" class="offline" />
    <LuRefreshCcw v-else-if="status === 'syncing'" class="syncing" />
    <FiCloud v-else />
  </button>
</template>

<style scoped>
.offline {
  color: var(--git-color);
}

@media (prefers-reduced-motion: no-preference) {
  .syncing {
    animation: sync-rotation 1.2s linear infinite;
  }
}

@keyframes sync-rotation {
  to {
    transform: rotate(-360deg);
  }
}
</style>
