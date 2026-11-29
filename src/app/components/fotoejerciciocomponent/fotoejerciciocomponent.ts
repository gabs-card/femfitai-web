import { Component, ElementRef, Input, OnChanges, ViewChild } from '@angular/core';
import { urlImagenSegura } from '../../utils/imagenes';

@Component({
  selector: 'app-fotoejerciciocomponent',
  imports: [],
  templateUrl: './fotoejerciciocomponent.html',
  styleUrl: './fotoejerciciocomponent.css',
})
export class Fotoejerciciocomponent implements OnChanges {
  @Input() imagenUrl: string | null | undefined = null;
  @Input() nombre = '';
  @Input() autor: string | null | undefined = null;
  @Input() licencia: string | null | undefined = null;
  @Input() licenciaUrl: string | null | undefined = null;
  imagenFallida = false;
  @ViewChild('dialogoImagen') detalle?: ElementRef<HTMLDialogElement>;

  abrir(): void {
    if (this.fuente && !this.imagenFallida) this.detalle?.nativeElement.showModal();
  }
  cerrar(): void { this.detalle?.nativeElement.close(); }

  get fuente(): string {
    const imagen = urlImagenSegura(this.imagenUrl);
    if (imagen) return imagen;
    if (!this.imagenUrl?.trim()) {
      const imagenesLocales: Record<string, string> = {
        '2 handed kettlebell swing': 'imagenes/ejercicios/kettlebell-swing.jpg',
        '45° lateral raises': 'imagenes/ejercicios/elevaciones-45.jpg',
        'abdominales en bicicleta': 'imagenes/ejercicios/abdominales-bicicleta.jpg',
        '90/90 breathing': 'imagenes/ejercicios/respiracion-90-90.jpg',
        'alternate back lunges': 'imagenes/ejercicios/zancada-atras.jpg',
        'almeja (clamshell)': 'imagenes/ejercicios/almeja.jpg',
        'abdominales': 'imagenes/ejercicios/abdominales.jpg',
        'abdominales con mancuerna': 'imagenes/ejercicios/abdominales-mancuerna.jpg',
        'abducción de cadera en decúbito lateral': 'imagenes/ejercicios/abduccion-lateral.jpg',
        'almeja con banda': 'imagenes/ejercicios/almeja-banda.jpg',
        'sentadillas': 'imagenes/ejercicios/sentadillas.jpg',
        'sentadilla lenta': 'imagenes/ejercicios/sentadillas.jpg',
        'plancha frontal': 'imagenes/ejercicios/plancha-frontal.jpg',
        'zancada con el peso corporal': 'imagenes/ejercicios/zancada-corporal.jpg',
        'abdominales en bola de estabilidad': 'imagenes/ejercicios/abdominales-bola.jpg',
        'aperturas con mancuernas declinadas': 'imagenes/ejercicios/aperturas-declinadas.jpg',
        'zancadas con mancuernas': 'imagenes/ejercicios/zancadas-mancuernas.jpg',
      };
      return imagenesLocales[this.nombre.trim().toLowerCase()] ?? '';
    }
    return '';
  }
  get enlaceLicencia(): string { return urlImagenSegura(this.licenciaUrl); }

  ngOnChanges(): void { this.imagenFallida = false; }
}

