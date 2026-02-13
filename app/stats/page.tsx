"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { RefreshCw } from "lucide-react"

interface Stats {
  totalPageViews: number
  uniqueVisitors: number
  contactFormViews: number
  contactFormSubmissions: number
  conversionRate: string
  pageBreakdown: Record<string, number>
}

interface ContactStats {
  totalSubmissions: number
  successfulSubmissions: number
  failedSubmissions: number
  recentSubmissions: Array<{
    timestamp: string
    name: string
    success: boolean
  }>
}

interface HealthStatus {
  status: string
  timestamp: string
  uptime: number
  environment: string
  services: {
    email: string
  }
}

export default function StatsPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [contactStats, setContactStats] = useState<ContactStats | null>(null)
  const [health, setHealth] = useState<HealthStatus | null>(null)
  const [subscriberCount, setSubscriberCount] = useState<number>(0)
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    setLoading(true)
    try {
      const [analyticsRes, contactRes, healthRes, newsletterRes] = await Promise.all([
        fetch("/api/analytics"),
        fetch("/api/contact"),
        fetch("/api/health"),
        fetch("/api/newsletter"),
      ])

      const [analyticsData, contactData, healthData, newsletterData] = await Promise.all([
        analyticsRes.json(),
        contactRes.json(),
        healthRes.json(),
        newsletterRes.json(),
      ])

      setStats(analyticsData)
      setContactStats(contactData)
      setHealth(healthData)
      setSubscriberCount(newsletterData.subscriberCount)
    } catch (error) {
      console.error("Failed to fetch stats:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">
                Backend <span className="bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] bg-clip-text text-transparent">Dashboard</span>
              </h1>
              <p className="text-muted-foreground">Real-time analytics and system status</p>
            </div>
            <button
              onClick={fetchData}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] text-white rounded-lg hover:scale-105 transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>

          {/* Health Status */}
          {health && (
            <div className="mb-6 p-6 rounded-xl bg-card border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">System Health</h2>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${health.status === "healthy" ? "bg-green-400 animate-pulse" : "bg-red-400"}`} />
                      <span className="text-sm text-muted-foreground capitalize">{health.status}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Uptime: {Math.floor(health.uptime / 60)}m {Math.floor(health.uptime % 60)}s
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Email: {health.services.email}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {new Date(health.timestamp).toLocaleString()}
                </div>
              </div>
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Page Views"
              value={stats?.totalPageViews || 0}
              icon="👁️"
              color="from-blue-500 to-cyan-500"
            />
            <StatCard
              title="Unique Visitors"
              value={stats?.uniqueVisitors || 0}
              icon="👥"
              color="from-purple-500 to-pink-500"
            />
            <StatCard
              title="Form Submissions"
              value={contactStats?.successfulSubmissions || 0}
              icon="📧"
              color="from-green-500 to-emerald-500"
            />
            <StatCard
              title="Newsletter Subscribers"
              value={subscriberCount}
              icon="📬"
              color="from-orange-500 to-red-500"
            />
          </div>

          {/* Conversion Rate */}
          {stats && (
            <div className="mb-8 p-6 rounded-xl bg-card border border-border">
              <h2 className="text-xl font-semibold text-foreground mb-4">Contact Form Performance</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Form Views</div>
                  <div className="text-3xl font-bold text-foreground">{stats.contactFormViews}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Submissions</div>
                  <div className="text-3xl font-bold text-foreground">{stats.contactFormSubmissions}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Conversion Rate</div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] bg-clip-text text-transparent">
                    {stats.conversionRate}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Page Breakdown */}
          {stats && Object.keys(stats.pageBreakdown).length > 0 && (
            <div className="mb-8 p-6 rounded-xl bg-card border border-border">
              <h2 className="text-xl font-semibold text-foreground mb-4">Page Views Breakdown</h2>
              <div className="space-y-3">
                {Object.entries(stats.pageBreakdown).map(([page, views]) => (
                  <div key={page} className="flex items-center justify-between">
                    <span className="text-muted-foreground">{page}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#FF9FFC] to-[#5227FF]"
                          style={{
                            width: `${(views / Math.max(...Object.values(stats.pageBreakdown))) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-foreground font-semibold w-12 text-right">{views}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Submissions */}
          {contactStats && contactStats.recentSubmissions.length > 0 && (
            <div className="p-6 rounded-xl bg-card border border-border">
              <h2 className="text-xl font-semibold text-foreground mb-4">Recent Contact Submissions</h2>
              <div className="space-y-2">
                {contactStats.recentSubmissions.map((submission, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${submission.success ? "bg-green-400" : "bg-red-400"}`} />
                      <span className="text-foreground">{submission.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {new Date(submission.timestamp).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string
  value: number
  icon: string
  color: string
}) {
  return (
    <div className="p-6 rounded-xl bg-card border border-border hover:scale-105 transition-transform">
      <div className="flex items-center justify-between mb-3">
        <span className="text-3xl">{icon}</span>
        <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${color} text-white text-xs font-semibold`}>
          Live
        </div>
      </div>
      <div className="text-3xl font-bold text-foreground mb-1">{value}</div>
      <div className="text-sm text-muted-foreground">{title}</div>
    </div>
  )
}
