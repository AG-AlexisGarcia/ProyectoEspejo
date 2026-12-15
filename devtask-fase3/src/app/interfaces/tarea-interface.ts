export type Prioridad = 'Alta' | 'Media' | 'Baja';
export type TipoFiltro = 'todas' | 'pendientes' | 'completadas';
export interface Tarea {
    id: number;
    titulo: string;
    prioridad: Prioridad;
    completada: boolean;
    
}