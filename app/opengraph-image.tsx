import { ImageResponse } from 'next/og';

export const alt = 'Stash Labs, Western Sydney';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#f2eee7',
          color: '#16130f',
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 2, color: '#5a544c', textTransform: 'uppercase' }}>
          Western Sydney engineers, on site
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 80, lineHeight: 1.05, letterSpacing: -2 }}>
          <div>We find the hours your</div>
          <div>business loses to admin,</div>
          <div style={{ display: 'flex' }}>
            and get them back<span style={{ color: '#b83f1d' }}>.</span>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30 }}>
          <div style={{ display: 'flex', fontWeight: 800 }}>
            stash<span style={{ fontWeight: 400, marginLeft: 8 }}>labs</span>
          </div>
          <div style={{ color: '#5a544c' }}>stashlabs.com.au</div>
        </div>
      </div>
    ),
    size
  );
}
