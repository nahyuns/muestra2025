import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Seccioninformativa } from './seccioninformativa';

describe('Seccioninformativa', () => {
  let component: Seccioninformativa;
  let fixture: ComponentFixture<Seccioninformativa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Seccioninformativa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Seccioninformativa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
