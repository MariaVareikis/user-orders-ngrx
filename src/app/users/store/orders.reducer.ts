import { createFeature, createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { Order } from '../models';
import { ORDERS_FEATURE_KEY } from './users.feature-key';
import { loadOrdersSuccess, upsertOrder, updateOrder, removeOrder } from './users.actions';

export interface OrdersState extends EntityState<Order> { }

export const ordersAdapter = createEntityAdapter<Order>({
    selectId: o => o.id
});

const initialState: OrdersState = ordersAdapter.getInitialState();

export const ordersReducer = createReducer(
    initialState,
    on(loadOrdersSuccess, (state, { orders }) => ordersAdapter.setAll(orders, state)),
    on(upsertOrder, (state, { order }) => ordersAdapter.upsertOne(order, state)),
    on(updateOrder, (state, { update }) => ordersAdapter.updateOne(update, state)),
    on(removeOrder, (state, { id }) => ordersAdapter.removeOne(id, state))
);

export const ordersFeature = createFeature({
    name: ORDERS_FEATURE_KEY,
    reducer: ordersReducer
});
