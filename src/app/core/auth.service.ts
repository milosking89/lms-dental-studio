import { Injectable, signal } from '@angular/core';
import { User, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

/**
 * Admin = Firebase Auth korisnik čiji UID postoji kao dokument u kolekciji `admins`.
 * (Dokument se ručno dodaje u Firebase konzoli – vidi README.)
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  /** undefined = još se učitava */
  readonly user = signal<User | null | undefined>(undefined);
  readonly isAdmin = signal(false);

  /** Razrešava se kada je poznat prvi auth status (koristi guard). */
  readonly ready: Promise<void>;

  constructor() {
    this.ready = new Promise<void>((resolve) => {
      onAuthStateChanged(auth, async (u) => {
        this.user.set(u);
        this.isAdmin.set(u ? await this.checkAdmin(u.uid) : false);
        resolve();
      });
    });
  }

  async login(email: string, password: string): Promise<void> {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const ok = await this.checkAdmin(cred.user.uid);
    this.isAdmin.set(ok);
    if (!ok) {
      await signOut(auth);
      throw new Error('not-admin');
    }
  }

  logout(): Promise<void> {
    this.isAdmin.set(false);
    return signOut(auth);
  }

  private async checkAdmin(uid: string): Promise<boolean> {
    try {
      const snap = await getDoc(doc(db, 'admins', uid));
      return snap.exists();
    } catch {
      return false;
    }
  }
}
