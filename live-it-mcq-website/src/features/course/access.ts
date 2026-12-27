/*
 * Course lock: the class videos are shown only to users the site owner approved.
 * Video ids never ship in the bundle; they live in Firestore private/courseVideos, readable only by approved users and the admin.
 * Firestore: courseRequests/{uid} {name, email, at}, courseAccess/{uid} {at}, private/courseVideos {json, at}.
 */

/** Ids of the class videos, keyed by lesson.v (class number) */
export interface CourseVideos {
  VIDEO_BASE: string;
  YT_IDS: Record<number, string>;
  DRIVE: Record<number, string>;
}

export type CourseStatus = 'loading' | 'signed-out' | 'none' | 'requested' | 'granted';

export interface CourseAccess {
  status: CourseStatus;
  /** set only when status is 'granted' and the video list loaded */
  videos: CourseVideos | null;
  isAdmin: boolean;
}

export interface CourseRequest {
  uid: string;
  name: string;
  email: string;
  at: number;
  granted: boolean;
}

export const NO_ACCESS: CourseAccess = { status: 'loading', videos: null, isAdmin: false };

export function useCourseAccess(): CourseAccess {
  return NO_ACCESS;
}

export function requestCourseAccess(): Promise<void> {
  return Promise.reject(new Error('not implemented'));
}

export function cancelCourseRequest(): Promise<void> {
  return Promise.reject(new Error('not implemented'));
}

export function listCourseRequests(): Promise<CourseRequest[]> {
  return Promise.reject(new Error('not implemented'));
}

export function grantCourse(_uid: string): Promise<void> {
  return Promise.reject(new Error('not implemented'));
}

export function revokeCourse(_uid: string): Promise<void> {
  return Promise.reject(new Error('not implemented'));
}

export function saveCourseVideos(_videos: CourseVideos): Promise<void> {
  return Promise.reject(new Error('not implemented'));
}
