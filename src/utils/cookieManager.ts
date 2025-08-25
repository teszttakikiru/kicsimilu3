export interface CookieSettings {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const COOKIE_KEY = 'cutler-cookie-settings';

export const defaultSettings: CookieSettings = {
  necessary: true,
  analytics: false,
  marketing: false,
};

export const getCookieSettings = (): CookieSettings | null => {
  try {
    const stored = localStorage.getItem(COOKIE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const setCookieSettings = (settings: CookieSettings): void => {
  localStorage.setItem(COOKIE_KEY, JSON.stringify(settings));
};

export const clearCookieSettings = (): void => {
  localStorage.removeItem(COOKIE_KEY);
};

export const hasUserMadeChoice = (): boolean => {
  return getCookieSettings() !== null;
};