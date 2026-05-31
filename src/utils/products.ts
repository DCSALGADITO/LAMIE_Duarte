import imgBlonde from '../assets/images/BOUTEILLES/BLONDE/_LAMIE_BLONDE.png';
import imgBlanche from '../assets/images/BOUTEILLES/BLANCHE/_LAMIE_BLANCHE.png';
import imgIpa from '../assets/images/BOUTEILLES/IPA/_LAMIE_IPA.png';

export interface Product {
  id: string;
  name: string;
  price: number;
  img: string;
}

export const PR: Record<string, Product> = {
  blonde: { id: 'blonde', name: 'Blonde 4.5% alc./vol. — Pack ×12', price: 35.00, img: imgBlonde },
  blanche: { id: 'blanche', name: 'Blanche 4.5% alc./vol. — Pack ×12', price: 37.00, img: imgBlanche },
  ipa:     { id: 'ipa',     name: 'IPA 6% alc./vol. — Pack ×12',       price: 41.00, img: imgIpa    },
};
