import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sceen1 } from './sceen1';

describe('Sceen1', () => {
  let component: Sceen1;
  let fixture: ComponentFixture<Sceen1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sceen1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sceen1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
