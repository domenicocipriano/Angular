import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fornitoriesteri } from './fornitoriesteri';

describe('Fornitoriesteri', () => {
  let component: Fornitoriesteri;
  let fixture: ComponentFixture<Fornitoriesteri>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fornitoriesteri]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fornitoriesteri);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
