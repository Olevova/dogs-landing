import { Component } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { FeatureCard } from '../../models/phone-data.model';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.scss'],
})
export class FeaturesComponent {
  readonly features: FeatureCard[] = [
    {
      icon: 'map-pin',
      title: 'Live dog map',
      description:
        'See which dogs are out walking near you right now. Paw pin clusters show you where the pack is gathering.',
    },
    {
      icon: 'paw',
      title: 'Go for a walk',
      description:
        'One tap and you appear on the map. Nearby dog owners can see you\'re out and join the walk in real time.',
    },
    {
      icon: 'handshake',
      title: 'Meet & befriend',
      description:
        'Add dogs you\'ve met as friends. Build a pack of regulars and schedule walks together week after week.',
    },
  ];
}
