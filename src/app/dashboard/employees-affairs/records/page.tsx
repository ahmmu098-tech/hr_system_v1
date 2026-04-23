/* eslint-disable @next/next/no-img-element */
'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { createClient } from '../../../../lib/supabase/client'
import {
  ArrowRight,
  Eye,
  FilePlus2,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from 'lucide-react'

type EmployeeAffairsRecord = {
  id: string
  created_at: string
  full_name: string | null
  mother_name: string | null
  national_number: string | null
  self_number: string | null
  image_url: string | null
  deleted_at?: string | null
  deleted_by?: string | null
  form_data?: Record<string, unknown> | null
}

type TrashInsertResult = {
  id: string
}

export default function EmployeeAffairsRecordsPage() {
  const [records, setRecords] = useState<EmployeeAffairsRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [movingToTrashId, setMovingToTrashId] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const fetchRecords = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }

      setErrorMessage('')

      const supabase = createClient()

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser()

      if (userError || !user) {
        setErrorMessage('تعذر التحقق من المستخدم الحالي')
        setRecords([])
        return
      }

      const { data, error } = await supabase
        .from('employees_affairs_records')
        .select(
          'id, created_at, full_name, mother_name, national_number, self_number, image_url'
        )
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        setErrorMessage(error.message)
        setRecords([])
        return
      }

      setRecords((data as EmployeeAffairsRecord[]) ?? [])
    } catch {
      setErrorMessage('حدث خطأ أثناء جلب السجلات')
      setRecords([])
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchRecords()
  }, [])

  const filteredRecords = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()

    if (!term) return records

    return records.filter((record) => {
      const fullName = (record.full_name ?? '').toLowerCase()
      const motherName = (record.mother_name ?? '').toLowerCase()
      const nationalNumber = (record.national_number ?? '').toLowerCase()
      const selfNumber = (record.self_number ?? '').toLowerCase()

      return (
        fullName.includes(term) ||
        motherName.includes(term) ||
        nationalNumber.includes(term) ||
        selfNumber.includes(term)
      )
    })
  }, [records, searchTerm])

  const formatDate = (value: string) => {
    try {
      return new Intl.DateTimeFormat('ar-SY', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date(value))
    } catch {
      return value
    }
  }

  const handleMoveToTrash = async (recordId: string) => {
    const confirmed = window.confirm(
      'هل تريد نقل هذا السجل إلى سلة المحذوفات؟'
    )
    if (!confirmed) return

    try {
      setMovingToTrashId(recordId)
      setErrorMessage('')

      const supabase = createClient()

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser()

      if (userError || !user) {
        setErrorMessage('تعذر التحقق من المستخدم الحالي')
        return
      }

      const { data: sourceRecord, error: sourceError } = await supabase
        .from('employees_affairs_records')
        .select('*')
        .eq('id', recordId)
        .single()

      if (sourceError || !sourceRecord) {
        setErrorMessage(sourceError?.message || 'تعذر قراءة السجل قبل نقله للسلة')
        return
      }

      const { data: trashRow, error: trashInsertError } = await supabase
        .from('system_trash')
        .insert({
          source_table: 'employees_affairs_records',
          source_record_id: String(recordId),
          module_name: 'شؤون العاملين',
          record_title: sourceRecord.full_name ?? 'بدون اسم',
          image_url: sourceRecord.image_url ?? null,
          deleted_by: user.id,
          payload: sourceRecord,
        })
        .select('id')
        .single()

      if (trashInsertError) {
        setErrorMessage(trashInsertError.message)
        return
      }

      const { error: softDeleteError } = await supabase
        .from('employees_affairs_records')
        .update({
          deleted_at: new Date().toISOString(),
          deleted_by: user.id,
        })
        .eq('id', recordId)

      if (softDeleteError) {
        await supabase.from('system_trash').delete().eq('id', (trashRow as TrashInsertResult).id)
        setErrorMessage(softDeleteError.message)
        return
      }

      setRecords((prev) => prev.filter((item) => item.id !== recordId))
    } catch {
      setErrorMessage('حدث خطأ أثناء نقل السجل إلى سلة المحذوفات')
    } finally {
      setMovingToTrashId(null)
    }
  }

  return (
    <section className="space-y-6">
      <div className="rounded-[28px] border border-[#d4af37]/20 bg-[#0d1a2b]/90 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-white">
              عرض بيانات شؤون العاملين
            </h2>
            <p className="mt-2 text-sm text-[#d8e6dc]">
              استعراض السجلات المحفوظة والبحث ضمنها
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard/employees-affairs"
              className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#11233a] px-4 py-3 text-sm font-semibold text-white transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
            >
              <ArrowRight className="h-4 w-4" />
              عودة
            </Link>

            <Link
              href="/dashboard/employees-affairs/new"
              className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/25 bg-gradient-to-l from-[#0f2742] to-[#1c4b41] px-4 py-3 text-sm font-bold text-white transition hover:border-[#9fd8b5]/35"
            >
              <FilePlus2 className="h-4 w-4" />
              إضافة بيانات جديدة
            </Link>

            <button
              type="button"
              onClick={() => fetchRecords(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#11233a] px-4 py-3 text-sm font-semibold text-white transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e] disabled:opacity-70"
            >
              <RefreshCw
                className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`}
              />
              {refreshing ? 'جارٍ التحديث...' : 'تحديث'}
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
        <div className="grid gap-4 xl:grid-cols-[1fr_auto] xl:items-center">
          <div className="flex items-center gap-3 rounded-[22px] border border-[#d4af37]/20 bg-[#11233a] px-4 py-3">
            <Search className="h-5 w-5 text-[#9fd8b5]" />
            <input
              type="text"
              placeholder="ابحث بالاسم أو اسم الأم أو الرقم الوطني أو الرقم الذاتي..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#d8e6dc]/60"
            />
          </div>

          <div className="rounded-2xl border border-[#d4af37]/15 bg-[#11233a] px-4 py-3 text-sm text-[#d8e6dc]">
            عدد السجلات:
            <span className="mr-2 font-bold text-white">
              {filteredRecords.length}
            </span>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="rounded-[22px] border border-red-400/20 bg-red-500/10 px-5 py-4 text-sm text-red-200">
          {errorMessage}
        </div>
      )}

      {loading ? (
        <div className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 px-6 py-10 text-center text-[#d8e6dc] shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
          جارٍ تحميل السجلات...
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 px-6 py-10 text-center shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#11233a] text-[#d4af37]">
            <Users className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-white">لا توجد سجلات حالياً</h3>
          <p className="mt-2 text-sm text-[#d8e6dc]">
            لم يتم العثور على بيانات مطابقة.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
          <div className="overflow-x-auto">
            <table className="min-w-full text-right">
              <thead className="bg-[#11233a]">
                <tr className="border-b border-[#d4af37]/10">
                  <th className="px-4 py-4 text-sm font-bold text-white">
                    الصورة
                  </th>
                  <th className="px-4 py-4 text-sm font-bold text-white">
                    الاسم الثلاثي
                  </th>
                  <th className="px-4 py-4 text-sm font-bold text-white">
                    اسم الأم
                  </th>
                  <th className="px-4 py-4 text-sm font-bold text-white">
                    الرقم الوطني
                  </th>
                  <th className="px-4 py-4 text-sm font-bold text-white">
                    الرقم الذاتي
                  </th>
                  <th className="px-4 py-4 text-sm font-bold text-white">
                    تاريخ الإنشاء
                  </th>
                  <th className="px-4 py-4 text-sm font-bold text-white">
                    الإجراء
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.map((record, index) => (
                  <tr
                    key={record.id}
                    className={`border-b border-[#d4af37]/10 ${
                      index % 2 === 0 ? 'bg-[#0d1a2b]/70' : 'bg-[#11233a]/40'
                    }`}
                  >
                    <td className="px-4 py-4">
                      <div className="flex justify-center">
                        {record.image_url ? (
                          <img
                            src={record.image_url}
                            alt={record.full_name ?? 'صورة'}
                            className="h-14 w-14 rounded-2xl border border-[#d4af37]/15 object-cover"
                          />
                        ) : (
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d4af37]/15 bg-[#11233a] text-xs text-[#d8e6dc]">
                            لا توجد
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm font-semibold text-white">
                      {record.full_name || '-'}
                    </td>

                    <td className="px-4 py-4 text-sm text-[#d8e6dc]">
                      {record.mother_name || '-'}
                    </td>

                    <td className="px-4 py-4 text-sm text-[#d8e6dc]">
                      {record.national_number || '-'}
                    </td>

                    <td className="px-4 py-4 text-sm text-[#d8e6dc]">
                      {record.self_number || '-'}
                    </td>

                    <td className="px-4 py-4 text-sm text-[#d8e6dc]">
                      {formatDate(record.created_at)}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/dashboard/employees-affairs/records/${record.id}`}
                          className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#11233a] px-4 py-2 text-sm font-semibold text-white transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
                        >
                          <Eye className="h-4 w-4" />
                          عرض
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleMoveToTrash(record.id)}
                          disabled={movingToTrashId === record.id}
                          className="inline-flex items-center gap-2 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/20 disabled:opacity-70"
                        >
                          <Trash2 className="h-4 w-4" />
                          {movingToTrashId === record.id
                            ? 'جارٍ النقل...'
                            : 'نقل للسلة'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  )
}