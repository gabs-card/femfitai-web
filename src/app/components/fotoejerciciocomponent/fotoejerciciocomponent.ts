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
  @Input() idEjercicio: number | null | undefined = null;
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
      const imagenesLocales: Record<number, string> = {
        1: 'imagenes/ejercicios/kettlebell-swing.jpg',
        683: 'imagenes/ejercicios/elevaciones-45.jpg',
        468: 'imagenes/ejercicios/abdominales-bicicleta.jpg',
        850: 'imagenes/ejercicios/respiracion-90-90.jpg',
        324: 'imagenes/ejercicios/zancada-atras.jpg',
        704: 'imagenes/ejercicios/almeja.jpg',
        180: 'imagenes/ejercicios/abdominales.jpg',
        470: 'imagenes/ejercicios/abdominales-mancuerna.jpg',
        358: 'imagenes/ejercicios/abduccion-lateral.jpg',
        721: 'imagenes/ejercicios/almeja-banda.jpg',
        187: 'imagenes/ejercicios/sentadillas.jpg',
        802: 'imagenes/ejercicios/sentadillas.jpg',
        423: 'imagenes/ejercicios/plancha-frontal.jpg',
        428: 'imagenes/ejercicios/zancada-corporal.jpg',
        40: 'imagenes/ejercicios/abdominales-bola.jpg',
        67: 'imagenes/ejercicios/aperturas-declinadas.jpg',
        59: 'imagenes/ejercicios/zancadas-mancuernas.jpg',
        466: 'imagenes/ejercicios/plancha-pierna.jpg',
        685: 'imagenes/ejercicios/plancha-brazo.jpg',
        464: 'imagenes/ejercicios/sentadilla-pared.jpg',
        197: 'imagenes/ejercicios/sentadilla-sumo.jpg',
        7: 'imagenes/ejercicios/zancada-barra.jpg',
        370: 'imagenes/ejercicios/flexiones-rodillas.jpg',
        257: 'imagenes/ejercicios/sentadilla-cajon.jpg',
        280: 'imagenes/ejercicios/plancha-alta.jpg',
        27: 'imagenes/ejercicios/sentadilla-disco.jpg',
        784: 'imagenes/ejercicios/curl-mancuerna.jpg',
      };
      return this.idEjercicio == null ? '' : imagenesLocales[this.idEjercicio] ?? '';
    }
    return '';
  }
  get enlaceLicencia(): string { return urlImagenSegura(this.licenciaUrl); }

  ngOnChanges(): void { this.imagenFallida = false; }
}

