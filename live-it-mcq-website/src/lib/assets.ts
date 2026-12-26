import Constants from 'expo-constants';

const APP_BASE: string = (Constants.expoConfig?.experiments?.baseUrl ?? '').replace(/\/+$/, '');

export const dataUrl = (path: string): string => `${APP_BASE}/data/${path.replace(/^\/+/, '')}`;

export const repoUrl = (path: string): string => `${APP_BASE}/repo/${path.replace(/^\/?repo\//, '').replace(/^\/+/, '')}`;

export const rewriteRepoLinks = (text: string): string =>
  text.replace(/(\]\(|src=["']|href=["'])\/?repo\//g, (_m, lead: string) => `${lead}${APP_BASE}/repo/`);

export const appBase = APP_BASE;
