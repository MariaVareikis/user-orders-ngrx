import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { selectUserNameAndTotal } from '../../store/users.selectors';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-user-name',
  standalone: true,
  imports: [AsyncPipe, MatIconModule],
  templateUrl: './user-name.html',
  styleUrls: ['./user-name.scss']
})
export class UserName {
  private store = inject(Store);
  vm$ = this.store.select(selectUserNameAndTotal);
}
