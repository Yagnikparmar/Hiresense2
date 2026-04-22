import admin from "firebase-admin";

const initializeFirebaseAdmin = () => {
  if (admin.apps.length) {
    return true;
  }

  try {
    if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
      const serviceAccount = JSON.parse(
        process.env.FIREBASE_SERVICE_ACCOUNT_KEY,
      );
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      return true;
    }

    if (
      process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY
    ) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
        }),
      });
      return true;
    }

    return false;
  } catch (error) {
    console.error(`Firebase initialization failed: ${error.message}`);
    return false;
  }
};

export const firebaseAuth = () => {
  if (!admin.apps.length) {
    throw new Error("Firebase is not configured");
  }
  return admin.auth();
};

export default initializeFirebaseAdmin;
