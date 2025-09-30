import { inject, Injectable } from '@angular/core';
import { Actions, ROOT_EFFECTS_INIT, createEffect, ofType } from '@ngrx/effects';
import { from, switchMap } from 'rxjs';
import { PersistenceService } from './persistence.service';
import { loadUsers, loadUsersSuccess, loadOrders, loadOrdersSuccess, setSelectedUserId } from './users.actions';
import { User, Order } from '../models';

@Injectable()
export class PersistenceEffects {
    private actions$ = inject(Actions);
    private storage = inject(PersistenceService);

    init$ = createEffect(() =>
        this.actions$.pipe(
            ofType(ROOT_EFFECTS_INIT),
            switchMap(async () => this.storage.load()),
            switchMap((s) => {
                if (s) {
                    const users = (Object.values(s.users?.entities ?? {}) as (User | undefined)[]).filter(Boolean) as User[];
                    const orders = (Object.values(s.orders?.entities ?? {}) as (Order | undefined)[]).filter(Boolean) as Order[];
                    return from([
                        loadUsersSuccess({ users }),
                        loadOrdersSuccess({ orders }),
                        setSelectedUserId({ id: s.users?.selectedUserId ?? null })
                    ]);
                }
                return from([loadUsers(), loadOrders()]);
            })
        )
    );
}
