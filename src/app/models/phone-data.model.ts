export interface MapPin {
  position: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
  color: string;
  count: number;
}

export interface StripDog {
  emoji: string;
  name: string;
  status: 'walking' | 'friend' | 'offline';
  bg: string;
}

export interface NavItem {
  emoji: string;
  label: string;
}

export interface PhoneData {
  type: 'android' | 'iphone';
  rotation: 'left' | 'right';
  dogEmoji: string;
  dogName: string;
  dogs: StripDog[];
  pins: MapPin[];
  activeNavIndex: number;
  navItems: NavItem[];
}

export interface FeatureCard {
  icon: string;
  title: string;
  description: string;
}
