/* `#/topic/<t>/` (empty subtopic = all questions) has no path of its own once the trailing slash is gone, so it is /topic/<t>/all.
   Subtopic and job names may hold '/', so those routes are catch-all and join their segments again. */
export const ALL_SEGMENT = 'all';

export const subHref = (topic: string, sub: string) => `/topic/${topic}/${encodeURIComponent(sub)}`;
export const jobHref = (name: string) => `/job/${encodeURIComponent(name)}`;

export const joinParam = (p: string | string[] | undefined): string => (Array.isArray(p) ? p.join('/') : p ?? '');
