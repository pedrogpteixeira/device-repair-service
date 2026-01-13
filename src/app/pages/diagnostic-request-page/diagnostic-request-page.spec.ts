import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiagnosticRequestPage } from './diagnostic-request-page';

describe('DiagnosticRequestPage', () => {
  let component: DiagnosticRequestPage;
  let fixture: ComponentFixture<DiagnosticRequestPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiagnosticRequestPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiagnosticRequestPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
