<script setup lang="ts">
import { useTranslation } from '@/composables/useTranslation';
import { DateTime, type WeekdayNumbers } from 'luxon';
import { DRAG_PRECISIONS, LANGUAGES, MAP_PROVIDERS, THEMES } from '@/constants';
import { CalendarCore } from '@/wasm/core-wrapper';
import { useAlertModal } from '@/composables/modals/useAlertModal';
import { settings } from '@/services/settings';
import ColorPicker from '@/components/ColorPicker.vue';
import DataManagement from '@/components/DataManagement.vue';

const { dayNameLong } = useTranslation();
const { alert } = useAlertModal();

async function setCorsProxy() {
  try {
    await CalendarCore.setCorsProxy(settings.value.corsProxyURL);
    console.log('Saved cors proxy', settings.value.corsProxyURL);
  } catch {
    alert('Invalid CORS Proxy URL!');
  }
}

function formatHour(hour: number): string {
  if (settings.value.timeFormat !== 'h12') {
    return `${hour.toString().padStart(2, '0')}:00`;
  }
  if (hour === 0) return '12 AM';
  if (hour === 12) return '12 PM';
  return hour < 12 ? `${hour} AM` : `${hour - 12} PM`;
}
</script>

<template>
  <!-- disable enter to submit -->
  <form onsubmit="return false;">
    <RouterLink to="/">&lt; Back to calendar</RouterLink>

    <label
      >{{ $t('settings.language') }}:
      <select name="lang" v-model="settings.language">
        <option v-for="lang in LANGUAGES" :key="lang.code" :value="lang.code">
          {{ lang.label }}
        </option>
      </select>
    </label>

    <label>
      {{ $t('settings.timeFormat') }}:
      <select name="time-format" v-model="settings.timeFormat">
        <option value="h12">{{ $t('settings.12hourFormat') }}</option>
        <option value="h23">{{ $t('settings.24hourFormat') }}</option>
      </select>
    </label>

    <label>
      {{ $t('settings.weekStart') }}:
      <select name="week-start" v-model="settings.weekStart">
        <option v-for="i in 7" :key="i" :value="i">
          {{ dayNameLong(DateTime.now().set({ weekday: i as WeekdayNumbers })) }}
        </option>
      </select>
    </label>

    <label>
      {{ $t('settings.hourRange') }}:
      <div>
        <select name="day-view-start-hour" v-model="settings.dayViewStartHour">
          <option v-for="h in 24" :key="h - 1" :value="h - 1">{{ formatHour(h - 1) }}</option>
        </select>
        –
        <select name="day-view-end-hour" v-model="settings.dayViewEndHour">
          <option v-for="h in 24" :key="h - 1" :value="h - 1">{{ formatHour(h - 1) }}</option>
        </select>
      </div>
    </label>

    <label>
      {{ $t('settings.dragPrecision') }}:
      <select name="drap-precision" v-model="settings.dragPrecisionMinutes">
        <option v-for="v in DRAG_PRECISIONS" :value="v">{{ v }}min</option>
      </select>
    </label>

    <label>
      {{ $t('settings.themes.theme') }}:
      <select name="theme" v-model="settings.theme">
        <option v-for="t in THEMES" :value="t">{{ $t('settings.themes.' + t) }}</option>
      </select>
    </label>

    <ColorPicker v-model="settings.defaultEventColor" class="default-color" :label="$t('settings.defaultColor')" />

    <label>
      CORS Proxy:
      <input
        type="text"
        name="cors-proxy"
        @change="setCorsProxy"
        v-model="settings.corsProxyURL"
        placeholder="https://..."
      />
    </label>

    <label>
      {{ $t('settings.maps') }}:
      <select name="map-provider" v-model="settings.mapProvider">
        <option v-for="(provider, id) in MAP_PROVIDERS" :key="id" :value="id">{{ provider.label }}</option>
        <option value="custom">{{ $t('settings.customMap') }}</option>
      </select>
    </label>

    <label v-if="settings.mapProvider === 'custom'" class="sub-setting">
      {{ $t('settings.mapURL') }}:
      <input type="text" name="map-url" v-model="settings.customMapURL" placeholder="https://...?q=${location}" />
    </label>

    <DataManagement />
  </form>
</template>

<style scoped>
form {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
  align-content: start;
  width: min(100%, 28rem);
  height: 100%;
  margin: 0 auto;
  overflow-y: auto;
  padding: 2rem;
  gap: 1rem;
  cursor: text;

  > label {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;

    > :is(input, select, div) {
      cursor: auto;
    }

    > input:is([name='cors-proxy'], [name='map-url']) {
      width: 12rem;
    }
  }
}

.sub-setting {
  padding-left: 1.5rem;
  margin-top: -0.5rem;
}

.default-color {
  width: 100%;
  justify-content: space-between;
  flex-wrap: wrap;
}

/* the label forwards the second select's hover to the first */
label:has(select[name='day-view-end-hour']:hover) select[name='day-view-start-hour']:hover:not(:focus) {
  background-color: var(--btn-bg-color);
}
</style>
