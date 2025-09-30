import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { UserService } from '../user.service';
import {
    loadUsers, loadUsersSuccess, loadUsersFailure,
    loadOrders, loadOrdersSuccess, loadOrdersFailure,
    setSelectedUserId, loadUserDetails, loadUserDetailsFailure,
    upsertUser, updateUser
} from './users.actions';
import { catchError, filter, map, of, switchMap, withLatestFrom } from 'rxjs';
import { selectUserEntities } from './users.selectors';
import { User } from '../models';

@Injectable()
export class UsersEffects {
    private actions$ = inject(Actions);
    private api = inject(UserService);
    private store = inject(Store);

    loadUsers$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadUsers),
            switchMap(() =>
                this.api.getUsers().pipe(
                    map(users => loadUsersSuccess({ users })),
                    catchError(error => of(loadUsersFailure({ error })))
                )
            )
        )
    );

    loadOrders$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadOrders),
            switchMap(() =>
                this.api.getOrders().pipe(
                    map(orders => loadOrdersSuccess({ orders })),
                    catchError(error => of(loadOrdersFailure({ error })))
                )
            )
        )
    );

    selectedUserDetails$ = createEffect(() =>
        this.actions$.pipe(
            ofType(setSelectedUserId),
            map(a => a.id),
            filter((id): id is number => id != null),
            switchMap(id =>
                this.api.getUserDetails(id).pipe(
                    filter((u): u is User => !!u),
                    withLatestFrom(this.store.select(selectUserEntities)),
                    map(([apiUser, entities]) => {
                        const existing = entities[apiUser.id];
                        if (existing) {
                            const { name, ...rest } = apiUser;
                            return updateUser({ update: { id: apiUser.id, changes: rest } });
                        }
                        return upsertUser({ user: apiUser });
                    }),
                    catchError(error => of(loadUserDetailsFailure({ error })))
                )
            )
        )
    );

    triggerDetailsOnExplicit$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadUserDetails),
            switchMap(({ id }) =>
                this.api.getUserDetails(id).pipe(
                    filter((u): u is User => !!u),
                    withLatestFrom(this.store.select(selectUserEntities)),
                    map(([apiUser, entities]) => {
                        const existing = entities[apiUser.id];
                        if (existing) {
                            const { name, ...rest } = apiUser;
                            return updateUser({ update: { id: apiUser.id, changes: rest } });
                        }
                        return upsertUser({ user: apiUser });
                    }),
                    catchError(error => of(loadUserDetailsFailure({ error })))
                )
            )
        )
    );
}
