import { Injectable, computed, signal } from '@angular/core';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db, firebaseNotConfigured } from './firebase';
import { EMPTY_NOTICE, SiteNotice, isNoticeVisible } from './models';

/** Jedno obaveštenje na početnoj strani, čuva se u dokumentu `site/notice`. */
@Injectable({ providedIn: 'root' })
export class NoticeService {
  private readonly ref = doc(db, 'site', 'notice');

  readonly notice = signal<SiteNotice | null>(null);
  readonly loaded = signal(false);
  readonly visible = computed(() => isNoticeVisible(this.notice()));

  constructor() {
    if (firebaseNotConfigured) {
      this.loaded.set(true);
      return;
    }
    onSnapshot(
      this.ref,
      (snap) => {
        this.notice.set(snap.exists() ? { ...EMPTY_NOTICE, ...(snap.data() as SiteNotice) } : null);
        this.loaded.set(true);
      },
      (err) => {
        console.warn('[NoticeService]', err.message);
        this.loaded.set(true);
      },
    );
  }

  save(notice: SiteNotice): Promise<void> {
    return setDoc(this.ref, {
      ...notice,
      showFrom: notice.showFrom || null,
      showUntil: notice.showUntil || null,
    });
  }
}
