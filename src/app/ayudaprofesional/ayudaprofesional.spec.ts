import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ayudaprofesional } from './ayudaprofesional';

describe('Ayudaprofesional', () => {
  let component: Ayudaprofesional;
  let fixture: ComponentFixture<Ayudaprofesional>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ayudaprofesional]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ayudaprofesional);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
