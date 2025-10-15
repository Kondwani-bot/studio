
import { initializeApp, getApps, App } from 'firebase-admin/app';
import { credential } from 'firebase-admin';

function getServerConfig() {
  const serviceAccount = process.env.SERVICE_ACCOUNT;
  if (!serviceAccount) {
    throw new Error('SERVICE_ACCOUNT environment variable is not set.');
  }

  try {
    const serviceAccountJson = JSON.parse(serviceAccount);
    return {
      credential: credential.cert(serviceAccountJson),
    };
  } catch (e) {
    throw new Error('Failed to parse SERVICE_ACCOUNT environment variable.');
  }
}

export async function initializeServerApp(): Promise<App> {
  const apps = getApps();
  if (apps.length > 0) {
    return apps[0];
  }
  
  const config = getServerConfig();
  return initializeApp(config);
}
