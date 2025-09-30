import { Component, ViewChild, inject } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators, FormGroupDirective } from '@angular/forms';
import { Store } from '@ngrx/store';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { take } from 'rxjs/operators';
import { selectNextUserId } from '../../store/users.selectors';
import { setSelectedUserId, upsertUser } from '../../store/users.actions';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './add-user.html',
  styleUrls: ['./add-user.scss']
})
export class AddUser {
  private readonly store = inject(Store);

  @ViewChild(FormGroupDirective, { static: true }) formDir!: FormGroupDirective;

  form = new FormGroup({
    name: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.maxLength(50)]
    })
  });
  get nameCtrl() { return this.form.controls.name; }

  addUser(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const name = this.nameCtrl.value.trim();
    if (!name) return;

    this.store.select(selectNextUserId).pipe(take(1)).subscribe(nextId => {
      this.store.dispatch(upsertUser({ user: { id: nextId, name } }));
      this.store.dispatch(setSelectedUserId({ id: nextId }));

      this.formDir.resetForm({ name: '' });
    });
  }
}
