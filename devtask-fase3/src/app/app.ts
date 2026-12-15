import { Component } from '@angular/core';
import { TaskManagerService } from './services/task-manager.service';
import { TaskFormComponent } from './components/task-form/task-form';
import { TaskFilterComponent } from './components/task-filter/task-filter';
import { TaskItemComponent } from './components/task-item/task-item';
import { Prioridad, Tarea, TipoFiltro } from './interfaces/tarea-interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskFormComponent, TaskFilterComponent, TaskItemComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private taskManager: TaskManagerService) {}

  get tareas(): Tarea[] {
    return this.taskManager.getTareas();
  }

  get filtroActual(): TipoFiltro {
    return this.taskManager.getFiltroActual();
  }

  
  onAgregarTarea(datos: { titulo: string; prioridad: Prioridad }): void {
    this.taskManager.agregarTarea(datos.titulo, datos.prioridad);
  }

  onCambiarFiltro(filtro: TipoFiltro): void {
    this.taskManager.cambiarFiltro(filtro);
  }

  onCambiarEstado(id: number): void {
    this.taskManager.cambiarEstado(id);
  }

  onEliminarTarea(id: number): void {
    this.taskManager.eliminarTarea(id);
  }
}
