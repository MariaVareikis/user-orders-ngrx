import { createSelector } from '@ngrx/store';
import { usersAdapter, usersFeature } from './users.reducer';
import { ordersAdapter, ordersFeature } from './orders.reducer';

const usersSelectors = usersAdapter.getSelectors(usersFeature.selectUsersState);
const ordersSelectors = ordersAdapter.getSelectors(ordersFeature.selectOrdersState);

export const selectAllUsers = usersSelectors.selectAll;
export const selectUserEntities = usersSelectors.selectEntities;
export const selectUserIds = usersSelectors.selectIds as unknown as () => number[]; // ids как number[]
export const selectSelectedUserId = usersFeature.selectSelectedUserId;

export const selectSelectedUser = createSelector(
    selectUserEntities,
    selectSelectedUserId,
    (entities, id) => (id != null ? entities[id] ?? null : null)
);

export const selectAllOrders = ordersSelectors.selectAll;

export const selectOrdersOfSelectedUser = createSelector(
    selectAllOrders,
    selectSelectedUserId,
    (orders, id) => (id == null ? [] : orders.filter(o => o.userId === id))
);

export const selectUserNameAndTotal = createSelector(
    selectSelectedUser,
    selectOrdersOfSelectedUser,
    (user, orders) => ({
        userName: user?.name ?? '',
        totalOrdersAmount: orders.reduce((s, o) => s + o.total, 0)
    })
);

export const selectNextUserId = createSelector(
    selectUserIds,
    (ids) => (ids.length ? Math.max(...ids) + 1 : 1)
);
