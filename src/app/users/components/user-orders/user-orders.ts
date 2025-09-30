import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { selectAllUsers, selectSelectedUser, selectSelectedUserId } from '../../store/users.selectors';
import { removeUser, setSelectedUserId, updateUser, upsertOrder } from '../../store/users.actions';
import { UserName } from '../user-name/user-name';
import { UserTotal } from '../user-total/user-total';
import { AddUser } from '../add-user/add-user';

import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-user-orders',
  standalone: true,
  imports: [
    AsyncPipe, ReactiveFormsModule,
    MatCardModule, MatChipsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatDividerModule, MatIconModule,
    UserName, UserTotal, AddUser
  ],
  templateUrl: './user-orders.html',
  styleUrls: ['./user-orders.scss']
})
export class UserOrders {
  private store = inject(Store);

  users$ = this.store.select(selectAllUsers);
  selectedId$ = this.store.select(selectSelectedUserId);
  selectedUser$ = this.store.select(selectSelectedUser);

  readonly nameCtrl = new FormControl<string>('', {
    nonNullable: true,
    validators: [Validators.required, Validators.maxLength(50)]
  });

  constructor() {
    this.selectedUser$.pipe(filter(Boolean))
      .subscribe(u => this.nameCtrl.setValue(u!.name, { emitEvent: false }));
    this.selectedId$.pipe(filter(id => id == null))
      .subscribe(() => this.nameCtrl.reset('', { emitEvent: false }));
  }

  pick(id: number | null): void {
    this.store.dispatch(setSelectedUserId({ id }));
  }

  saveName(selectedId: number): void {
    const raw = this.nameCtrl.value.trim();
    if (!raw || this.nameCtrl.invalid) return;
    this.store.dispatch(updateUser({ update: { id: selectedId, changes: { name: raw } } }));
  }

  removeSelected(id: number): void {
    this.store.dispatch(setSelectedUserId({ id: null }));
    this.store.dispatch(removeUser({ id }));
  }

  addOrderForSelected(id: number): void {
    const oid = Math.floor(Math.random() * 100000);
    this.store.dispatch(upsertOrder({ order: { id: oid, userId: id, total: 25 } }));
  }
}
