import { useState } from 'react';
import { useGalleryImages, useGalleryByCategory } from '../../hooks/useGallery';
import { GALLERY_CATEGORIES } from '../../lib/constants';
import Icon from '../shared/Icon';

function DraggableImage({ image, index, onDragStart, onDragOver, onDrop, onRemove, onToggleFeatured }) {
  return (
    <div
      className="media-item"
      draggable
      onDragStart={e => onDragStart(index)}
      onDragOver={e => { e.preventDefault(); onDragOver(index); }}
      onDrop={e => onDrop(index)}
    >
      <div className="media-item-grip">
        <Icon name="grip-vertical" size={16} />
      </div>
      <img src={image.url} alt={image.caption || ''} />
      <div className="media-item-info">
        <input
          className="media-caption-input"
          defaultValue={image.caption || ''}
          placeholder="Add caption..."
        />
        <span className="media-category-badge">{image.category}</span>
      </div>
      <div className="media-item-actions">
        <button className="media-btn" onClick={() => onToggleFeatured(image.id)} title="Toggle featured">
          <Icon name="star" size={14} fill={image.featured ? 'gold' : 'none'} color={image.featured ? 'gold' : '#666'} />
        </button>
        <button className="media-btn media-btn-remove" onClick={() => onRemove(image.id)} title="Remove">
          <Icon name="x" size={14} />
        </button>
      </div>
    </div>
  );
}

export default function StaffMediaManager() {
  const allImages = useGalleryImages();
  const [category, setCategory] = useState('lodge');
  const images = useGalleryByCategory(category);
  const [order, setOrder] = useState(() => images.map(i => i.id));
  const [dragIdx, setDragIdx] = useState(null);

  function handleDragStart(idx) { setDragIdx(idx); }
  function handleDragOver(idx) {
    if (dragIdx === null || dragIdx === idx) return;
    setOrder(p => {
      const next = [...p];
      const [moved] = next.splice(dragIdx, 1);
      next.splice(idx, 0, moved);
      setDragIdx(idx);
      return next;
    });
  }
  function handleDrop() { setDragIdx(null); }

  function handleRemove(id) {
    setOrder(p => p.filter(x => x !== id));
  }

  function handleToggleFeatured(id) {
    // mock
  }

  const sorted = order.map(id => images.find(i => i.id === id)).filter(Boolean);

  return (
    <div className="media-manager">
      <div className="media-header">
        <h3>Media Manager</h3>
        <button className="media-upload-btn">
          <Icon name="upload" size={14} /> Upload
        </button>
      </div>

      <div className="gallery-tabs" style={{ marginBottom: 12 }}>
        {GALLERY_CATEGORIES.map(cat => (
          <button key={cat} className={`gallery-tab ${category === cat ? 'gallery-tab-active' : ''}`}
            onClick={() => setCategory(cat)}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
            <span className="gallery-count">{images.length}</span>
          </button>
        ))}
      </div>

      <div className="media-list">
        {sorted.length === 0 ? (
          <p style={{ padding: 24, textAlign: 'center', color: '#5a6c5f' }}>No images. Tap "Upload" to add photos.</p>
        ) : (
          sorted.map((img, i) => (
            <DraggableImage
              key={img.id}
              image={img}
              index={i}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onRemove={handleRemove}
              onToggleFeatured={handleToggleFeatured}
            />
          ))
        )}
      </div>
    </div>
  );
}
