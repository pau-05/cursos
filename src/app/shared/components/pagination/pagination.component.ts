import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.component.scss',
  templateUrl: './pagination.component.html',
})
export class PaginationComponent {
  @Input({ required: true }) total!: number;   // total de ELEMENTOS que se los pasará el padre
  @Input() pagina = 1;
  @Input() porPagina = 6;
  @Output() paginaCambiada = new EventEmitter<number>();

  // Se recalculan solos cuando cambia un @Input
  get totalPaginas() {
    return Math.max(1, Math.ceil(this.total / this.porPagina));
  }

  // Array.from({ length: 3 }, (_, i) => i + 1) crea [1, 2, 3]
  get paginas() {
    return Array.from({ length: this.totalPaginas }, (_, i) => i + 1);
  }

  ir(p: number) {
    if (p < 1 || p > this.totalPaginas || p === this.pagina) return;   // ignora pulsaciones inválidas
    this.paginaCambiada.emit(p);
  }
}
