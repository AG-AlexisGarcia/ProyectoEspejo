import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Prioridad } from '../../interfaces/tarea-interface';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskFormComponent {
  titulo: string = '';
  prioridad: Prioridad = 'Media';

  @Output() tareaCreada = new EventEmitter<{ titulo: string; prioridad: Prioridad }>();

  onSubmit(evento: Event): void {
    evento.preventDefault();
    if (!this.titulo.trim()) return;

    this.tareaCreada.emit({
      titulo: this.titulo,
      prioridad: this.prioridad
    });

    this.titulo = '';
    this.prioridad = 'Media';
  }
}
