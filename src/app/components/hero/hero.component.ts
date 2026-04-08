import { Component } from '@angular/core';
import { LogoComponent } from '../logo/logo.component';
import { StoreButtonsComponent } from '../store-buttons/store-buttons.component';
import { PhoneMockupComponent } from '../phone-mockup/phone-mockup.component';
import { PhoneData } from '../../models/phone-data.model';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [LogoComponent, StoreButtonsComponent, PhoneMockupComponent],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
})
export class HeroComponent {
  readonly androidPhone: PhoneData = {
    type: 'android',
    rotation: 'left',
    dogEmoji: '🐕',
    dogName: 'Buddy',
    dogs: [
      { emoji: '🐩', name: 'Tiki', status: 'walking', bg: '#eaf9f1' },
      { emoji: '🦮', name: 'Vaid', status: 'friend',  bg: '#fffbe6' },
      { emoji: '🐶', name: 'Merry', status: 'offline', bg: '#f5f5f5' },
      { emoji: '🐾', name: 'Leslie', status: 'offline', bg: '#f5f5f5' },
    ],
    pins: [
      { position: { top: '18%', left: '46%' },  color: '#3CB879', count: 97 },
      { position: { top: '33%', right: '16%' }, color: '#e5b52e', count: 114 },
      { position: { bottom: '32%', left: '18%' }, color: '#9B59B6', count: 753 },
      { position: { top: '52%', left: '38%' },  color: '#E74C3C', count: 1234 },
    ],
    activeNavIndex: 0,
    navItems: [
      { emoji: '🏠', label: 'Home' },
      { emoji: '📍', label: 'Map' },
      { emoji: '🐾', label: 'Search' },
      { emoji: '🐶', label: 'Profile' },
    ],
  };

  readonly iphonePhone: PhoneData = {
    type: 'iphone',
    rotation: 'right',
    dogEmoji: '🐕‍🦺',
    dogName: 'Alf',
    dogs: [
      { emoji: '🐕', name: 'Luna',  status: 'walking', bg: '#eaf9f1' },
      { emoji: '🐩', name: 'Max',   status: 'friend',  bg: '#fffbe6' },
      { emoji: '🦮', name: 'Bear',  status: 'offline', bg: '#f5f5f5' },
      { emoji: '🐶', name: 'Daisy', status: 'offline', bg: '#f5f5f5' },
    ],
    pins: [
      { position: { top: '17%', right: '20%' },  color: '#3CB879', count: 431 },
      { position: { top: '38%', left: '16%' },   color: '#e5b52e', count: 865 },
      { position: { bottom: '26%', right: '14%' }, color: '#9B59B6', count: 11 },
      { position: { top: '56%', left: '40%' },   color: '#E74C3C', count: 164 },
    ],
    activeNavIndex: 1,
    navItems: [
      { emoji: '🏠', label: 'Home' },
      { emoji: '📍', label: 'Map' },
      { emoji: '🐾', label: 'Search' },
      { emoji: '🐕‍🦺', label: 'Profile' },
    ],
  };
}
