import { createAction, props } from '@ngrx/store';
import { User, Order } from '../models';
import { Update } from '@ngrx/entity';

export const loadUsers = createAction('[Users] Load Users');
export const loadUsersSuccess = createAction('[Users] Load Users Success', props<{ users: User[] }>());
export const loadUsersFailure = createAction('[Users] Load Users Failure', props<{ error: unknown }>());

export const loadOrders = createAction('[Orders] Load Orders');
export const loadOrdersSuccess = createAction('[Orders] Load Orders Success', props<{ orders: Order[] }>());
export const loadOrdersFailure = createAction('[Orders] Load Orders Failure', props<{ error: unknown }>());

export const setSelectedUserId = createAction('[Users] Set Selected User Id', props<{ id: number | null }>());

export const upsertUser = createAction('[Users] Upsert User', props<{ user: User }>());
export const updateUser = createAction('[Users] Update User', props<{ update: Update<User> }>());
export const removeUser = createAction('[Users] Remove User', props<{ id: number }>());

export const upsertOrder = createAction('[Orders] Upsert Order', props<{ order: Order }>());
export const updateOrder = createAction('[Orders] Update Order', props<{ update: Update<Order> }>());
export const removeOrder = createAction('[Orders] Remove Order', props<{ id: number }>());

export const loadUserDetails = createAction('[Users] Load User Details', props<{ id: number }>());
export const loadUserDetailsSuccess = createAction('[Users] Load User Details Success', props<{ user: User | null }>());
export const loadUserDetailsFailure = createAction('[Users] Load User Details Failure', props<{ error: unknown }>());
