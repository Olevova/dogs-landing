import { Component, OnInit, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { HeroComponent } from '../../components/hero/hero.component';
import { FeaturesComponent } from '../../components/features/features.component';
import { OriginComponent } from '../../components/origin/origin.component';
import { FooterComponent } from '../../components/footer/footer.component';

const SITE_URL = 'https://dogsnavigator.com';
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'DogsNavigator',
  description: 'Walk-and-meet app for dog owners. Find nearby pups, plan walks together, and build your local pack.',
  operatingSystem: 'iOS, Android',
  applicationCategory: 'LifestyleApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  url: SITE_URL,
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, FeaturesComponent, OriginComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  private meta = inject(Meta);
  private title = inject(Title);
  private document = inject(DOCUMENT);

  ngOnInit(): void {
    this.title.setTitle('DogsNavigator — Walk & Meet App for Dog Owners');

    const tags: { [key: string]: string }[] = [
      { name: 'description', content: 'DogsNavigator is the walk-and-meet app for dog owners. Find nearby pups, plan walks together, and build your local pack.' },
      { name: 'keywords', content: 'dog walking app, meet dog owners, dog navigator, dog walk, dog park, dog friends' },
      { property: 'og:title', content: 'DogsNavigator — Walk & Meet App for Dog Owners' },
      { property: 'og:description', content: 'Find nearby pups, plan walks together, and build your local pack.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: SITE_URL },
      { property: 'og:image', content: OG_IMAGE },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'DogsNavigator — Walk & Meet App for Dog Owners' },
      { name: 'twitter:description', content: 'Find nearby pups, plan walks together, and build your local pack.' },
      { name: 'twitter:image', content: OG_IMAGE },
    ];

    tags.forEach(tag => this.meta.updateTag(tag as Parameters<Meta['updateTag']>[0]));

    this.addCanonical();
    this.addJsonLd();
  }

  private addCanonical(): void {
    const existing = this.document.querySelector('link[rel="canonical"]');
    if (existing) return;

    const link = this.document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', SITE_URL);
    this.document.head.appendChild(link);
  }

  private addJsonLd(): void {
    const existing = this.document.querySelector('script[type="application/ld+json"]');
    if (existing) return;

    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(JSON_LD);
    this.document.head.appendChild(script);
  }
}
