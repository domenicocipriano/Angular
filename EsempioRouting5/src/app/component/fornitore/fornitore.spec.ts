import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fornitore } from './fornitore';

describe('Fornitore', () => {
  let component: Fornitore;
  let fixture: ComponentFixture<Fornitore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fornitore]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fornitore);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
