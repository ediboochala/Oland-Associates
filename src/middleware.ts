import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// ── Site kill-switch ──────────────────────────────────────────────────
// Flip to `false` (and redeploy) to bring the site back online.
const SITE_DISABLED = true

export function middleware(_request: NextRequest) {
  if (!SITE_DISABLED) return NextResponse.next()

  return new NextResponse(MAINTENANCE_HTML, {
    status: 503,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      // Tells search engines/crawlers this is temporary, not a removal.
      'Retry-After': '3600',
    },
  })
}

// Runs for every route except static assets, so images/fonts/_next chunks
// (which aren't served anyway once the HTML is swapped) don't error out.
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico|gif|avif)).*)',
  ],
}

const MAINTENANCE_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Oland Associates Enterprises — Maintenance in Progress</title>
  <meta name="robots" content="noindex" />
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap');
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      height: 100%;
      background: #080610;
      color: #F4F2FC;
      font-family: 'Montserrat', sans-serif;
    }
    body {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      text-align: center;
    }
    .wrap { max-width: 480px; }
    .mark {
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #F97316;
      font-size: 13px;
      margin-bottom: 20px;
    }
    h1 {
      font-size: clamp(24px, 4vw, 32px);
      font-weight: 700;
      margin: 0 0 12px;
    }
    p {
      color: #C4BEDF;
      line-height: 1.6;
      margin: 0;
      font-size: 15px;
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="mark">Oland Associates Enterprises</div>
    <h1>Please be patient, maintenance in progress.</h1>
    <p>We're making some improvements to our website. Thank you for your patience — please check back shortly.</p>
  </div>
</body>
</html>`
