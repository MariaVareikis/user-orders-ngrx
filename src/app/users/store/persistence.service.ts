import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, Order } from '../models';

const LS_KEY = 'appState_v1';

export interface PersistedState {
    users?: {
        entities: Record<string, User>;
        selectedUserId: number | null;
    };
    orders?: {
        entities: Record<string, Order>;
    };
}

@Injectable({ providedIn: 'root' })
export class PersistenceService {
    private subject = new BehaviorSubject<PersistedState | null>(this.read());
    readonly state$: Observable<PersistedState | null> = this.subject.asObservable();

    load(): PersistedState | null {
        const s = this.read();
        this.subject.next(s);
        return s;
    }

    save(slice: PersistedState) {
        const next = { ...(this.subject.value ?? {}), ...slice };
        localStorage.setItem(LS_KEY, JSON.stringify(next));
        this.subject.next(next);
    }

    clear() {
        localStorage.removeItem(LS_KEY);
        this.subject.next(null);
    }

    private read(): PersistedState | null {
        try {
            const raw = localStorage.getItem(LS_KEY);
            return raw ? (JSON.parse(raw) as PersistedState) : null;
        } catch {
            return null;
        }
    }
}
