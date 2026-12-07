import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Curso } from '../../../../core/models/curso';
import { MapaProgreso } from '../../../../core/models/mapa-progreso';
import { DetalleCursoComponent } from '../detalle-curso/detalle-curso.component';

@Component({
  imports: [DetalleCursoComponent],
  selector: 'app-curso-item',
  styleUrl: './curso-item.component.scss',
  templateUrl: './curso-item.component.html',
})
export class CursoItemComponent {
  @Input({ required: true }) curso!: Curso;
  @Input() progresoActual = 0;
  @Output() progresoCambiado = new EventEmitter<{ id: number; valor: number }>();
  @Output() favorito = new EventEmitter<number>();
  @Input() mensaje = '';
  mostrarComponente = false;

  alPulsarFavorito() {
    // emit envía el viaje al padre; la tarjeta no sabe qué hará el padre con él
    this.favorito.emit(this.curso.id);
  }
  alPulsarCambiarProgreso(valor: number) {
    this.progresoCambiado.emit({ id: this.curso.id, valor });
  }
  alPulsarDetalles() {
    console.log(this.mostrarComponente);
    this.mostrarComponente = true;
    console.log(this.mostrarComponente);
  }

  alPulsarCerrar(cerrar: boolean) {
    console.log('booleano recibido:', cerrar);
    this.mostrarComponente = cerrar;;
  }
}
