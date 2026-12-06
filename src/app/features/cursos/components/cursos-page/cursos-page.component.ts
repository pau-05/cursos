import { Component, inject, signal } from '@angular/core';
import { FiltroCursosComponent } from '../filtro-cursos/filtro-cursos.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { CursosService } from '../../../../core/services/cursos.service';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { CursoItemComponent } from '../curso-item/curso-item.component';
// toSignal convierte un Observable en un signal, para leerlo en la plantilla sin async pipe
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [AsyncPipe, FiltroCursosComponent, PaginationComponent, CursoItemComponent],
  selector: 'app-cursos-page',
  styleUrl: './cursos-page.component.scss',
  templateUrl: './cursos-page.component.html',
})
export class CursosPageComponent {

  private cursosService = inject(CursosService);      // declarado antes de usarlo en vista$
  private _pagina = new BehaviorSubject(1);
  porPagina = 6;
  mensajes = signal<Record<number, string>>({});
  
  vista$ = combineLatest([this.cursosService.cursosFiltrados$, this._pagina, this.cursosService.progreso$]).pipe(
    map(([lista, pagina, progreso]) => ({
      total: lista.length,
      pagina,
      items: lista.slice((pagina - 1) * this.porPagina, pagina * this.porPagina),
      progreso
    }))
  );

  cambiarPagina(p: number) {
    this._pagina.next(p);
  }

  // Se ejecuta cuando una tarjeta emite el evento (click en el botón)
  alternarFavorito(id: number) {
    this.cursosService.alternar(id);
  }

  alCambiarProgreso(id: number, valor: number) {
    this.cursosService.setProgreso(id, valor).subscribe(exito => {
      const texto = exito ? 'Progreso guardado' : 'Error al guardar: se ha restaurado el valor';
      this.mensajes.update(m => ({ ...m, [id]: texto }));
    });
  }
}
