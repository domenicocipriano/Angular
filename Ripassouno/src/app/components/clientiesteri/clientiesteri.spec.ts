import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Clientiesteri } from './clientiesteri';

describe('Clientiesteri', () => {
  let component: Clientiesteri;
  let fixture: ComponentFixture<Clientiesteri>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Clientiesteri]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Clientiesteri);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
