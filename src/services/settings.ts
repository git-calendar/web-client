import { useStorage } from '@vueuse/core';
import { watch } from 'vue';
import { CALENDAR_VIEWS, LANGUAGES, MAP_PROVIDERS, THEMES } from '@/constants.ts';
import { type HourNumbers, type WeekdayNumbers, Settings as LuxonSettings } from 'luxon';
import { type ColorId } from '@/colors';

export type CalendarView = (typeof CALENDAR_VIEWS)[number];

type Theme = (typeof THEMES)[number];
type HourCycle = 'h12' | 'h23';
type Lang = (typeof LANGUAGES)[number]['code'];
type MapProvider = keyof typeof MAP_PROVIDERS | 'custom';

type UserSettings = {
  theme: Theme;
  language: Lang;
  timeFormat: HourCycle; // maybe use Intl.LocaleHourCycleKey as type
  weekStart: WeekdayNumbers;
  defaultView: CalendarView;
  dayViewStartHour: HourNumbers;
  dayViewEndHour: HourNumbers;
  dragPrecisionMinutes: number;
  defaultEventColor: ColorId;
  untaggedColors: Record<string, ColorId>;
  corsProxyURL: string;
  mapProvider: MapProvider;
  customMapURL: string;
};

// default settings
export const settings = useStorage<UserSettings>(
  'user-settings',
  {
    theme: 'auto',
    language: 'en',
    timeFormat: getBrowserHourCycle(),
    weekStart: 1, // monday
    defaultView: 'w',
    dayViewStartHour: 6,
    dayViewEndHour: 0,
    dragPrecisionMinutes: 30,
    defaultEventColor: 'gray',
    untaggedColors: {},
    corsProxyURL: 'https://cors-proxy.firu.dev',
    mapProvider: 'google',
    customMapURL: '',
  },
  localStorage,
  { mergeDefaults: true },
);

watch(
  () => settings.value.language,
  (newLang) => {
    LuxonSettings.defaultLocale = newLang;
  },
);
LuxonSettings.defaultLocale = settings.value.language;

export function mapURL(): string {
  const { mapProvider, customMapURL } = settings.value;
  if (mapProvider === 'custom') return customMapURL.trim() || MAP_PROVIDERS.google.url;
  return MAP_PROVIDERS[mapProvider]?.url ?? MAP_PROVIDERS.google.url;
}

// -------------------------- theme --------------------------
function getSystemThemePreference() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getBrowserHourCycle(): HourCycle {
  const formatter = new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
  });
  const resolved = formatter.resolvedOptions().hourCycle;
  if (resolved === 'h11' || resolved === 'h12') {
    return 'h12';
  }
  return 'h23';
}

// auto html tag update
function applyTheme(theme: Theme) {
  if (theme === 'auto') document.documentElement.setAttribute('data-theme', getSystemThemePreference());
  else document.documentElement.setAttribute('data-theme', theme);
}

// run right after load
applyTheme(settings.value.theme);
// watch for changes and apply automatically
watch(
  () => settings.value.theme,
  (newTheme) => applyTheme(newTheme),
);
