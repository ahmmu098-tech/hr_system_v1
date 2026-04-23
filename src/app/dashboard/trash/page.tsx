/* eslint-disable @next/next/no-img-element */
'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { createClient } from '../../../lib/supabase/client'
import {
  ArchiveRestore,
  ArrowRight,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react'

type SystemTrashRecord = {
  id: string
  created_at: string
  source_table: string
  source_record_id: string
  module_name: string
  record_title: string | null
  image_url: string | null
  deleted_at: string
  deleted_by: string | null
  payload: Record<string, unknown> | null
}

function extractStoragePathFromPublicUrl(imageUrl: string) {
  const marker = '/storage/v1/object/public/employees-affairs-images/'
  const index = imageUrl.indexOf(marker)

  if (index === -1) return null

  return decodeURIComponent(imageUrl.slice(index + marker.length))
}

export default function TrashPage() {
  const [records, setRecords] = useState<SystemTrashRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [restoringId, setRestoringId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const fetchTrash = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }

      setErrorMessage('')

      const supabase = createClient()

      const { data, error } = await supabase
        .from('system_trash')
        .select(
          'id, created_at, source_table, source_record_id, module_name, record_title, image_url, deleted_at, deleted_by, payload'
        )
        .order('deleted_at', { ascending: false })

      if (error) {
        setErrorMessage(error.message)
        setRecords([])
        return
      }

      setRecords((data as SystemTrashRecord[]) ?? [])
    } catch {
      setErrorMessage('حدث خطأ أثناء جلب سلة المحذوفات')
      setRecords([])
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchTrash()
  }, [])

  const filteredRecords = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return records

    return records.filter((record) => {
      const title = (record.record_title ?? '').toLowerCase()
      const moduleName = (record.module_name ?? '').toLowerCase()
      const sourceTable = (record.source_table ?? '').toLowerCase()

      return (
        title.includes(term) ||
        moduleName.includes(term) ||
        sourceTable.includes(term)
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

  const handleRestore = async (trashRecord: SystemTrashRecord) => {
    const confirmed = window.confirm('هل تريد استعادة هذا العنصر من السلة؟')
    if (!confirmed) return

    try {
      setRestoringId(trashRecord.id)
      setErrorMessage('')

      const supabase = createClient()

      if (trashRecord.source_table === 'employees_affairs_records') {
        const { error: restoreError } = await supabase
          .from('employees_affairs_records')
          .update({
            deleted_at: null,
            deleted_by: null,
          })
          .eq('id', trashRecord.source_record_id)

        if (restoreError) {
          setErrorMessage(restoreError.message)
          return
        }
      } else {
        setErrorMessage('الاستعادة لهذا النوع غير مفعلة بعد')
        return
      }

      const { error: trashDeleteError } = await supabase
        .from('system_trash')
        .delete()
        .eq('id', trashRecord.id)

      if (trashDeleteError) {
        setErrorMessage(trashDeleteError.message)
        return
      }

      setRecords((prev) => prev.filter((item) => item.id !== trashRecord.id))
    } catch {
      setErrorMessage('حدث خطأ أثناء استعادة العنصر')
    } finally {
      setRestoringId(null)
    }
  }

  const handlePermanentDelete = async (trashRecord: SystemTrashRecord) => {
    const confirmed = window.confirm(
      'هل تريد حذف هذا العنصر نهائيًا؟ لا يمكن التراجع عن هذا الإجراء.'
    )
    if (!confirmed) return

    try {
      setDeletingId(trashRecord.id)
      setErrorMessage('')

      const supabase = createClient()

      if (trashRecord.source_table === 'employees_affairs_records') {
        const { error: sourceDeleteError } = await supabase
          .from('employees_affairs_records')
          .delete()
          .eq('id', trashRecord.source_record_id)

        if (sourceDeleteError) {
          setErrorMessage(sourceDeleteError.message)
          return
        }

        if (trashRecord.image_url) {
          const imagePath = extractStoragePathFromPublicUrl(trashRecord.image_url)

          if (imagePath) {
            await supabase.storage
              .from('employees-affairs-images')
              .remove([imagePath])
          }
        }
      } else {
        setErrorMessage('الحذف النهائي لهذا النوع غير مفعّل بعد')
        return
      }

      const { error: trashDeleteError } = await supabase
        .from('system_trash')
        .delete()
        .eq('id', trashRecord.id)

      if (trashDeleteError) {
        setErrorMessage(trashDeleteError.message)
        return
      }

      setRecords((prev) => prev.filter((item) => item.id !== trashRecord.id))
    } catch {
      setErrorMessage('حدث خطأ أثناء الحذف النهائي')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section className="space-y-6">
      <div className="rounded-[28px] border border-[#d4af37]/20 bg-[#0d1a2b]/90 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-white">
              سلة المحذوفات
            </h2>
            <p className="mt-2 text-sm text-[#d8e6dc]">
              جميع العناصر المحذوفة من النظام
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#11233a] px-4 py-3 text-sm font-semibold text-white transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
            >
              <ArrowRight className="h-4 w-4" />
              عودة
            </Link>

            <button
              type="button"
              onClick={() => fetchTrash(true)}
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
              placeholder="ابحث بالاسم أو اسم القسم أو اسم الجدول..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#d8e6dc]/60"
            />
          </div>

          <div className="rounded-2xl border border-[#d4af37]/15 bg-[#11233a] px-4 py-3 text-sm text-[#d8e6dc]">
            عدد العناصر:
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
          جارٍ تحميل سلة المحذوفات...
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 px-6 py-10 text-center text-[#d8e6dc] shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
          لا توجد عناصر في السلة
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
                    العنوان
                  </th>
                  <th className="px-4 py-4 text-sm font-bold text-white">
                    القسم
                  </th>
                  <th className="px-4 py-4 text-sm font-bold text-white">
                    الجدول
                  </th>
                  <th className="px-4 py-4 text-sm font-bold text-white">
                    تاريخ الحذف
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
                            alt={record.record_title ?? 'صورة'}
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
                      {record.record_title || '-'}
                    </td>

                    <td className="px-4 py-4 text-sm text-[#d8e6dc]">
                      {record.module_name}
                    </td>

                    <td className="px-4 py-4 text-sm text-[#d8e6dc]">
                      {record.source_table}
                    </td>

                    <td className="px-4 py-4 text-sm text-[#d8e6dc]">
                      {formatDate(record.deleted_at)}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleRestore(record)}
                          disabled={restoringId === record.id}
                          className="inline-flex items-center gap-2 rounded-2xl border border-[#9fd8b5]/20 bg-[#12352f] px-4 py-2 text-sm font-semibold text-[#e8efe9] transition hover:bg-[#17463e] disabled:opacity-70"
                        >
                          <ArchiveRestore className="h-4 w-4" />
                          {restoringId === record.id
                            ? 'جارٍ الاستعادة...'
                            : 'استعادة'}
                        </button>

                        <button
                          type="button"
                          onClick={() => handlePermanentDelete(record)}
                          disabled={deletingId === record.id}
                          className="inline-flex items-center gap-2 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/20 disabled:opacity-70"
                        >
                          <Trash2 className="h-4 w-4" />
                          {deletingId === record.id
                            ? 'جارٍ الحذف...'
                            : 'حذف نهائي'}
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