import { useState, useRef } from 'react';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

/**
 * ImageUploader
 * Props:
 *   images    – string[]  current image URLs
 *   onChange  – (urls: string[]) => void
 *   max       – max number of images (default 5)
 */
export default function ImageUploader({ images = [], onChange, max = 5 }) {
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput]   = useState('');
  const fileRef = useRef();

  const upload = async (files) => {
    if (!files.length) return;
    setUploading(true);
    const uploaded = [];
    for (const file of files) {
      if (!file.type.startsWith('image/')) { toast.error(`${file.name} is not an image`); continue; }
      if (file.size > 5 * 1024 * 1024) { toast.error(`${file.name} exceeds 5 MB`); continue; }
      const ext  = file.name.split('.').pop();
      const path = `products/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage.from('product-images').upload(path, file, { upsert: false });
      if (error) { toast.error(`Upload failed: ${file.name}`); continue; }
      const { data } = supabase.storage.from('product-images').getPublicUrl(path);
      uploaded.push(data.publicUrl);
    }
    setUploading(false);
    if (uploaded.length) {
      const next = [...images, ...uploaded].slice(0, max);
      onChange(next);
      toast.success(`${uploaded.length} image${uploaded.length > 1 ? 's' : ''} uploaded`);
    }
  };

  const addUrl = () => {
    const url = urlInput.trim();
    if (!url) return;
    if (images.includes(url)) { toast.error('Already added'); return; }
    onChange([...images, url].slice(0, max));
    setUrlInput('');
  };

  const remove = (idx) => onChange(images.filter((_, i) => i !== idx));

  const onDrop = (e) => {
    e.preventDefault();
    upload(Array.from(e.dataTransfer.files));
  };

  return (
    <div>
      {/* Previews */}
      {images.length > 0 && (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
          {images.map((url, i) => (
            <div key={i} style={{ position: 'relative', width: 90, height: 90, borderRadius: 6, overflow: 'hidden', border: '1px solid #ddd', flexShrink: 0 }}>
              <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              {i === 0 && (
                <span style={{ position: 'absolute', top: 4, left: 4, background: '#2b4a2b', color: '#fff', fontSize: 8, fontWeight: 700, padding: '2px 5px', borderRadius: 2 }}>MAIN</span>
              )}
              <button onClick={() => remove(i)}
                style={{ position: 'absolute', top: 4, right: 4, width: 20, height: 20, borderRadius: '50%', background: 'rgba(0,0,0,0.6)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}>
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {images.length < max && (
        <>
          {/* Drop zone */}
          <div
            onDrop={onDrop}
            onDragOver={e => e.preventDefault()}
            onClick={() => fileRef.current.click()}
            style={{ border: '2px dashed #ccc', borderRadius: 6, padding: '20px 16px', textAlign: 'center', cursor: 'pointer', background: uploading ? '#f9f9f9' : '#fafafa', marginBottom: 10, transition: 'border-color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#2b4a2b'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#ccc'}
          >
            {uploading ? (
              <p style={{ fontSize: 13, color: '#888' }}>Uploading…</p>
            ) : (
              <>
                <p style={{ fontSize: 22, marginBottom: 6 }}>📷</p>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Drop images here or click to browse</p>
                <p style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>PNG, JPG, WEBP · Max 5 MB each · Up to {max} images</p>
              </>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              style={{ display: 'none' }}
              onChange={e => upload(Array.from(e.target.files))}
            />
          </div>

          {/* URL input */}
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              value={urlInput}
              onChange={e => setUrlInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addUrl())}
              placeholder="Or paste an image URL…"
              style={{ flex: 1, border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 12, outline: 'none', background: '#fafafa' }}
            />
            <button type="button" onClick={addUrl}
              style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: 4, fontSize: 12, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}>
              Add URL
            </button>
          </div>
        </>
      )}

      {images.length >= max && (
        <p style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>Maximum {max} images reached. Remove one to add another.</p>
      )}

      <p style={{ fontSize: 11, color: '#aaa', marginTop: 6 }}>First image is used as the main product photo. Drag to reorder coming soon.</p>
    </div>
  );
}
