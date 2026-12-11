import Icon from './Icons.jsx';
import { grayscalePhotos } from '../data/content.js';

// Shows a photo when `src` is provided, otherwise a branded placeholder.
export default function ImageSlot({ src, alt = '', placeholder = 'Project photo', className = '', eager = false }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`image-slot-img ${grayscalePhotos ? 'grayscale' : ''} ${className}`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }
  return (
    <div className={`image-slot-placeholder ${className}`} role="img" aria-label={placeholder}>
      <Icon name="image" size={32} />
      <span>{placeholder}</span>
    </div>
  );
}
