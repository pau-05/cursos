import { Component, Input, AfterViewInit, ElementRef, inject, EventEmitter, Output } from '@angular/core';
import { Curso } from '../../../../core/models/curso';

//Para interactuar con elementos de Bootstrap, en este caso con el modal
declare var bootstrap: any;

@Component({
  selector: 'app-detalle-curso',
  styleUrl: './detalle-curso.component.scss',
  templateUrl: './detalle-curso.component.html',
})
export class DetalleCursoComponent implements AfterViewInit {

  @Input({ required: true }) curso!: Curso;
  @Output() cerrar = new EventEmitter<boolean>();

  private elementRef = inject(ElementRef);

  ngAfterViewInit(): void {
    const modalElement = this.elementRef.nativeElement.querySelector('.modal');

    const modal = new bootstrap.Modal(modalElement);
    modal.show();

    modalElement.addEventListener('hidden.bs.modal', () => {
      this.alPulsarCerrar();
    });
  }

  //Le envía el booleano al padre para que vuelva la función a false
  alPulsarCerrar() {
    this.cerrar.emit(false);
  }
}