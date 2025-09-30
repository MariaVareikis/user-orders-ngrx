import { ApplicationConfig, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideHttpClient } from '@angular/common/http';

import { usersFeature } from './users/store/users.reducer';
import { ordersFeature } from './users/store/orders.reducer';
import { UsersEffects } from './users/store/users.effects';
import { PersistenceEffects } from './users/store/persistence.effects';
import { PersistSubscribeEffects } from './users/store/persist-subscribe.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideStore({
      [usersFeature.name]: usersFeature.reducer,
      [ordersFeature.name]: ordersFeature.reducer
    }),
    provideEffects([UsersEffects, PersistenceEffects, PersistSubscribeEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })
  ]
};
