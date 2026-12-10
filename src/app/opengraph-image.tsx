import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'Farid Savarudin - Full-Stack & Mobile Engineer'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

const ground = '#070a13'
const panel = '#0f121d'
const rule = '#292d3b'
const ink = '#f0f2f6'
const ink2 = '#cbced4'
const muted = '#9ca1ae'
const accent = '#2ad7d7'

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
        <div style={{ display: 'flex', fontSize: 28, color: muted }}>Android · Kotlin Multiplatform · Flutter</div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 96, fontWeight: 500, color: ink, letterSpacing: -3, lineHeight: 1.02 }}>
            Farid Savarudin
          </div>
          <div style={{ fontSize: 40, color: ink2, marginTop: 20 }}>
            Mobile and full-stack engineer
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'stretch', border: `1px solid ${rule}`, background: panel, borderRadius: 10 }}>
          <div style={{ display: 'flex', flexDirection: 'column', padding: '20px 28px', borderRight: `1px solid ${rule}` }}>
            <span style={{ fontSize: 20, color: muted }}>Web</span>
            <span style={{ fontSize: 34, color: ink, marginTop: 4 }}>Next.js</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', padding: '20px 28px', borderRight: `1px solid ${rule}` }}>
            <span style={{ fontSize: 20, color: muted }}>Works across</span>
            <span style={{ fontSize: 34, color: accent, marginTop: 4 }}>Mobile</span>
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
