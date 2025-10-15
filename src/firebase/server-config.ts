import { initializeApp, getApps, App } from 'firebase-admin/app';

export async function initializeServerApp(): Promise<App> {
  const apps = getApps();
  if (apps.length > 0) {
    return apps[0];
  }
  
  // In a managed environment like Firebase App Hosting, 
  // initializeApp() will automatically use the runtime service account.
  return initializeApp();
}
