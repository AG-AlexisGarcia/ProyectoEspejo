import { Injectable } from '@angular/core';
import { Prioridad, Tarea, TipoFiltro } from '../interfaces/tarea-interface';

@Injectable({
  providedIn: 'root'
})

export class TaskManagerService {
 
    private readonly STORAGE_KEY = 'devtask_tareas';
    private tareas: Tarea[] = [];
    private filtroActual: TipoFiltro = 'todas';

    constructor() {
    this.tareas = this.cargarTareas();
  }
 
    private cargarTareas(): Tarea[] {
    const datosGuardados = localStorage.getItem(this.STORAGE_KEY);
    return datosGuardados ? (JSON.parse(datosGuardados) as Tarea[]) : [];
  }

    private guardarTareas(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tareas));
  }

  public getTareas(): Tarea[] {
    return this.tareas.filter((tarea) => {
      if (this.filtroActual === 'pendientes') return !tarea.completada;
      if (this.filtroActual === 'completadas') return tarea.completada;
      return true;
    });
  }

  public getFiltroActual(): TipoFiltro {
    return this.filtroActual;
  }

  public agregarTarea(titulo: string, prioridad: Prioridad): void {
    const tituloLimpio = titulo.trim();
    if (!tituloLimpio) return;

    const nuevaTarea: Tarea = {
      id: Date.now(),
      titulo: tituloLimpio,
      prioridad,
      completada: false
    };

    this.tareas.push(nuevaTarea);
    this.guardarTareas();
  }

  public cambiarEstado(id: number): void {
    this.tareas = this.tareas.map((tarea) =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    );
    this.guardarTareas();
  }

  public eliminarTarea(id: number): void {
    this.tareas = this.tareas.filter((tarea) => tarea.id !== id);
    this.guardarTareas();
  }

  public cambiarFiltro(filtro: TipoFiltro): void {
    this.filtroActual = filtro;
  }
}