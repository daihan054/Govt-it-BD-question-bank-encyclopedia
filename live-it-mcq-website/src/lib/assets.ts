import Constants from 'expo-constants';

const APP_BASE: string = (Constants.expoConfig?.experiments?.baseUrl ?? '').replace(/\/+$/, '');
const SITE_ROOT: string = APP_BASE.endsWith('/next') ? APP_BASE.slice(0, -'/next'.length) : APP_BASE;

export const dataUrl = (path: string): string => `${APP_BASE}/data/${path.replace(/^\/+/, '')}`;

export const repoUrl = (path: string): string => `${SITE_ROOT}/repo/${path.replace(/^\/?repo\//, '').replace(/^\/+/, '')}`;

export const rewriteRepoLinks = (text: string): string =>
  text.replace(/(\]\(|src=["']|href=["'])\/?repo\//g, (_m, lead: string) => `${lead}${SITE_ROOT}/repo/`);

export const appBase = APP_BASE;
