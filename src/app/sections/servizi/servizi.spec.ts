import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiziComponent } from './servizi';

describe('Servizi', () => {
  let component: ServiziComponent;
  let fixture: ComponentFixture<ServiziComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiziComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiziComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
