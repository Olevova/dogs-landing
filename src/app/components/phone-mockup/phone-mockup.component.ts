import { Component, Input } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';
import { PhoneData } from '../../models/phone-data.model';

@Component({
  selector: 'app-phone-mockup',
  standalone: true,
  imports: [NgClass, NgStyle],
  templateUrl: './phone-mockup.component.html',
  styleUrls: ['./phone-mockup.component.scss'],
})
export class PhoneMockupComponent {
  @Input({ required: true }) data!: PhoneData;

  get rotationClass(): string {
    return `phone--${this.data.rotation}`;
  }

  get cameraClass(): string {
    return `phone-frame--${this.data.type}`;
  }

  getPinStyle(pin: PhoneData['pins'][number]): Record<string, string> {
    return {
      ...(pin.position.top ? { top: pin.position.top } : {}),
      ...(pin.position.bottom ? { bottom: pin.position.bottom } : {}),
      ...(pin.position.left ? { left: pin.position.left } : {}),
      ...(pin.position.right ? { right: pin.position.right } : {}),
    };
  }
}
