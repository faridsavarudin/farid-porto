import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'Farid Savarudin - Full-Stack & Mobile Engineer'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

const ground = '#0d1013'
const panel = '#15191c'
const rule = '#2d3135'
const ink = '#eceff2'
const ink2 = '#c3c8cc'
const muted = '#9da2a8'
const accent = '#f7b83d'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: ground,
          color: ink2,
          fontFamily: 'sans-serif',
          padding: '72px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: muted }}>Bandung, Indonesia</div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 96, fontWeight: 500, color: ink, letterSpacing: -3, lineHeight: 1.02 }}>
            Farid Savarudin
          </div>
          <div style={{ fontSize: 40, color: ink2, marginTop: 20 }}>
            Full-stack and mobile engineer
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'stretch', border: `1px solid ${rule}`, background: panel, borderRadius: 10 }}>
          <div style={{ display: 'flex', flexDirection: 'column', padding: '20px 28px', borderRight: `1px solid ${rule}` }}>
            <span style={{ fontSize: 20, color: muted }}>Experience</span>
            <span style={{ fontSize: 34, color: ink, marginTop: 4 }}>9 years</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', padding: '20px 28px', borderRight: `1px solid ${rule}` }}>
            <span style={{ fontSize: 20, color: muted }}>Mobile</span>
            <span style={{ fontSize: 34, color: accent, marginTop: 4 }}>Flutter</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', padding: '20px 28px', borderRight: `1px solid ${rule}` }}>
            <span style={{ fontSize: 20, color: muted }}>Backend</span>
            <span style={{ fontSize: 34, color: ink, marginTop: 4 }}>FastAPI</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', padding: '20px 28px' }}>
            <span style={{ fontSize: 20, color: muted }}>Builds with</span>
            <span style={{ fontSize: 34, color: ink, marginTop: 4 }}>AI agents</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
