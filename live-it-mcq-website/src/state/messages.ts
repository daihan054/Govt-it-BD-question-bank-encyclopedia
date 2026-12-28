export const MSG = {
  saveFailedStatic: 'Could not save. Check whether the browser storage is full (Settings → export your Progress).',
  saveFailedLocal: 'Could not save. Check that the black start-exam.bat window is still open.',
  importBadFile: 'Could not read the file.',
  importOk: 'Progress added.',
  importDeletes: (n: number) => `This file will delete ${n} of your exam result${n === 1 ? '' : 's'}. Add it anyway?`,
  signInOff: 'Google sign-in is not enabled on this site.',
  signInFailed: 'Sign in failed: ',
  signOutConfirm: 'Sign out? Your progress will be removed from this browser but stays saved in your account.',
  signInButton: 'Sign in with Google',
  cloudSavingTitle: ' — progress is being saved to the cloud.',
  cloudLoadFailedTitle: 'Could not load progress from the cloud (check the Firestore rules).',
};
