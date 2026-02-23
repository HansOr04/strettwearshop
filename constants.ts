import { Product } from './types';

// Simulando las posiciones basadas en una foto de grupo típica de skaters
export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Camiseta "Over You" - Black',
    price: 34.99,
    description: 'Algodón 100% orgánico con estampado trasero en tipografía gótica.',
    position: { top: 35, left: 28 },
    link: '#shop/over-you-black'
  },
  {
    id: 'p2',
    name: 'Basic Oversize White',
    price: 24.99,
    description: 'Corte boxy fit esencial. El básico perfecto para tu rotación diaria.',
    position: { top: 38, left: 62 },
    link: '#shop/basic-white'
  },
  {
    id: 'p3',
    name: 'Camiseta Gráfica "Chaos"',
    price: 39.99,
    description: 'Edición limitada. Estampado serigrafiado de alta densidad.',
    position: { top: 60, left: 50 },
    link: '#shop/chaos-graphic'
  },
  {
    id: 'p4',
    name: 'Gorra Docker Navy',
    price: 19.99,
    description: 'Estilo urbano minimalista. Ajuste regulable.',
    position: { top: 15, left: 72 },
    link: '#shop/docker-cap'
  },
  {
    id: 'p5',
    name: 'Camiseta "Over You" - Edición Espalda',
    price: 34.99,
    description: 'Detalle de texto completo en espalda. Corte relajado.',
    position: { top: 40, left: 42 },
    link: '#shop/over-you-back'
  }
];

// Imagen actualizada según solicitud
export const HERO_IMAGE_URL = "Gemini_Generated_Image_w8dbs8w8dbs8w8db.png";
