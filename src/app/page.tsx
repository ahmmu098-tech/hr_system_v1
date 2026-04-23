/* eslint-disable @next/next/no-img-element */
'use client'

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const [supabase] = useState(() => createClient())

  const pageGlowRef = useRef<HTMLDivElement>(null)
  const cardGlowRef = useRef<HTMLDivElement>(null)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [checkingSession, setCheckingSession] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (session) {
        router.replace('/dashboard')
        return
      }

      setCheckingSession(false)
    }

    checkSession()
  }, [router, supabase])

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMessage('')
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setErrorMessage('بيانات الدخول غير صحيحة')
      setLoading(false)
      return
    }

    router.replace('/dashboard')
  }

  const handlePageMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!pageGlowRef.current) return
    pageGlowRef.current.style.opacity = '1'
    pageGlowRef.current.style.transform = `translate(${e.clientX - 220}px, ${e.clientY - 220}px)`
  }

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardGlowRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - 140
    const y = e.clientY - rect.top - 140
    cardGlowRef.current.style.opacity = '1'
    cardGlowRef.current.style.transform = `translate(${x}px, ${y}px)`
  }

  const handleCardMouseLeave = () => {
    if (!cardGlowRef.current) return
    cardGlowRef.current.style.opacity = '0'
  }

  if (checkingSession) {
    return (
      <main dir="rtl" className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-medium text-slate-600 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
          جارٍ التحقق من الجلسة...
        </div>
      </main>
    )
  }

  return (
    <main
      dir="rtl"
      onMouseMove={handlePageMouseMove}
      className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#eef3f8_100%)] text-slate-900"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,155,42,0.14),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(15,118,110,0.12),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(30,58,95,0.08),transparent_30%)]" />

      <div ref={pageGlowRef} className="pointer-events-none absolute h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(197,155,42,0.18)_0%,rgba(15,118,110,0.12)_35%,rgba(255,255,255,0)_72%)] blur-3xl opacity-0 transition-opacity duration-300" />

      <section className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10">
        <div
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
          className="relative w-full max-w-md overflow-hidden rounded-[32px] border border-white/60 bg-white/88 p-8 shadow-[0_30px_90px_rgba(15,23,42,0.14)] backdrop-blur-2xl"
        >
          <div ref={cardGlowRef} className="pointer-events-none absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(197,155,42,0.18)_0%,rgba(15,118,110,0.14)_35%,rgba(255,255,255,0)_72%)] blur-2xl opacity-0 transition-opacity duration-300" />

          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#c59b2a]/70 to-transparent" />

          <div className="relative z-10 mb-8 text-center">
            <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-[#c59b2a]/25 bg-white p-2 shadow-[0_16px_34px_rgba(15,23,42,0.10)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(30,58,95,0.12)]">
              <img src="https://i.postimg.cc/Z5dFzYD6/20260414-004125.jpg" alt="شعار" className="h-full w-full rounded-full object-cover" />
            </div>

            <h1 className="text-2xl font-extrabold leading-10 text-slate-900">الجمهورية العربية السورية</h1>
            <p className="mt-2 text-lg font-semibold text-[#1e3a5f]">وزارة الداخلية - الموارد البشرية</p>
            <p className="mt-3 text-sm text-slate-500">تسجيل الدخول إلى النظام</p>
          </div>

          <form onSubmit={handleLogin} className="relative z-10 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">البريد الإلكتروني</label>
              <div className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition duration-300 hover:border-[#c59b2a]/50 hover:shadow-[0_14px_28px_rgba(30,58,95,0.08)] focus-within:border-[#1e3a5f] focus-within:ring-4 focus-within:ring-[#1e3a5f]/10">
                <Mail className="h-5 w-5 text-[#1e3a5f] transition group-focus-within:text-[#0f766e]" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="أدخل البريد الإلكتروني" className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400" autoComplete="email" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">كلمة المرور</label>
              <div className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition duration-300 hover:border-[#c59b2a]/50 hover:shadow-[0_14px_28px_rgba(30,58,95,0.08)] focus-within:border-[#1e3a5f] focus-within:ring-4 focus-within:ring-[#1e3a5f]/10">
                <LockKeyhole className="h-5 w-5 text-[#1e3a5f] transition group-focus-within:text-[#0f766e]" />
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="أدخل كلمة المرور" className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400" autoComplete="current-password" />
                <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="inline-flex h-10 min-w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition duration-300 hover:border-[#c59b2a]/45 hover:bg-white hover:text-[#1e3a5f]">
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {errorMessage ? <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{errorMessage}</div> : null}

            <button type="submit" disabled={loading} className="w-full rounded-2xl border border-[#1e3a5f]/15 bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] px-4 py-3 text-sm font-bold text-white shadow-[0_16px_34px_rgba(30,58,95,0.16)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(15,118,110,0.18)] disabled:opacity-70">
              {loading ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول'}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
