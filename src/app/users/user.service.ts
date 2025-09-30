import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { User, Order } from './models';

@Injectable({ providedIn: 'root' })
export class UserService {
    private readonly http = inject(HttpClient);

    getUsers(): Observable<User[]> {
        return this.http.get<User[]>(environment.usersUrl);
    }

    getOrders(): Observable<Order[]> {
        return this.http.get<Order[]>(environment.ordersUrl);
    }

    getUserDetails(id: number): Observable<User | null> {
        return this.http.get<User[]>(environment.usersUrl).pipe(
            map(list => list.find(u => u.id === id) ?? null)
        );
    }
}
