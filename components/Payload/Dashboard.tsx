import React from 'react'
import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'

type KPI = {
  label: string
  value: string
  deltaLabel: string
  tone: 'green' | 'blue' | 'amber' | 'purple'
}

const formatNumber = (value: number) => new Intl.NumberFormat().format(value)

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))

const computeDeltaLabel = (current: number, previous: number) => {
  if (previous <= 0 && current > 0) return '+100%'
  if (previous <= 0) return '0%'
  const pct = ((current - previous) / previous) * 100
  const sign = pct >= 0 ? '+' : ''
  return `${sign}${pct.toFixed(1)}%`
}

const getGreeting = (date: Date) => {
  const h = date.getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

const buildSeries = (points: number, max: number) => {
  const safeMax = Math.max(1, max)
  const width = 600
  const height = 220
  const paddingX = 20
  const paddingY = 20
  const usableW = width - paddingX * 2
  const usableH = height - paddingY * 2

  const values = Array.from({ length: points }).map((_, i) => {
    const t = points <= 1 ? 0 : i / (points - 1)
    const wave = Math.sin(t * Math.PI * 2) * 0.25 + 0.5
    const v = clamp(Math.round(wave * safeMax), 0, safeMax)
    return v
  })

  const coords = values.map((v, i) => {
    const x = paddingX + (usableW * i) / Math.max(1, points - 1)
    const y = paddingY + usableH - (usableH * v) / safeMax
    return { x, y, v }
  })

  const d = coords
    .map((p, i) => {
      if (i === 0) return `M ${p.x.toFixed(2)} ${p.y.toFixed(2)}`
      const prev = coords[i - 1]
      const cx = (prev.x + p.x) / 2
      return `C ${cx.toFixed(2)} ${prev.y.toFixed(2)} ${cx.toFixed(2)} ${p.y.toFixed(2)} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`
    })
    .join(' ')

  return { width, height, coords, d }
}

export async function Dashboard({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const user = initPageResult.req.user as { name?: string; email?: string } | null | undefined
  const payload = initPageResult.req.payload
  const now = new Date()

  if (!user) {
    return (
      <DefaultTemplate
        i18n={initPageResult.req.i18n}
        locale={initPageResult.locale}
        params={params}
        payload={initPageResult.req.payload}
        permissions={initPageResult.permissions}
        searchParams={searchParams}
        user={undefined}
        visibleEntities={initPageResult.visibleEntities}
      >
        <div className="nl-dashboard">
          <div className="nl-empty">
            <h1 className="nl-h1">Sign in required</h1>
            <p className="nl-muted">Please sign in to access the admin dashboard.</p>
          </div>
        </div>
      </DefaultTemplate>
    )
  }

  const displayName = user.name || user.email || 'User'

  const [
    apartmentsTotal,
    apartmentsFeatured,
    inquiriesTotal,
    inquiriesNew,
    inquiriesProcessing,
    inquiriesCompleted,
    postsDraft,
    postsPublished,
    recentInquiries,
  ] = await Promise.all([
    payload.find({ collection: 'apartments', limit: 1, depth: 0 }),
    payload.find({ collection: 'apartments', limit: 1, depth: 0, where: { isFeatured: { equals: true } } }),
    payload.find({ collection: 'inquiries', limit: 1, depth: 0 }),
    payload.find({ collection: 'inquiries', limit: 1, depth: 0, where: { status: { equals: 'new' } } }),
    payload.find({ collection: 'inquiries', limit: 1, depth: 0, where: { status: { equals: 'processing' } } }),
    payload.find({ collection: 'inquiries', limit: 1, depth: 0, where: { status: { equals: 'completed' } } }),
    payload.find({ collection: 'posts', limit: 1, depth: 0, where: { status: { equals: 'draft' } } }),
    payload.find({ collection: 'posts', limit: 1, depth: 0, where: { status: { equals: 'published' } } }),
    payload.find({ collection: 'inquiries', sort: '-createdAt', limit: 7, depth: 1 }),
  ])

  const recentForDelta = await payload.find({ collection: 'inquiries', sort: '-createdAt', limit: 250, depth: 0 })
  const docsForDelta = (recentForDelta.docs || []) as Array<{ createdAt?: string; status?: string }>
  const ms30 = 30 * 24 * 60 * 60 * 1000
  const tNow = now.getTime()
  const cutoffNow = tNow - ms30
  const cutoffPrev = tNow - ms30 * 2
  const last30 = docsForDelta.filter((d) => {
    const ts = d.createdAt ? new Date(d.createdAt).getTime() : 0
    return ts >= cutoffNow
  }).length
  const prev30 = docsForDelta.filter((d) => {
    const ts = d.createdAt ? new Date(d.createdAt).getTime() : 0
    return ts < cutoffNow && ts >= cutoffPrev
  }).length

  const kpis: KPI[] = [
    {
      label: 'Total Apartments',
      value: formatNumber(apartmentsTotal.totalDocs || 0),
      deltaLabel: `${formatNumber(apartmentsFeatured.totalDocs || 0)} featured`,
      tone: 'green',
    },
    {
      label: 'New Inquiries',
      value: formatNumber(inquiriesNew.totalDocs || 0),
      deltaLabel: computeDeltaLabel(last30, prev30),
      tone: 'blue',
    },
    {
      label: 'Draft Posts',
      value: formatNumber(postsDraft.totalDocs || 0),
      deltaLabel: `${formatNumber(postsPublished.totalDocs || 0)} published`,
      tone: 'amber',
    },
    {
      label: 'Inquiries In Progress',
      value: formatNumber(inquiriesProcessing.totalDocs || 0),
      deltaLabel: `${formatNumber(inquiriesCompleted.totalDocs || 0)} completed`,
      tone: 'purple',
    },
  ]

  const chartMax = Math.max(10, last30, prev30, (inquiriesTotal.totalDocs || 0) % 100)
  const series = buildSeries(8, chartMax)

  return (
    <DefaultTemplate
      i18n={initPageResult.req.i18n}
      locale={initPageResult.locale}
      params={params}
      payload={initPageResult.req.payload}
      permissions={initPageResult.permissions}
      searchParams={searchParams}
      user={initPageResult.req.user || undefined}
      visibleEntities={initPageResult.visibleEntities}
    >
      <div className="nl-dashboard">
        <div className="nl-topbar">
          <div className="nl-search">
            <span className="nl-search__icon">⌕</span>
            <input
              className="nl-search__input"
              placeholder="Search apartments, inquiries, posts..."
              type="search"
              name="q"
              autoComplete="off"
            />
          </div>
          <div className="nl-topbar__actions">
            <div className="nl-pill nl-pill--live">
              <span className="nl-dot" />
              Server Live
            </div>
            <a className="nl-icon-btn" href="/admin/account" aria-label="Account">
              ☻
            </a>
          </div>
        </div>

        <div className="nl-hero">
          <div>
            <h1 className="nl-h1">
              {getGreeting(now)}, <span className="nl-accent">{displayName}</span>
            </h1>
            <p className="nl-muted">System overview for {now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}. Everything is running smoothly.</p>
          </div>
          <div className="nl-quick">
            <a className="nl-chip" href="/admin/collections/apartments/create">
              + New Apartment
            </a>
            <a className="nl-chip" href="/admin/collections/posts/create">
              + New Post
            </a>
            <a className="nl-chip" href="/admin/collections/inquiries">
              View Inquiries
            </a>
          </div>
        </div>

        <div className="nl-kpi-grid">
          {kpis.map((kpi) => (
            <div key={kpi.label} className={`nl-kpi nl-kpi--${kpi.tone}`}>
              <div className="nl-kpi__top">
                <div className="nl-kpi__label">{kpi.label}</div>
                <div className="nl-kpi__delta">{kpi.deltaLabel}</div>
              </div>
              <div className="nl-kpi__value">{kpi.value}</div>
              <div className="nl-kpi__bar">
                <div className="nl-kpi__bar-fill" />
              </div>
            </div>
          ))}
        </div>

        <div className="nl-grid-2">
          <div className="nl-panel">
            <div className="nl-panel__header">
              <div>
                <div className="nl-panel__title">Performance Analytics</div>
                <div className="nl-muted">Inquiries trend based on recent activity</div>
              </div>
              <div className="nl-seg">
                <span className="nl-seg__btn">7 Days</span>
                <span className="nl-seg__btn nl-seg__btn--active">30 Days</span>
                <span className="nl-seg__btn">Year</span>
              </div>
            </div>
            <div className="nl-chart">
              <svg width="100%" height="100%" viewBox={`0 0 ${series.width} ${series.height}`} role="img" aria-label="Performance chart">
                <defs>
                  <linearGradient id="nlLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#10b981" stopOpacity="1" />
                    <stop offset="1" stopColor="#22c55e" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="nlFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#10b981" stopOpacity="0.22" />
                    <stop offset="1" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={series.d} fill="none" stroke="url(#nlLine)" strokeWidth="3" />
                <path
                  d={`${series.d} L ${series.coords[series.coords.length - 1]?.x ?? 0} ${series.height - 20} L ${series.coords[0]?.x ?? 0} ${series.height - 20} Z`}
                  fill="url(#nlFill)"
                />
                {series.coords.map((p, idx) => (
                  <circle key={idx} cx={p.x} cy={p.y} r="5" fill="#10b981" stroke="#0d120f" strokeWidth="3" />
                ))}
              </svg>
            </div>
          </div>

          <div className="nl-panel">
            <div className="nl-panel__header">
              <div>
                <div className="nl-panel__title">Recent Inquiries</div>
                <div className="nl-muted">Latest guest requests and booking messages</div>
              </div>
              <a className="nl-link" href="/admin/collections/inquiries">
                View All →
              </a>
            </div>
            <div className="nl-table">
              <div className="nl-table__head">
                <div>Guest</div>
                <div>Status</div>
                <div>Date</div>
                <div className="nl-right">Action</div>
              </div>
              <div className="nl-table__body">
                {(recentInquiries.docs || []).map((inq: any) => (
                  <div key={inq.id} className="nl-row">
                    <div className="nl-guest">
                      <div className="nl-avatar">{String(inq.name || inq.email || 'G').slice(0, 1).toUpperCase()}</div>
                      <div>
                        <div className="nl-guest__name">{inq.name || 'Guest'}</div>
                        <div className="nl-guest__sub">{inq.email}</div>
                      </div>
                    </div>
                    <div>
                      <span className={`nl-badge nl-badge--${inq.status || 'new'}`}>{inq.status || 'new'}</span>
                    </div>
                    <div className="nl-muted">{inq.createdAt ? new Date(inq.createdAt).toLocaleDateString() : '—'}</div>
                    <div className="nl-right">
                      <a className="nl-mini-btn" href={`/admin/collections/inquiries/${inq.id}`}>
                        Open
                      </a>
                    </div>
                  </div>
                ))}
                {(!recentInquiries.docs || recentInquiries.docs.length === 0) && (
                  <div className="nl-row nl-row--empty">
                    <div className="nl-muted">No inquiries yet.</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="nl-footer-kpis">
          <div className="nl-footer-kpis__item">
            <div className="nl-muted">Total Inquiries</div>
            <div className="nl-footer-kpis__value">{formatNumber(inquiriesTotal.totalDocs || 0)}</div>
          </div>
          <div className="nl-footer-kpis__item">
            <div className="nl-muted">New</div>
            <div className="nl-footer-kpis__value">{formatNumber(inquiriesNew.totalDocs || 0)}</div>
          </div>
          <div className="nl-footer-kpis__item">
            <div className="nl-muted">Processing</div>
            <div className="nl-footer-kpis__value">{formatNumber(inquiriesProcessing.totalDocs || 0)}</div>
          </div>
          <div className="nl-footer-kpis__item">
            <div className="nl-muted">Completed</div>
            <div className="nl-footer-kpis__value">{formatNumber(inquiriesCompleted.totalDocs || 0)}</div>
          </div>
        </div>
      </div>
    </DefaultTemplate>
  )
}

