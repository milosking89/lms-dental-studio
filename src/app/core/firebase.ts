import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { environment } from '../../environments/environment';

export const firebaseApp = initializeApp(environment.firebase);
export const db = getFirestore(firebaseApp);
export const auth = getAuth(firebaseApp);

/** true dok je u environment.ts ostala placeholder konfiguracija */
export const firebaseNotConfigured = environment.firebase.apiKey.startsWith('YOUR_');
