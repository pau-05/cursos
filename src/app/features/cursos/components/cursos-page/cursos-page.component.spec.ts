import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CursosPageComponent } from './cursos-page.component';

describe('CursosPageComponent', () => {
  let component: CursosPageComponent;
  let fixture: ComponentFixture<CursosPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CursosPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CursosPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
