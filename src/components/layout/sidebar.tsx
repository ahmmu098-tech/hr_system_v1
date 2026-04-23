/* eslint-disable @next/next/no-img-element */
'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  ChevronDown,
  ChevronLeft,
  LogOut,
  Menu,
  PanelRightClose,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { dashboardNavItems } from '@/lib/constants/navigation'

type SidebarProps = {
  isCollapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [loggingOut, setLoggingOut] = useState(false)

  const activeGroupId = useMemo(() => {
    const matchedGroup = dashboardNavItems.find((item) => {
      if (item.type !== 'group') return false
      return item.items.some((subItem) => pathname === subItem.href || pathname.startsWith(`${subItem.href}/`))
    })

    return matchedGroup?.type === 'group' ? matchedGroup.id : null
  }, [pathname])

  const [openGroupId, setOpenGroupId] = useState<string | null>(activeGroupId)

  useEffect(() => {
    if (activeGroupId) setOpenGroupId(activeGroupId)
  }, [activeGroupId])

  const isPathActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  const handleGroupToggle = (groupId: string) => {
    if (isCollapsed) {
      onToggle()
      setOpenGroupId(groupId)
      return
    }
    setOpenGroupId((prev) => (prev === groupId ? null : groupId))
  }

  const handleLogout = async () => {
    try {
      setLoggingOut(true)
      const supabase = createClient()
      await supabase.auth.signOut()
      router.replace('/')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <aside
      className={`fixed right-0 top-0 z-40 flex h-screen flex-col border-l border-slate-200 bg-white/95 text-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-all duration-300 ${
        isCollapsed ? 'w-[96px]' : 'w-[340px]'
      }`}
    >
      <div className="relative border-b border-slate-200 px-4 py-5">
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} gap-3`}>
          <div className={`items-center gap-3 overflow-hidden ${isCollapsed ? 'hidden' : 'flex'}`}>
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-[#c59b2a]/25 bg-white p-1.5 shadow-[0_10px_24px_rgba(15,23,42,0.06)]">
              <img
                src="https://i.postimg.cc/Z5dFzYD6/20260414-004125.jpg"
                alt="شعار"
                className="h-full w-full rounded-[16px] object-cover"
              />
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-sm font-extrabold text-slate-900">
                الجمهورية العربية السورية
              </h2>
              <p className="mt-1 truncate text-xs font-semibold text-[#1e3a5f]">
                وزارة الداخلية - الموارد البشرية
              </p>
            </div>
          </div>

          {isCollapsed && (
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] border border-[#c59b2a]/25 bg-white p-1.5 shadow-[0_10px_24px_rgba(15,23,42,0.06)]">
              <img
                src="https://i.postimg.cc/Z5dFzYD6/20260414-004125.jpg"
                alt="شعار"
                className="h-full w-full rounded-[16px] object-cover"
              />
            </div>
          )}

          <button
            type="button"
            onClick={onToggle}
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-600 transition duration-300 hover:border-[#c59b2a]/45 hover:bg-white hover:text-[#1e3a5f] ${
              isCollapsed ? 'absolute bottom-4 left-1/2 -translate-x-1/2' : ''
            }`}
            title={isCollapsed ? 'فتح القائمة' : 'طي القائمة'}
          >
            {isCollapsed ? <Menu className="h-5 w-5" /> : <PanelRightClose className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        {!isCollapsed && (
          <div className="mb-4 px-2">
            <p className="text-xs font-semibold tracking-wide text-slate-500">القائمة الرئيسية</p>
          </div>
        )}

        <nav className="space-y-2">
          {dashboardNavItems.map((item) => {
            if (item.type === 'link') {
              const isActive = isPathActive(item.href)
              const Icon = item.icon

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  title={item.title}
                  className={`group flex items-center gap-3 rounded-[22px] px-3 py-3 transition-all duration-300 ${
                    isActive
                      ? 'border border-[#c59b2a]/25 bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] text-white shadow-[0_14px_30px_rgba(30,58,95,0.16)]'
                      : 'border border-transparent text-slate-600 hover:-translate-y-0.5 hover:border-[#c59b2a]/35 hover:bg-slate-50 hover:text-slate-900'
                  } ${isCollapsed ? 'justify-center' : ''}`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'bg-slate-100 text-[#1e3a5f] transition group-hover:bg-[#1e3a5f]/10 group-hover:text-[#0f766e]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  {!isCollapsed && <span className="line-clamp-1 text-sm font-semibold">{item.title}</span>}
                </Link>
              )
            }

            const Icon = item.icon
            const isOpen = openGroupId === item.id
            const hasActiveChild = item.items.some((subItem) => isPathActive(subItem.href))

            return (
              <div key={item.id} className="rounded-[24px]">
                <button
                  type="button"
                  onClick={() => handleGroupToggle(item.id)}
                  title={item.title}
                  className={`group flex w-full items-center gap-3 rounded-[22px] px-3 py-3 text-right transition-all duration-300 ${
                    hasActiveChild
                      ? 'border border-[#c59b2a]/25 bg-slate-50 text-slate-900'
                      : 'border border-transparent text-slate-600 hover:-translate-y-0.5 hover:border-[#c59b2a]/35 hover:bg-slate-50 hover:text-slate-900'
                  } ${isCollapsed ? 'justify-center' : ''}`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                      hasActiveChild
                        ? 'bg-[#1e3a5f]/10 text-[#1e3a5f]'
                        : 'bg-slate-100 text-[#1e3a5f] group-hover:bg-[#1e3a5f]/10 group-hover:text-[#0f766e]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  {!isCollapsed && (
                    <>
                      <span className="flex-1 line-clamp-1 text-sm font-semibold">{item.title}</span>
                      <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition ${isOpen ? 'rotate-180' : ''}`}>
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </>
                  )}
                </button>

                {!isCollapsed && (
                  <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[800px] pt-2 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="mr-4 space-y-1 border-r border-slate-200 pr-3">
                      {item.items.map((subItem) => {
                        const isActive = isPathActive(subItem.href)
                        return (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className={`flex items-center gap-2 rounded-2xl px-3 py-2.5 text-sm transition-all duration-300 ${
                              isActive
                                ? 'bg-[#1e3a5f] text-white shadow-[0_10px_24px_rgba(30,58,95,0.14)]'
                                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                            }`}
                          >
                            <ChevronLeft className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#ecd48a]' : 'text-[#0f766e]'}`} />
                            <span className="line-clamp-1">{subItem.title}</span>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-slate-200 p-3">
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          title="تسجيل الخروج"
          className={`flex w-full items-center gap-3 rounded-[22px] border border-red-200 bg-red-50 px-3 py-3 text-red-600 transition duration-300 hover:bg-red-100 disabled:opacity-60 ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-red-500">
            <LogOut className="h-5 w-5" />
          </span>

          {!isCollapsed && <span className="text-sm font-bold">{loggingOut ? 'جارٍ تسجيل الخروج...' : 'تسجيل الخروج'}</span>}
        </button>
      </div>
    </aside>
  )
}
