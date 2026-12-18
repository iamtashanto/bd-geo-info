import { ImageResponse } from 'next/og';

export const alt = 'bd-geo-info Bangladesh address data and SDKs';
export const contentType = 'image/png';
export const size = { width: 1200, height: 630 };

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', background: '#111a33', color: '#fff', display: 'flex', flexDirection: 'column', padding: '76px', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', color: '#93c5fd', fontSize: 28 }}>bd-geo-info</div>
      <div style={{ display: 'flex', maxWidth: 850, fontSize: 83, fontWeight: 700, lineHeight: 1.07 }}>
        Bangladesh address data and SDKs
      </div>
      <div style={{ display: 'flex', borderTop: '2px solid #536585', paddingTop: 28, fontSize: 28, color: '#cbd5e1' }}>
        Districts, postcodes, place search and address forms
      </div>
    </div>,
    size,
  );
}
