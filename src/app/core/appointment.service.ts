import { Injectable, signal } from '@angular/core';
import {
  Timestamp,
  Unsubscribe,
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { AppointmentRequest, AppointmentStatus } from './models';

/** Zahtevi sa kontakt forme – kolekcija `appointments`. Svako može da upiše, samo admin čita. */
@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private readonly col = collection(db, 'appointments');
  private unsub: Unsubscribe | null = null;

  readonly requests = signal<AppointmentRequest[]>([]);
  readonly loaded = signal(false);

  submit(req: Omit<AppointmentRequest, 'id' | 'status' | 'createdAt'>) {
    return addDoc(this.col, { ...req, status: 'novo', createdAt: serverTimestamp() });
  }

  /** Pokreće slušanje (samo u admin panelu). */
  watch() {
    if (this.unsub) return;
    this.unsub = onSnapshot(
      query(this.col, orderBy('createdAt', 'desc')),
      (snap) => {
        this.requests.set(
          snap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              ...data,
              createdAt: data['createdAt'] instanceof Timestamp ? data['createdAt'].toDate() : null,
            } as AppointmentRequest;
          }),
        );
        this.loaded.set(true);
      },
      (err) => {
        console.warn('[AppointmentService]', err.message);
        this.loaded.set(true);
      },
    );
  }

  stop() {
    this.unsub?.();
    this.unsub = null;
  }

  setStatus(id: string, status: AppointmentStatus) {
    return updateDoc(doc(this.col, id), { status });
  }

  remove(id: string) {
    return deleteDoc(doc(this.col, id));
  }
}
