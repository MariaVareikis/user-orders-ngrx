import { createFeature, createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { User } from '../models';
import { USERS_FEATURE_KEY } from './users.feature-key';
import {
    loadUsersSuccess, setSelectedUserId,
    upsertUser, updateUser, removeUser,
    loadUserDetailsSuccess
} from './users.actions';

export interface UsersState extends EntityState<User> {
    selectedUserId: number | null;
    loaded: boolean;
}

export const usersAdapter = createEntityAdapter<User>({
    sortComparer: false
});

const initialState: UsersState = usersAdapter.getInitialState({
    selectedUserId: null,
    loaded: false
});

export const usersReducer = createReducer(
    initialState,
    on(loadUsersSuccess, (state, { users }) => usersAdapter.setAll(users, { ...state, loaded: true })),
    on(upsertUser, (state, { user }) => usersAdapter.upsertOne(user, state)),
    on(updateUser, (state, { update }) => usersAdapter.updateOne(update, state)),
    on(removeUser, (state, { id }) => usersAdapter.removeOne(id, state)),
    on(loadUserDetailsSuccess, (state, { user }) => user ? usersAdapter.upsertOne(user, state) : state),
    on(setSelectedUserId, (state, { id }) => ({ ...state, selectedUserId: id }))
);

export const usersFeature = createFeature({
    name: USERS_FEATURE_KEY,
    reducer: usersReducer
});
