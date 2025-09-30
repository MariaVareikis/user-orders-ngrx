import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserTotal } from './user-total';

describe('UserTotal', () => {
  let component: UserTotal;
  let fixture: ComponentFixture<UserTotal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserTotal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserTotal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
