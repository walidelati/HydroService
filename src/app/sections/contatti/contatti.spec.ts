import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContattiComponent } from './contatti';

describe('Contatti', () => {
  let component: ContattiComponent;
  let fixture: ComponentFixture<ContattiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContattiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContattiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
