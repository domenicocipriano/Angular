import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listanews } from './listanews';

describe('Listanews', () => {
  let component: Listanews;
  let fixture: ComponentFixture<Listanews>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listanews]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Listanews);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
