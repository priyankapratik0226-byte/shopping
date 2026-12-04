const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const hasFirebaseConfig = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId,
);

export interface OrderPayload {
  subtotal: number;
  discount: number;
  total: number;
}

export async function saveOrder(order: OrderPayload): Promise<void> {
  if (!hasFirebaseConfig) return;

  const [
    { getApp, getApps, initializeApp },
    { addDoc, collection, getFirestore, serverTimestamp },
  ] = await Promise.all([
    import('firebase/app'),
    import('firebase/firestore'),
  ]);

  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  const db = getFirestore(app);

  await addDoc(collection(db, 'orders'), {
    subtotal: order.subtotal,
    discount: order.discount,
    total: order.total,
    createdAt: serverTimestamp(),
  });
}
