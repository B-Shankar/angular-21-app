import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgEffect } from './ng-effect';

describe('NgEffect', () => {
  let component: NgEffect;
  let fixture: ComponentFixture<NgEffect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgEffect],
    }).compileComponents();

    fixture = TestBed.createComponent(NgEffect);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
