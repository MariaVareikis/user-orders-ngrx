import { Component } from '@angular/core';
import { UserOrders } from './users/components/user-orders/user-orders';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserOrders],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App { }
