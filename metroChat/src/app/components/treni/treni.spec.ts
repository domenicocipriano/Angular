import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Treni } from './treni';

describe('Treni', () => {
  let component: Treni;
  let fixture: ComponentFixture<Treni>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Treni]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Treni);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
