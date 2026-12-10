import landingImage from '../assets/gallery/landing.png';
import monolithImage from '../assets/gallery/monolith.png';
import generatorImage from '../assets/gallery/plasma-generator.png';

const artworks = [
  {
    id: 'landing',
    title: 'Посадочная площадка',
    category: 'Окружение',
    description: 'Металлическая платформа с разметкой, эмблемами и следами износа.',
    image: landingImage,
    alt: 'Круглая посадочная площадка с металлическими панелями и жёлтой разметкой',
  },
  {
    id: 'monolith',
    title: 'Монолит',
    category: 'Окружение',
    description: 'Каменный монолит с резными символами и зелёными энергетическими элементами.',
    image: monolithImage,
    alt: 'Тёмный каменный монолит с зелёными символами и светящимся ядром',
  },
  {
    id: 'plasma-generator',
    title: 'Плазменный генератор',
    category: 'Техника',
    description: 'Фантастический генератор с трубами, металлическим корпусом и голубыми секциями.',
    image: generatorImage,
    alt: 'Плазменный генератор с голубыми секциями, трубами и потёртым металлическим корпусом',
  },
];

export default artworks;
