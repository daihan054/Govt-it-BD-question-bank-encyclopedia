import { useCourseAccess, type CourseAccess, type CourseVideos } from './access';

/* The course (its tab, pages, routine and home links) is shown only with the video list of an approved user.
   'loading' counts as locked, so nothing about the course flashes up for a user who has no access. */
export const courseVideos = (a: CourseAccess): CourseVideos | null => (a.status === 'granted' && a.videos ? a.videos : null);

export const useCourseVideos = (): CourseVideos | null => courseVideos(useCourseAccess());

/* the local serve.py app (access.ts may set `local`): the video list is a local file there, not Firestore */
export const isLocalCourse = (a: CourseAccess): boolean => !!(a as CourseAccess & { local?: boolean }).local;
