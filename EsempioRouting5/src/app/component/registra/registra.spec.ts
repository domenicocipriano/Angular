import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Registra } from './registra';

describe('Registra', () => {
  let component: Registra;
  let fixture: ComponentFixture<Registra>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Registra]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Registra);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
