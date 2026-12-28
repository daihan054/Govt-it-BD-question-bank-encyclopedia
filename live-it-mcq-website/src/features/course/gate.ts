import { useCourseAccess, type CourseAccess, type CourseVideos } from './access';

/* The course (its tab, pages, routine and home links) is shown only with the video list of an approved user.
   'loading' counts as locked, so nothing about the course flashes up for a user who has no access. */
export const courseVideos = (a: CourseAccess): CourseVideos | null => (a.status === 'granted' && a.videos ? a.videos : null);

export const useCourseVideos = (): CourseVideos | null => courseVideos(useCourseAccess());

/* The Course tab is there for every signed-in user (to ask for access) and for the local app; videos still need access */
export const courseTab = (a: CourseAccess): boolean => a.status === 'none' || a.status === 'requested' || a.status === 'granted';

export const useCourseTab = (): { show: boolean; admin: boolean } => {
  const a = useCourseAccess();
  return { show: courseTab(a), admin: a.isAdmin };
};

/* the local serve.py app (access.ts may set `local`): the video list is a local file there, not Firestore */
export const isLocalCourse = (a: CourseAccess): boolean => !!(a as CourseAccess & { local?: boolean }).local;
