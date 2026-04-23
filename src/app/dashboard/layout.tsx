/* eslint-disable @next/next/no-img-element */
'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Bell, Search } from 'lucide-react'
import Sidebar from '@/components/layout/sidebar'
import { createClient } from '@/lib/supabase/client'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const checkUser = async () => {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.replace('/')
        return
      }

      setIsReady(true)
    }

    checkUser()
  }, [router, pathname])

  if (!isReady) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-medium text-slate-600 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
          جارٍ التحميل...
        </div>
      </main>
    )
  }

  return (
    <div dir="rtl" className="min-h-screen bg-transparent text-slate-900">
      <Sidebar
        isCollapsed={isCollapsed}
        onToggle={() => setIsCollapsed((prev) => !prev)}
      />

      <main
        className={`min-h-screen transition-all duration-300 ${
          isCollapsed ? 'mr-[96px]' : 'mr-[340px]'
        }`}
      >
        <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(197,155,42,0.08),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(15,118,110,0.08),transparent_26%),linear-gradient(to_bottom,#f8fafc,#eef3f8)]">
          <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
            <div className="px-6 py-5">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[22px] border border-[#c59b2a]/25 bg-white p-1.5 shadow-[0_16px_34px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(30,58,95,0.12)]">
                    <img
                      src="https://i.postimg.cc/Z5dFzYD6/20260414-004125.jpg"
                      alt="شعار"
                      className="h-full w-full rounded-[18px] object-cover"
                    />
                  </div>

                  <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                      الجمهورية العربية السورية
                    </h1>
                    <p className="mt-1 text-sm font-semibold text-[#1e3a5f]">
                      وزارة الداخلية - الموارد البشرية
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="group flex min-w-[260px] items-center gap-3 rounded-[22px] border border-slate-200 bg-white px-4 py-3 shadow-[0_10px_24px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-0.5 hover:border-[#c59b2a]/50 hover:shadow-[0_16px_32px_rgba(30,58,95,0.08)] focus-within:border-[#1e3a5f] focus-within:ring-4 focus-within:ring-[#1e3a5f]/10 sm:min-w-[360px] lg:min-w-[430px]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-[#1e3a5f] transition group-focus-within:bg-[#1e3a5f]/10">
                      <Search className="h-5 w-5" />
                    </span>

                    <input
                      type="text"
                      placeholder="بحث..."
                      className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                    />
                  </div>

                  <button
                    type="button"
                    className="relative inline-flex h-14 w-14 items-center justify-center rounded-[22px] border border-slate-200 bg-white text-[#1e3a5f] shadow-[0_10px_24px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-0.5 hover:border-[#c59b2a]/50 hover:text-[#0f766e] hover:shadow-[0_16px_32px_rgba(30,58,95,0.08)]"
                    aria-label="الإشعارات"
                  >
                    <Bell className="h-5 w-5" />

                    <span className="absolute -left-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full border border-white bg-[#c59b2a] px-1.5 text-[11px] font-bold text-white shadow-sm">
                      3
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </header>

          <div className="p-6">{children}</div>
        </div>
      </main>
    </div>
  )
}
