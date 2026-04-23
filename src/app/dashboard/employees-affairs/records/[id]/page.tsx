/* eslint-disable @next/next/no-img-element */
'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'next/navigation'
import { createClient } from '../../../../../lib/supabase/client'
import { ArrowRight, Pencil, Printer } from 'lucide-react'

type RecordForm = Record<string, unknown>
type GenericRow = Record<string, unknown>

type EmployeeAffairsRecord = {
  id: string
  created_at: string
  full_name: string | null
  mother_name: string | null
  national_number: string | null
  self_number: string | null
  image_url: string | null
  form_data: {
    form?: RecordForm
    battleRecords?: GenericRow[]
    factionWorkRecords?: GenericRow[]
    courseRecords?: GenericRow[]
    formerIsisRelatives?: GenericRow[]
    outsideSyriaRelatives?: GenericRow[]
    prisonRecords?: GenericRow[]
    travelRecords?: GenericRow[]
  } | null
}

type FieldSpec = {
  label: string
  value: unknown
  wide?: boolean
}

function formatGregorianDate(date: Date) {
  return new Intl.DateTimeFormat('ar-SY', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

function formatHijriDate(date: Date) {
  return new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

function formatValue(value: unknown) {
  if (value === null || value === undefined || value === '') return '—'
  if (typeof value === 'boolean') return value ? 'نعم' : 'لا'
  return String(value)
}

function PrintFieldRow({
  label,
  value,
  wide = false,
}: {
  label: string
  value: unknown
  wide?: boolean
}) {
  return (
    <div className={`field-row ${wide ? 'field-row-wide' : ''}`}>
      <div className="field-row-label">{label}</div>
      <div className="field-row-value">{formatValue(value)}</div>
    </div>
  )
}

function FieldsGrid({ fields }: { fields: FieldSpec[] }) {
  return (
    <div className="fields-grid">
      {fields.map((field) => (
        <PrintFieldRow
          key={`${field.label}-${String(field.value)}`}
          label={field.label}
          value={field.value}
          wide={field.wide}
        />
      ))}
    </div>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="print-section">
      <div className="print-section-title">{title}</div>
      <div className="print-section-body">{children}</div>
    </section>
  )
}

function SubTitle({ children }: { children: React.ReactNode }) {
  return <div className="print-subtitle">{children}</div>
}

function DataTable({
  title,
  headers,
  rows,
}: {
  title: string
  headers: string[]
  rows: string[][]
}) {
  if (!rows.length) return null

  return (
    <div className="table-block">
      <div className="table-title">{title}</div>
      <table className="print-table">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`row-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td key={`cell-${rowIndex}-${cellIndex}`}>{cell || '—'}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function EmployeeAffairsRecordDetailsPage() {
  const params = useParams<{ id: string }>()
  const id = params?.id

  const [record, setRecord] = useState<EmployeeAffairsRecord | null>(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const fetchRecord = async () => {
      try {
        setLoading(true)
        setErrorMessage('')

        const supabase = createClient()

        const { data, error } = await supabase
          .from('employees_affairs_records')
          .select(
            'id, created_at, full_name, mother_name, national_number, self_number, image_url, form_data'
          )
          .eq('id', id)
          .single()

        if (error) {
          setErrorMessage(error.message)
          setRecord(null)
          return
        }

        setRecord(data as EmployeeAffairsRecord)
      } catch {
        setErrorMessage('حدث خطأ أثناء جلب بيانات السجل')
        setRecord(null)
      } finally {
        setLoading(false)
      }
    }

    if (id) fetchRecord()
  }, [id])

  const today = useMemo(() => new Date(), [])
  const gregorianDate = formatGregorianDate(today)
  const hijriDate = formatHijriDate(today)

  const form = (record?.form_data?.form ?? {}) as RecordForm
  const battleRecords = (record?.form_data?.battleRecords ?? []) as GenericRow[]
  const factionWorkRecords = (record?.form_data?.factionWorkRecords ?? []) as GenericRow[]
  const courseRecords = (record?.form_data?.courseRecords ?? []) as GenericRow[]
  const formerIsisRelatives = (record?.form_data?.formerIsisRelatives ?? []) as GenericRow[]
  const outsideSyriaRelatives = (record?.form_data?.outsideSyriaRelatives ?? []) as GenericRow[]
  const prisonRecords = (record?.form_data?.prisonRecords ?? []) as GenericRow[]
  const travelRecords = (record?.form_data?.travelRecords ?? []) as GenericRow[]

  const personalFields: FieldSpec[] = [
    { label: 'الاسم الثلاثي', value: form.fullName ?? record?.full_name },
    { label: 'اسم الأم', value: form.motherName ?? record?.mother_name },
    { label: 'الرقم الذاتي', value: form.selfNumber ?? record?.self_number },
    { label: 'الطول', value: form.height },
    { label: 'الوزن', value: form.weight },
    { label: 'زمرة الدم', value: form.bloodType },
    { label: 'العلامات المميزة', value: form.distinctiveMarks, wide: true },
    { label: 'الرقم الوطني', value: form.nationalNumber ?? record?.national_number },
    { label: 'مكان الولادة', value: form.birthPlace },
    { label: 'تاريخ الولادة', value: form.birthDate },
    { label: 'محافظة الولادة', value: form.birthGovernorate },
    { label: 'مدينة الولادة', value: form.birthCity },
    { label: 'عنوان الولادة', value: form.birthAddress, wide: true },
    { label: 'المحافظة الأصلية', value: form.originalGovernorate },
    { label: 'المدينة الأصلية', value: form.originalCity },
    { label: 'العنوان الأصلي', value: form.originalAddress, wide: true },
    { label: 'محافظة الإقامة الحالية', value: form.currentGovernorate },
    { label: 'مدينة الإقامة الحالية', value: form.currentCity },
    { label: 'عنوان الإقامة الحالية', value: form.currentAddress, wide: true },
    { label: 'الوضع الاجتماعي', value: form.maritalStatus },
    { label: 'عدد الزوجات', value: form.wivesCount },
    { label: 'عدد الأبناء', value: form.childrenCount },
    { label: 'عدد الذكور', value: form.maleChildrenCount },
    { label: 'عدد الإناث', value: form.femaleChildrenCount },
    { label: 'طبيعة السكن', value: form.housingNature },
    { label: 'قيمة الإيجار', value: form.rentValue },
    { label: 'شكل السكن', value: form.housingForm },
    { label: 'هل تعاني من مرض مزمن أو إصابة', value: form.hasChronicIllnessOrInjury },
    { label: 'هل تعيق الإصابة عن العمل', value: form.injuryAffectsWork },
  ]

  const studyFields: FieldSpec[] = [
    { label: 'الواقع الحالي للدراسة', value: form.currentStudyStatus },
    { label: 'المرحلة الدراسية', value: form.studyStage },
    { label: 'الكلية أو المعهد', value: form.collegeInstitute },
    { label: 'القسم أو الاختصاص', value: form.studyDepartment },
    { label: 'السنة التي أتممتها', value: form.completedStudyYear },
  ]

  const certificateFields: FieldSpec[] = [
    { label: 'نوع الشهادة', value: form.certificateType },
    { label: 'الكلية أو المعهد', value: form.certificateInstitute },
    { label: 'الاختصاص', value: form.certificateSpecialization },
    { label: 'عام الحصول عليها', value: form.certificateYear },
    { label: 'المعدل بالنسبة المئوية', value: form.certificateAverage },
    { label: 'وجود الوثيقة', value: form.certificateDocumentAvailable },
  ]

  const languageFields: FieldSpec[] = [
    {
      label: 'اللغات',
      value: [
        form.knowsEnglish ? 'الإنجليزية' : '',
        form.knowsTurkish ? 'التركية' : '',
        form.knowsRussian ? 'الروسية' : '',
        form.knowsFrench ? 'الفرنسية' : '',
        form.otherLanguage ? String(form.otherLanguage) : '',
      ]
        .filter(Boolean)
        .join('، '),
      wide: true,
    },
    { label: 'المهارات والمهن', value: form.skillsSummary, wide: true },
  ]

  const experienceBeforeFields: FieldSpec[] = [
    { label: 'العمل', value: form.preRevolutionJob },
    { label: 'عدد سنوات الخبرة', value: form.preRevolutionExperienceYears },
    { label: 'مكان اكتساب الخبرة', value: form.preRevolutionExperiencePlace },
    { label: 'التاريخ', value: form.preRevolutionExperienceDate },
  ]

  const experienceAfterFields: FieldSpec[] = [
    { label: 'العمل', value: form.postRevolutionJob },
    { label: 'عدد سنوات الخبرة', value: form.postRevolutionExperienceYears },
    { label: 'مكان اكتساب الخبرة', value: form.postRevolutionExperiencePlace },
    { label: 'التاريخ', value: form.postRevolutionExperienceDate },
  ]

  const militaryFields: FieldSpec[] = [
    { label: 'الأسلحة التي يجيد استخدامها', value: form.weaponsUsed, wide: true },
    { label: 'هل شاركت بمعارك من قبل', value: form.participatedInBattles },
    {
      label: 'هل عملت مع أحد الفصائل العسكرية من قبل',
      value: form.workedWithMilitaryFactions,
    },
  ]

  const oldRegimeJobFields: FieldSpec[] = [
    { label: 'هل عملت بوظيفة في مناطق النظام البائد', value: form.workedInOldRegimeJob },
    { label: 'مدة العمل', value: form.oldRegimeJobDuration },
    { label: 'طبيعة العمل', value: form.oldRegimeJobNature },
    { label: 'تاريخ ترك الوظيفة', value: form.oldRegimeJobLeaveDate },
    { label: 'سبب ترك الوظيفة', value: form.oldRegimeJobLeaveReason, wide: true },
  ]

  const oldRegimeMilitaryFields: FieldSpec[] = [
    {
      label: 'هل عملت في جيش النظام البائد أو أحد المؤسسات الأمنية',
      value: form.workedInOldRegimeMilitary,
      wide: true,
    },
    { label: 'نوع الخدمة', value: form.oldRegimeMilitaryServiceType },
    { label: 'المدة', value: form.oldRegimeMilitaryDuration },
    { label: 'مكان الخدمة', value: form.oldRegimeMilitaryPlace },
    { label: 'الاختصاص', value: form.oldRegimeMilitarySpecialization },
    { label: 'الرتبة', value: form.oldRegimeMilitaryRank },
    { label: 'الانتقال ضمن الخدمة', value: form.oldRegimeMilitaryTransfer },
    { label: 'نهاية الخدمة', value: form.oldRegimeMilitaryEndType },
    { label: 'تاريخ نهاية الخدمة', value: form.oldRegimeMilitaryEndDate },
  ]

  const otherFields: FieldSpec[] = [
    { label: 'طريقة التواصل معك', value: form.communicationMethod },
    { label: 'موجز عن حياتك', value: form.lifeSummary, wide: true },
    { label: 'اسم وملاحظات منظم الاستمارة', value: form.formOrganizerNotes, wide: true },
  ]

  const battleRows = battleRecords.map((item) => [
    formatValue(item.location),
    formatValue(item.factionName),
    formatValue(item.role),
    formatValue(item.date),
  ])

  const factionRows = factionWorkRecords.map((item) => [
    formatValue(item.factionName),
    formatValue(item.directSupervisor),
    formatValue(item.workNature),
    formatValue(item.duration),
    formatValue(item.coursesWithFaction),
    formatValue(item.stationPlacesDuration),
    formatValue(item.leaveDateReason),
  ])

  const courseRows = courseRecords.map((item) => [
    formatValue(item.courseType),
    formatValue(item.courseName),
    formatValue(item.place),
    formatValue(item.duration),
    formatValue(item.supervisingEntity),
    formatValue(item.responsiblePerson),
    formatValue(item.grade),
  ])

  const formerIsisRows = formerIsisRelatives.map((item) => [
    formatValue(item.name),
    formatValue(item.relationship),
    formatValue(item.location),
    formatValue(item.hasContact),
  ])

  const outsideRows = outsideSyriaRelatives.map((item) => [
    formatValue(item.name),
    formatValue(item.relationship),
    formatValue(item.location),
    formatValue(item.hasContact),
  ])

  const prisonRows = prisonRecords.map((item) => [
    formatValue(item.reason),
    formatValue(item.authority),
    formatValue(item.duration),
    formatValue(item.location),
  ])

  const travelRows = travelRecords.map((item) => [
    formatValue(item.place),
    formatValue(item.reason),
    formatValue(item.duration),
    formatValue(item.date),
  ])

  if (loading) {
    return (
      <section className="rounded-[28px] border border-slate-200 bg-white px-6 py-10 text-center text-slate-600 shadow-sm">
        جارٍ تحميل السجل...
      </section>
    )
  }

  if (errorMessage || !record) {
    return (
      <section className="space-y-4">
        <Link
          href="/dashboard/employees-affairs/records"
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm"
        >
          <ArrowRight className="h-4 w-4" />
          عودة إلى السجلات
        </Link>

        <div className="rounded-[22px] border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {errorMessage || 'تعذر العثور على السجل'}
        </div>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/dashboard/employees-affairs/records"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-900"
          >
            <ArrowRight className="h-4 w-4" />
            عودة إلى السجلات
          </Link>

          <Link
            href={`/dashboard/employees-affairs/records/${id}/edit`}
            className="inline-flex items-center gap-2 rounded-2xl border border-[#1e3a5f]/15 bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(30,58,95,0.16)] transition hover:-translate-y-0.5"
          >
            <Pencil className="h-4 w-4" />
            تعديل
          </Link>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-2xl border border-[#1e3a5f]/15 bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] px-4 py-3 text-sm font-bold text-white shadow-[0_14px_28px_rgba(30,58,95,0.16)] transition hover:-translate-y-0.5"
        >
          <Printer className="h-4 w-4" />
          طباعة
        </button>
      </div>

      <div className="print-root">
        <article className="print-sheet">
          <header className="sheet-head">
            <div className="sheet-head-right">
              <div className="gov-title-main">الجمهورية العربية السورية</div>
              <div className="gov-title-sub">وزارة الداخلية</div>
              <div className="gov-title-sub">مكتب نائب وزير الداخلية</div>
            </div>

            <div className="sheet-head-center">
              <div className="logo-circle">
                <img
                  src="https://i.postimg.cc/Z5dFzYD6/20260414-004125.jpg"
                  alt="شعار"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>

            <div className="sheet-head-left">
              <div className="date-chip">التاريخ الهجري: {hijriDate}</div>
              <div className="date-chip">التاريخ الميلادي: {gregorianDate}</div>
            </div>
          </header>

          <div className="sheet-title-wrap">
            <h1 className="sheet-title">استمارة شؤون العاملين</h1>
            <div className="sheet-title-note">نموذج بيانات الموارد البشرية</div>
          </div>

          <Section title="المعلومات الشخصية">
            <div className="top-personal-layout">
              <div className="top-personal-fields">
                <FieldsGrid fields={personalFields} />
              </div>

              <div className="top-photo-panel">
                <div className="top-photo-label">الصورة الشخصية</div>
                <div className="top-photo-box">
                  {record.image_url ? (
                    <img
                      src={record.image_url}
                      alt={record.full_name ?? 'صورة'}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="top-photo-empty">لا توجد صورة</div>
                  )}
                </div>
              </div>
            </div>
          </Section>

          <Section title="التحصيل العلمي والمهني">
            <SubTitle>الوضع الدراسي الحالي</SubTitle>
            <FieldsGrid fields={studyFields} />

            <SubTitle>الشهادات العلمية الحاصل عليها</SubTitle>
            <FieldsGrid fields={certificateFields} />

            <SubTitle>اللغات والمهارات</SubTitle>
            <FieldsGrid fields={languageFields} />

            <div className="dual-blocks">
              <div className="mini-block">
                <div className="mini-block-title">الخبرات قبل الثورة</div>
                <FieldsGrid fields={experienceBeforeFields} />
              </div>

              <div className="mini-block">
                <div className="mini-block-title">الخبرات بعد الثورة</div>
                <FieldsGrid fields={experienceAfterFields} />
              </div>
            </div>
          </Section>

          <Section title="الموجز العسكري">
            <FieldsGrid fields={militaryFields} />

            <DataTable
              title="سجل المعارك السابقة"
              headers={['مكان المعركة', 'اسم الفصيل', 'العمل فيها', 'التاريخ']}
              rows={battleRows}
            />

            <DataTable
              title="العمل مع الفصائل العسكرية"
              headers={[
                'اسم الفصيل',
                'المسؤول المباشر',
                'طبيعة العمل',
                'المدة',
                'الدورات',
                'أماكن ومدة الرباط',
                'تاريخ وسبب الترك',
              ]}
              rows={factionRows}
            />

            <DataTable
              title="الدورات التي خضع لها"
              headers={[
                'نوع الدورة',
                'اسم الدورة',
                'المكان',
                'المدة',
                'الجهة المشرفة',
                'المسؤول عنها',
                'المعدل',
              ]}
              rows={courseRows}
            />
          </Section>

          <Section title="تفاصيل الخدمة الإلزامية والأقارب">
            <SubTitle>العمل في مناطق النظام البائد</SubTitle>
            <FieldsGrid fields={oldRegimeJobFields} />

            <SubTitle>الخدمة السابقة في جيش أو مؤسسات النظام</SubTitle>
            <FieldsGrid fields={oldRegimeMilitaryFields} />

            <SubTitle>أقارب ينتمون لتنظيم الدولة سابقًا</SubTitle>
            <DataTable
              title="سجلات الأقارب"
              headers={['الاسم', 'صلة القرابة', 'مكان التواجد', 'هل يوجد تواصل']}
              rows={formerIsisRows}
            />

            <SubTitle>أقارب خارج سوريا</SubTitle>
            <DataTable
              title="سجلات الأقارب خارج سوريا"
              headers={['الاسم', 'صلة القرابة', 'مكان التواجد', 'هل يوجد تواصل']}
              rows={outsideRows}
            />

            <SubTitle>السجن السابق</SubTitle>
            <DataTable
              title="سجلات السجن"
              headers={['السبب', 'الجهة', 'المدة', 'المكان']}
              rows={prisonRows}
            />
          </Section>

          <Section title="تفاصيل أخرى">
            <SubTitle>الأماكن التي سافرت إليها</SubTitle>
            <DataTable
              title="سجل السفر"
              headers={['مكان السفر', 'سبب السفر', 'المدة', 'التاريخ']}
              rows={travelRows}
            />

            <SubTitle>معلومات إضافية</SubTitle>
            <FieldsGrid fields={otherFields} />

            <div className="signature-grid">
              <div className="signature-block">
                <div className="signature-block-title">اسم مسؤول الجهة</div>
                <div className="signature-fill">{formatValue(form.authorityManagerName)}</div>
                <div className="signature-block-title mt-4">توقيع مسؤول الجهة</div>
                <div className="signature-fill">{formatValue(form.authorityManagerSignature)}</div>
              </div>

              <div className="signature-block">
                <div className="signature-block-title">اسم صاحب الاستمارة وتوقيعه</div>
                <div className="signature-fill">{formatValue(form.applicantNameSignature)}</div>
              </div>
            </div>
          </Section>
        </article>
      </div>

      <style jsx global>{`
        .print-sheet {
          width: 210mm;
          max-width: calc(100vw - 32px);
          margin: 0 auto;
          padding: 14mm;
          border-radius: 30px;
          background: linear-gradient(180deg, #ffffff 0%, #fbfcfe 100%);
          border: 1px solid #e5ebf3;
          box-shadow: 0 24px 70px rgba(15, 23, 42, 0.08);
        }

        .sheet-head {
          display: grid;
          grid-template-columns: 1fr 28mm 1fr;
          gap: 6mm;
          align-items: center;
          margin-bottom: 6mm;
          padding-bottom: 4mm;
          border-bottom: 1px solid #dbe4ef;
        }

        .sheet-head-right {
          text-align: right;
        }

        .sheet-head-left {
          display: flex;
          flex-direction: column;
          gap: 8px;
          align-items: flex-start;
        }

        .gov-title-main {
          font-size: 14pt;
          font-weight: 900;
          color: #0f172a;
          line-height: 1.6;
        }

        .gov-title-sub {
          font-size: 11pt;
          font-weight: 700;
          color: #334155;
          line-height: 1.55;
        }

        .logo-circle {
          width: 26mm;
          height: 26mm;
          margin: 0 auto;
          border-radius: 999px;
          overflow: hidden;
          border: 1px solid #d8dde8;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
        }

        .date-chip {
          width: 100%;
          padding: 10px 14px;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          background: #ffffff;
          color: #334155;
          font-size: 10pt;
          font-weight: 600;
          box-shadow: 0 8px 20px rgba(15, 23, 42, 0.04);
        }

        .sheet-title-wrap {
          margin-bottom: 7mm;
          text-align: center;
        }

        .sheet-title {
          margin: 0;
          font-size: 17pt;
          font-weight: 900;
          color: #1e3a5f;
        }

        .sheet-title-note {
          margin-top: 8px;
          font-size: 10pt;
          color: #64748b;
        }

        .print-section {
          margin-bottom: 6mm;
          border: 1px solid #e5ebf3;
          border-radius: 22px;
          background: #ffffff;
          box-shadow: 0 14px 30px rgba(15, 23, 42, 0.04);
          overflow: hidden;
        }

        .print-section-title {
          padding: 14px 18px;
          border-bottom: 1px solid #edf2f8;
          font-size: 12pt;
          font-weight: 900;
          color: #1e3a5f;
          background: linear-gradient(180deg, #fbfdff 0%, #f8fbfe 100%);
        }

        .print-section-body {
          padding: 18px;
        }

        .print-subtitle {
          margin-bottom: 12px;
          margin-top: 16px;
          font-size: 10pt;
          font-weight: 800;
          color: #334155;
        }

        .print-subtitle:first-child {
          margin-top: 0;
        }

        .top-personal-layout {
          display: grid;
          grid-template-columns: 1fr 60mm;
          gap: 5mm;
          align-items: start;
        }

        .top-photo-panel {
          border: 1px solid #e8eef6;
          border-radius: 20px;
          background: #fafcff;
          padding: 12px;
        }

        .top-photo-label {
          margin-bottom: 10px;
          text-align: center;
          font-size: 10pt;
          font-weight: 800;
          color: #1e3a5f;
        }

        .top-photo-box {
          height: 80mm;
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .top-photo-empty {
          font-size: 10pt;
          color: #64748b;
        }

        .fields-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px 16px;
        }

        .field-row {
          display: grid;
          grid-template-columns: 44mm 1fr;
          gap: 8px;
          align-items: stretch;
        }

        .field-row-wide {
          grid-column: 1 / -1;
        }

        .field-row-label {
          min-height: 40px;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          border-radius: 14px;
          background: #f8fbff;
          border: 1px solid #e4ecf6;
          padding: 0 12px;
          font-size: 9.6pt;
          font-weight: 800;
          color: #334155;
        }

        .field-row-value {
          min-height: 40px;
          display: flex;
          align-items: center;
          border-radius: 14px;
          border: 1px solid #e4ecf6;
          background: #ffffff;
          padding: 0 12px;
          font-size: 9.6pt;
          line-height: 1.5;
          color: #0f172a;
          word-break: break-word;
        }

        .dual-blocks {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4mm;
          margin-top: 16px;
        }

        .mini-block {
          border: 1px solid #e8eef6;
          border-radius: 18px;
          background: #fcfdff;
          padding: 12px;
        }

        .mini-block-title {
          margin-bottom: 12px;
          font-size: 10pt;
          font-weight: 800;
          color: #1e3a5f;
        }

        .table-block {
          margin-top: 18px;
        }

        .table-title {
          margin-bottom: 8px;
          font-size: 10pt;
          font-weight: 800;
          color: #1e3a5f;
        }

        .print-table {
          width: 100%;
          border-collapse: collapse;
          table-layout: fixed;
          font-size: 9pt;
        }

        .print-table th,
        .print-table td {
          border: 1px solid #dbe4ef;
          padding: 8px 6px;
          text-align: center;
          vertical-align: top;
          word-break: break-word;
          color: #0f172a;
        }

        .print-table th {
          background: #f8fbff;
          color: #1e3a5f;
          font-weight: 800;
        }

        .signature-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8mm;
          margin-top: 7mm;
        }

        .signature-block {
          border: 1px solid #e5ebf3;
          border-radius: 18px;
          padding: 14px;
          background: #fcfdff;
        }

        .signature-block-title {
          font-size: 10pt;
          font-weight: 800;
          color: #334155;
          margin-bottom: 8px;
        }

        .signature-fill {
          min-height: 40px;
          display: flex;
          align-items: center;
          border-radius: 12px;
          border: 1px solid #dbe4ef;
          background: #ffffff;
          padding: 0 12px;
          color: #0f172a;
        }

        .mt-4 {
          margin-top: 16px;
        }

        @media print {
          @page {
            size: A4 portrait;
            margin: 8mm;
          }

          html,
          body {
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            direction: rtl !important;
            font-family: Arial, 'Tahoma', sans-serif !important;
          }

          body * {
            visibility: hidden !important;
          }

          .print-root,
          .print-root * {
            visibility: visible !important;
          }

          .print-root {
            position: absolute !important;
            inset: 0 !important;
            width: 100% !important;
          }

          .print-sheet {
            width: 194mm !important;
            max-width: 194mm !important;
            margin: 0 auto !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            background: #fff !important;
          }

          .sheet-head {
            grid-template-columns: 1fr 22mm 1fr !important;
            gap: 3mm !important;
            align-items: start !important;
            margin-bottom: 4mm !important;
            padding-bottom: 3mm !important;
            border-bottom: 1px solid #111 !important;
          }

          .gov-title-main {
            font-size: 11.4pt !important;
            color: #111 !important;
          }

          .gov-title-sub {
            font-size: 9.2pt !important;
            color: #111 !important;
          }

          .logo-circle {
            width: 20mm !important;
            height: 20mm !important;
            border: 1px solid #111 !important;
            box-shadow: none !important;
          }

          .date-chip {
            padding: 2mm !important;
            border: 1px solid #111 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            font-size: 8.2pt !important;
            color: #111 !important;
          }

          .sheet-title-wrap {
            margin-bottom: 4mm !important;
          }

          .sheet-title {
            font-size: 13pt !important;
            color: #111 !important;
          }

          .sheet-title-note {
            margin-top: 1mm !important;
            font-size: 8pt !important;
            color: #444 !important;
          }

          .print-section {
            margin-bottom: 4mm !important;
            border: 1px solid #111 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .print-section-title {
            padding: 2.2mm 3mm !important;
            border-bottom: 1px solid #111 !important;
            font-size: 9.6pt !important;
            color: #111 !important;
            background: #f2f2f2 !important;
          }

          .print-section-body {
            padding: 3mm !important;
          }

          .print-subtitle {
            margin: 2mm 0 1.5mm !important;
            font-size: 8.6pt !important;
            color: #111 !important;
          }

          .top-personal-layout {
            grid-template-columns: 1fr 42mm !important;
            gap: 2.5mm !important;
          }

          .top-photo-panel {
            border: 1px solid #111 !important;
            border-radius: 0 !important;
            background: #fff !important;
            padding: 1.6mm !important;
          }

          .top-photo-label {
            margin-bottom: 1.4mm !important;
            font-size: 8.3pt !important;
            color: #111 !important;
          }

          .top-photo-box {
            height: 56mm !important;
            border: 1px solid #111 !important;
            border-radius: 0 !important;
            background: #fff !important;
          }

          .top-photo-empty {
            font-size: 8pt !important;
            color: #111 !important;
          }

          .fields-grid {
            gap: 1.8mm 2.5mm !important;
          }

          .field-row {
            grid-template-columns: 33mm 1fr !important;
            gap: 1.4mm !important;
          }

          .field-row-label {
            min-height: 7mm !important;
            padding: 0 1.5mm !important;
            border: 1px solid #999 !important;
            border-radius: 0 !important;
            background: #f7f7f7 !important;
            font-size: 8.2pt !important;
            color: #111 !important;
            line-height: 1.2 !important;
          }

          .field-row-value {
            min-height: 7mm !important;
            padding: 0 1.8mm !important;
            border: 1px solid #666 !important;
            border-radius: 0 !important;
            background: #fff !important;
            font-size: 8.3pt !important;
            color: #111 !important;
            line-height: 1.25 !important;
          }

          .dual-blocks {
            gap: 2.5mm !important;
            margin-top: 2mm !important;
          }

          .mini-block {
            border: 1px solid #111 !important;
            border-radius: 0 !important;
            background: #fff !important;
            padding: 1.8mm !important;
          }

          .mini-block-title {
            margin-bottom: 1.6mm !important;
            font-size: 8.5pt !important;
            color: #111 !important;
          }

          .table-block {
            margin-top: 2.6mm !important;
          }

          .table-title {
            margin-bottom: 1.2mm !important;
            font-size: 8.5pt !important;
            color: #111 !important;
          }

          .print-table {
            font-size: 7.6pt !important;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .print-table th,
          .print-table td {
            border: 1px solid #555 !important;
            padding: 1.2mm 0.8mm !important;
            color: #111 !important;
            background: #fff !important;
            line-height: 1.25 !important;
          }

          .print-table th {
            background: #f2f2f2 !important;
          }

          .signature-grid {
            gap: 4mm !important;
            margin-top: 3mm !important;
          }

          .signature-block {
            border: 1px solid #111 !important;
            border-radius: 0 !important;
            background: #fff !important;
            padding: 2mm !important;
          }

          .signature-block-title {
            font-size: 8.5pt !important;
            color: #111 !important;
            margin-bottom: 1.2mm !important;
          }

          .signature-fill {
            min-height: 7mm !important;
            border: 1px solid #666 !important;
            border-radius: 0 !important;
            background: #fff !important;
            padding: 0 1.5mm !important;
            color: #111 !important;
            font-size: 8.3pt !important;
          }

          .mt-4 {
            margin-top: 2mm !important;
          }
        }
      `}</style>
    </section>
  )
}
