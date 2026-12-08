import { ImageResponse } from 'next/og';

export const alt = 'Stash Labs: business systems for Western Sydney businesses';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const INK = '#16130f';
const INK_2 = '#5a544c';
const PAPER = '#f2eee7';
const ACCENT = '#b83f1d';

const KICKER = 'Business systems · Western Sydney';
const LINES = ['We find the hours your', 'business loses to admin,', 'and get them back'];
const FOOT = 'stashlabs.com.au';

/** Satori needs TTF/OTF, so ask Google Fonts for just the glyphs we draw.
 * A failed fetch falls back to the default font rather than failing the build. */
async function googleFont(family: string, weight: number, text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return [];
    const data = await fetch(url).then((r) => r.arrayBuffer());
    return [{ name: family.replace(/\+/g, ' '), data, weight: weight as 400 | 500 | 800, style: 'normal' as const }];
  } catch {
    return [];
  }
}

function Mark({ px }: { px: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 100 100">
      <polygon points="24,32 76,52 76,70 24,50" fill={ACCENT} />
      <polygon points="88,8 24,32 24,50 88,26" fill={INK} />
      <polygon points="76,52 12,76 12,94 76,70" fill={INK} />
    </svg>
  );
}

export default async function OpengraphImage() {
  const fonts = (
    await Promise.all([
      googleFont('Epilogue', 800, 'stash'),
      googleFont('Epilogue', 400, 'labs'),
      googleFont('Space+Grotesk', 500, LINES.join('') + '.'),
      googleFont('JetBrains+Mono', 400, KICKER.toUpperCase() + FOOT),
    ])
  ).flat();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 80px',
          background: PAPER,
          color: INK,
          fontFamily: 'Space Grotesk',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <Mark px={64} />
          <div style={{ display: 'flex', alignItems: 'flex-end', fontFamily: 'Epilogue', fontSize: 50, letterSpacing: -2, lineHeight: 1 }}>
            <span style={{ fontWeight: 800 }}>stash</span>
            <span style={{ fontWeight: 400, marginLeft: 12 }}>labs</span>
            <svg width={11} height={12} viewBox="0 0 13 14" style={{ marginLeft: 4, marginBottom: 4 }}>
              <polygon points="0,0 13,5 13,14 0,9" fill={ACCENT} />
            </svg>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 24, letterSpacing: 2, color: INK_2, textTransform: 'uppercase' }}>
            {KICKER}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 78, fontWeight: 500, lineHeight: 1.04, letterSpacing: -3 }}>
            <div>{LINES[0]}</div>
            <div>{LINES[1]}</div>
            <div style={{ display: 'flex' }}>
              {LINES[2]}
              <span style={{ color: ACCENT }}>.</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `2px solid rgba(22,19,15,0.14)`, paddingTop: 22, fontFamily: 'JetBrains Mono', fontSize: 24, color: INK_2 }}>
          <span>{FOOT}</span>
          <span style={{ width: 14, height: 14, background: ACCENT }} />
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
