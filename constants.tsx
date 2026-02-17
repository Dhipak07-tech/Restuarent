
import React from 'react';
import { MenuItem, Chef, Testimonial } from './types';
import matchaImage from './Images/image_2.png';
import trufflePastaImage from './Images/image_4.png';
import risottoImage from './Images/image_5.png';
import jamesCarlowImage from './Images/image_6.png';
import takeshiItoImage from './Images/image_7.png';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Pasta',
    price: 65,
    rating: 5.0,
    image: trufflePastaImage,
    category: 'Main'
  },
  {
    id: '2',
    name: 'Sea Urchin Risotto',
    price: 90,
    rating: 4.9,
    image: risottoImage,
    category: 'Main'
  },
  {
    id: '3',
    name: 'Matcha Lava Cake',
    price: 35,
    rating: 5.0,
    image: matchaImage,
    category: 'Dessert'
  },
  {
    id: '4',
    name: 'Waygu Steak',
    price: 120,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=600',
    category: 'Main'
  }
];

export const CHEFS: Chef[] = [
  {
    id: '1',
    name: 'James Carlow',
    role: 'Executive Chef',
    image: jamesCarlowImage
  },
  {
    id: '2',
    name: 'Elena Morin',
    role: 'Pastry Chef',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '3',
    name: 'Takeshi Ito',
    role: 'Sous Chef',
    image: takeshiItoImage
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sophia M',
    role: 'Food Critic',
    content: '"A truly unforgettable experience. From the ambiance to the plating, everything was flawless. The tasting menu was a journey in itself."',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '2',
    name: 'Daniel L',
    role: 'Culinary Enthusiast',
    content: '"Every bite was a masterpiece. You can taste the passion and precision in every dish. Absolutely worth it."',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '3',
    name: 'Ava R',
    role: 'Lifestyle Blogger',
    content: '"Exceptional service, world-class flavors, and a setting that makes you feel like royalty. My new favorite dining destination."',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200'
  }
];
