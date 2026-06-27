import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Createapplication } from './createapplication';

describe('Createapplication', () => {
  let component: Createapplication;
  let fixture: ComponentFixture<Createapplication>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Createapplication],
    }).compileComponents();

    fixture = TestBed.createComponent(Createapplication);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
