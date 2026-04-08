import { Component } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-store-buttons',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './store-buttons.component.html',
  styleUrls: ['./store-buttons.component.scss'],
})
export class StoreButtonsComponent {
  readonly googlePlayUrl = 'https://play.google.com/store';
  readonly appStoreUrl = 'https://apps.apple.com';
}
