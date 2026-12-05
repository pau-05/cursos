import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FiltroCursosComponent } from './filtro-cursos.component';

describe('FiltroCursosComponent', () => {
  let component: FiltroCursosComponent;
  let fixture: ComponentFixture<FiltroCursosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltroCursosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FiltroCursosComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
