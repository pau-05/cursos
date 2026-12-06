import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { CursosService } from '../../../../core/services/cursos.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-filtro-cursos',
  styleUrl: './filtro-cursos.component.scss',
  templateUrl: './filtro-cursos.component.html',
})
export class FiltroCursosComponent {
  private cursosService = inject(CursosService);

  form = new FormGroup({
    texto: new FormControl('', { nonNullable: true }),
    categoria: new FormControl('', { nonNullable: true })
  });

  constructor() {
    this.form.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged((a, b) => a.texto === b.texto && a.categoria === b.categoria),
      takeUntilDestroyed()
    ).subscribe(({ texto, categoria }) => {
      this.cursosService.setFiltros(texto ?? '', categoria ?? '');
      //console.log(texto, categoria)
    });
  }
}
