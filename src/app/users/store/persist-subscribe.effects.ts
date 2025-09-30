import { inject, Injectable } from '@angular/core';
import { createEffect } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { debounceTime, map, tap } from 'rxjs/operators';
import { usersFeature } from './users.reducer';
import { ordersFeature } from './orders.reducer';
import { combineLatest } from 'rxjs';
import { PersistenceService } from './persistence.service';
import { Dictionary } from '@ngrx/entity';

function compactDict<T>(dict: Dictionary<T>): Record<string, T> {
    const out: Record<string, T> = {};
    for (const k in dict) {
        const v = dict[k];
        if (v !== undefined) out[k] = v;
    }
    return out;
}

@Injectable()
export class PersistSubscribeEffects {
    private store = inject(Store);
    private storage = inject(PersistenceService);

    persist$ = createEffect(
        () =>
            combineLatest([
                this.store.select(usersFeature.selectUsersState),
                this.store.select(ordersFeature.selectOrdersState)
            ]).pipe(
                debounceTime(150),
                map(([users, orders]) => ({
                    users: {
                        entities: compactDict(users.entities),
                        selectedUserId: users.selectedUserId
                    },
                    orders: { entities: compactDict(orders.entities) }
                })),
                tap(slice => this.storage.save(slice))
            ),
        { dispatch: false }
    );
}
