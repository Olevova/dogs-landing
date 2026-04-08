import { Component, Input } from '@angular/core';

const ICON_MAP: Record<string, string> = {
  'google-play': 'brand-google-play.svg',
  'app-store': 'brand-apple.svg',
  'map-pin': 'placeholder-map-pointer-svgrepo-com.svg',
  'paw': 'paw-prints-svgrepo-com.svg',
  'handshake': 'heart-handshake.svg',
};

@Component({
  selector: 'app-icon',
  standalone: true,
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
})
export class IconComponent {
  @Input({ required: true }) name!: string;
  @Input() label = '';

  get src(): string {
    const file = ICON_MAP[this.name];
    return file ? `/icons/${file}` : `/icons/${this.name}.svg`;
  }
}
