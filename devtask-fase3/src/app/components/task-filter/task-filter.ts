import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TipoFiltro } from '../../interfaces/tarea-interface';

@Component({
  selector: 'app-task-filter',
  standalone: true,
  imports: [],
  templateUrl: './task-filter.html',
  styleUrl: './task-filter.css'
})
export class TaskFilterComponent {
  @Input() filtroActivo: TipoFiltro = 'todas';
  @Output() filtroCambiado = new EventEmitter<TipoFiltro>();

  seleccionarFiltro(filtro: TipoFiltro): void {
    this.filtroCambiado.emit(filtro);
  }
}