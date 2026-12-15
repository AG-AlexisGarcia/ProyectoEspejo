import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarea } from '../../interfaces/tarea-interface';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css'
})
export class TaskItemComponent {
  @Input({ required: true }) tarea!: Tarea;
  @Output() toggleEstado = new EventEmitter<number>();
  @Output() eliminar = new EventEmitter<number>();

  onCambiarEstado(): void {
    this.toggleEstado.emit(this.tarea.id);
  }

  onEliminar(): void {
    this.eliminar.emit(this.tarea.id);
  }
}
