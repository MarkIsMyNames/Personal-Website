import { useSyncExternalStore } from 'react';

export enum ColorScheme {
  Light = 'light',
  Dark = 'dark',
}

const STORAGE_KEY: string = 'color-scheme';
const CHANGE_EVENT: string = 'change';

const listeners: Set<() => void> = new Set();

function deviceIsDark(): MediaQueryList {
  return window.matchMedia('(prefers-color-scheme: dark)');
}

function savedColorScheme(): ColorScheme | undefined {
  const saved: string | null = localStorage.getItem(STORAGE_KEY);
  return Object.values(ColorScheme).find(
    (scheme: ColorScheme): boolean => scheme.toString() === saved,
  );
}

function currentColorScheme(): ColorScheme {
  return savedColorScheme() ?? (deviceIsDark().matches ? ColorScheme.Dark : ColorScheme.Light);
}

/** The CSS follows the device by itself; only a visitor's own choice needs applying. */
export function applySavedColorScheme(): void {
  const saved: ColorScheme | undefined = savedColorScheme();
  if (saved !== undefined) {
    document.documentElement.dataset['colorScheme'] = saved;
  }
}

export function switchColorScheme(): void {
  localStorage.setItem(
    STORAGE_KEY,
    currentColorScheme() === ColorScheme.Dark ? ColorScheme.Light : ColorScheme.Dark,
  );
  applySavedColorScheme();
  listeners.forEach((listener: () => void): void => {
    listener();
  });
}

function subscribe(listener: () => void): () => void {
  const device: MediaQueryList = deviceIsDark();
  listeners.add(listener);
  device.addEventListener(CHANGE_EVENT, listener);
  return (): void => {
    listeners.delete(listener);
    device.removeEventListener(CHANGE_EVENT, listener);
  };
}

export function useColorScheme(): ColorScheme {
  return useSyncExternalStore(subscribe, currentColorScheme);
}
