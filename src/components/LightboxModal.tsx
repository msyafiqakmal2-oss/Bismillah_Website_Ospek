import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  imageSrc: string | null;
  title: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  imageSrc,
  title,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (imageSrc) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [imageSrc, onClose]);

  if (!imageSrc) return null;

  return (
    <div className="lightbox open" role="dialog" aria-modal="true" aria-label={title}>
      <div className="lightbox-backdrop" onClick={onClose} />
      <div className="lightbox-dialog">
        <button
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Tutup tampilan penuh"
        >
          <X size={20} />
        </button>
        <img src={imageSrc} alt={title} />
        <p>{title}</p>
      </div>
    </div>
  );
};
