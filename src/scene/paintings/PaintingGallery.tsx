import { ARTWORKS } from '../../data/artworks';
import { FramedPainting } from './FramedPainting';

export function PaintingGallery() {
  return (
    <group name="painting-gallery">
      {ARTWORKS.filter((art) => !art.isSculptureRoom).map((artwork) => (
        <FramedPainting key={artwork.id} artwork={artwork} />
      ))}
    </group>
  );
}
