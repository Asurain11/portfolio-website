import { NextResponse } from 'next/server'

// Simple analytics store (in production, use a database)
const analyticsStore = {
  pageViews: new Map<string, number>(),
  uniqueVisitors: new Set<string>(),
  contactFormViews: 0,
  contactFormSubmissions: 0,
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { event, page, visitorId } = body

    switch (event) {
      case 'pageview':
        const currentViews = analyticsStore.pageViews.get(page) || 0
        analyticsStore.pageViews.set(page, currentViews + 1)
        if (visitorId) {
          analyticsStore.uniqueVisitors.add(visitorId)
        }
        break

      case 'contact_form_view':
        analyticsStore.contactFormViews++
        break

      case 'contact_form_submit':
        analyticsStore.contactFormSubmissions++
        break
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to log analytics' },
      { status: 500 }
    )
  }
}

export async function GET() {
  const stats = {
    totalPageViews: Array.from(analyticsStore.pageViews.values()).reduce((a, b) => a + b, 0),
    uniqueVisitors: analyticsStore.uniqueVisitors.size,
    contactFormViews: analyticsStore.contactFormViews,
    contactFormSubmissions: analyticsStore.contactFormSubmissions,
    conversionRate:
      analyticsStore.contactFormViews > 0
        ? ((analyticsStore.contactFormSubmissions / analyticsStore.contactFormViews) * 100).toFixed(2) + '%'
        : '0%',
    pageBreakdown: Object.fromEntries(analyticsStore.pageViews),
  }

  return NextResponse.json(stats, { status: 200 })
}
