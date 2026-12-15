import bgChenchen from '../assets/art/fondo-chenchen.jpg';
import bgLoklflow from '../assets/art/fondo-loklflow.jpg';
import rock from '../assets/art/musgo-roca.jpg';

/* La ilustración de cada proyecto: el cuarto de cuentas para chenchén, la
   cocina para loklflow. Va en su tarjeta de la portada y de fondo en la
   cabecera de su página. Un proyecto nuevo cae en la roca con musgo
   hasta que tenga la suya. */
const BANNERS: Record<string, ImageMetadata> = {
  chenchen: bgChenchen,
  loklflow: bgLoklflow,
};

export function bannerFor(key: string): ImageMetadata {
  return BANNERS[key] ?? rock;
}
