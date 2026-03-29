import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fornitorestero } from './fornitorestero';

describe('Fornitorestero', () => {
  let component: Fornitorestero;
  let fixture: ComponentFixture<Fornitorestero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fornitorestero]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fornitorestero);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
