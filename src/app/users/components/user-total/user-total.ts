import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { selectUserNameAndTotal } from '../../store/users.selectors';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-user-total',
  standalone: true,
  imports: [AsyncPipe, MatIconModule],
  templateUrl: './user-total.html',
  styleUrls: ['./user-total.scss']
})
export class UserTotal {
  private store = inject(Store);
  vm$ = this.store.select(selectUserNameAndTotal);
}
