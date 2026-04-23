/* eslint-disable @next/next/no-img-element */
'use client'

import Link from 'next/link'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { createClient } from '../../../../lib/supabase/client'
import {
  ArrowRight,
  BookOpenText,
  BriefcaseBusiness,
  FileText,
  HeartPulse,
  Home,
  ImagePlus,
  Languages,
  MapPinned,
  Plus,
  Save,
  Shield,
  Trash2,
  UserRound,
} from 'lucide-react'

type MainFormState = {
  fullName: string
  motherName: string
  selfNumber: string
  height: string
  weight: string
  bloodType: string
  distinctiveMarks: string
  nationalNumber: string

  birthPlace: string
  birthDate: string
  birthGovernorate: string
  birthCity: string
  birthAddress: string

  originalGovernorate: string
  originalCity: string
  originalAddress: string

  currentGovernorate: string
  currentCity: string
  currentAddress: string

  maritalStatus: string
  wivesCount: string
  childrenCount: string
  maleChildrenCount: string
  femaleChildrenCount: string

  housingNature: string
  rentValue: string
  housingForm: string

  hasChronicIllnessOrInjury: string
  injuryAffectsWork: string

  currentStudyStatus: string
  studyStage: string
  collegeInstitute: string
  studyDepartment: string
  completedStudyYear: string

  certificateType: string
  certificateInstitute: string
  certificateSpecialization: string
  certificateYear: string
  certificateAverage: string
  certificateDocumentAvailable: string

  knowsEnglish: boolean
  knowsTurkish: boolean
  knowsRussian: boolean
  knowsFrench: boolean
  otherLanguage: string

  skillsSummary: string

  preRevolutionJob: string
  preRevolutionExperienceYears: string
  preRevolutionExperiencePlace: string
  preRevolutionExperienceDate: string

  postRevolutionJob: string
  postRevolutionExperienceYears: string
  postRevolutionExperiencePlace: string
  postRevolutionExperienceDate: string

  weaponsUsed: string
  participatedInBattles: string
  workedWithMilitaryFactions: string

  workedInOldRegimeJob: string
  oldRegimeJobDuration: string
  oldRegimeJobNature: string
  oldRegimeJobLeaveDate: string
  oldRegimeJobLeaveReason: string

  workedInOldRegimeMilitary: string
  oldRegimeMilitaryServiceType: string
  oldRegimeMilitaryDuration: string
  oldRegimeMilitaryPlace: string
  oldRegimeMilitarySpecialization: string
  oldRegimeMilitaryRank: string
  oldRegimeMilitaryTransfer: string
  oldRegimeMilitaryEndType: string
  oldRegimeMilitaryEndDate: string

  hasFormerIsisRelatives: string
  hasRelativesOutsideSyria: string
  wasImprisonedBefore: string

  communicationMethod: string
  lifeSummary: string
  formOrganizerNotes: string
  authorityManagerName: string
  authorityManagerSignature: string
  applicantNameSignature: string
}

type BattleRecord = {
  location: string
  factionName: string
  role: string
  date: string
}

type FactionWorkRecord = {
  factionName: string
  directSupervisor: string
  workNature: string
  duration: string
  coursesWithFaction: string
  stationPlacesDuration: string
  leaveDateReason: string
}

type CourseRecord = {
  courseType: string
  courseName: string
  place: string
  duration: string
  supervisingEntity: string
  responsiblePerson: string
  grade: string
}

type RelativeRecord = {
  name: string
  relationship: string
  location: string
  hasContact: string
}

type PrisonRecord = {
  reason: string
  authority: string
  duration: string
  location: string
}

type TravelRecord = {
  place: string
  reason: string
  duration: string
  date: string
}

const initialForm: MainFormState = {
  fullName: '',
  motherName: '',
  selfNumber: '',
  height: '',
  weight: '',
  bloodType: '',
  distinctiveMarks: '',
  nationalNumber: '',

  birthPlace: '',
  birthDate: '',
  birthGovernorate: '',
  birthCity: '',
  birthAddress: '',

  originalGovernorate: '',
  originalCity: '',
  originalAddress: '',

  currentGovernorate: '',
  currentCity: '',
  currentAddress: '',

  maritalStatus: '',
  wivesCount: '',
  childrenCount: '',
  maleChildrenCount: '',
  femaleChildrenCount: '',

  housingNature: '',
  rentValue: '',
  housingForm: '',

  hasChronicIllnessOrInjury: '',
  injuryAffectsWork: '',

  currentStudyStatus: '',
  studyStage: '',
  collegeInstitute: '',
  studyDepartment: '',
  completedStudyYear: '',

  certificateType: '',
  certificateInstitute: '',
  certificateSpecialization: '',
  certificateYear: '',
  certificateAverage: '',
  certificateDocumentAvailable: '',

  knowsEnglish: false,
  knowsTurkish: false,
  knowsRussian: false,
  knowsFrench: false,
  otherLanguage: '',

  skillsSummary: '',

  preRevolutionJob: '',
  preRevolutionExperienceYears: '',
  preRevolutionExperiencePlace: '',
  preRevolutionExperienceDate: '',

  postRevolutionJob: '',
  postRevolutionExperienceYears: '',
  postRevolutionExperiencePlace: '',
  postRevolutionExperienceDate: '',

  weaponsUsed: '',
  participatedInBattles: '',
  workedWithMilitaryFactions: '',

  workedInOldRegimeJob: '',
  oldRegimeJobDuration: '',
  oldRegimeJobNature: '',
  oldRegimeJobLeaveDate: '',
  oldRegimeJobLeaveReason: '',

  workedInOldRegimeMilitary: '',
  oldRegimeMilitaryServiceType: '',
  oldRegimeMilitaryDuration: '',
  oldRegimeMilitaryPlace: '',
  oldRegimeMilitarySpecialization: '',
  oldRegimeMilitaryRank: '',
  oldRegimeMilitaryTransfer: '',
  oldRegimeMilitaryEndType: '',
  oldRegimeMilitaryEndDate: '',

  hasFormerIsisRelatives: '',
  hasRelativesOutsideSyria: '',
  wasImprisonedBefore: '',

  communicationMethod: '',
  lifeSummary: '',
  formOrganizerNotes: '',
  authorityManagerName: '',
  authorityManagerSignature: '',
  applicantNameSignature: '',
}

const emptyBattleRecord: BattleRecord = {
  location: '',
  factionName: '',
  role: '',
  date: '',
}

const emptyFactionWorkRecord: FactionWorkRecord = {
  factionName: '',
  directSupervisor: '',
  workNature: '',
  duration: '',
  coursesWithFaction: '',
  stationPlacesDuration: '',
  leaveDateReason: '',
}

const emptyCourseRecord: CourseRecord = {
  courseType: '',
  courseName: '',
  place: '',
  duration: '',
  supervisingEntity: '',
  responsiblePerson: '',
  grade: '',
}

const emptyRelativeRecord: RelativeRecord = {
  name: '',
  relationship: '',
  location: '',
  hasContact: '',
}

const emptyPrisonRecord: PrisonRecord = {
  reason: '',
  authority: '',
  duration: '',
  location: '',
}

const emptyTravelRecord: TravelRecord = {
  place: '',
  reason: '',
  duration: '',
  date: '',
}

type InputFieldProps = {
  label: string
  name: keyof MainFormState
  value: string
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void
  type?: string
  placeholder?: string
}

function InputField({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
}: InputFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none shadow-sm transition duration-300 placeholder:text-slate-400 hover:border-[#c59b2a]/55 hover:shadow-[0_10px_24px_rgba(30,58,95,0.06)] focus:border-[#1e3a5f] focus:ring-4 focus:ring-[#1e3a5f]/10"
      />
    </div>
  )
}

type SelectFieldProps = {
  label: string
  name: keyof MainFormState
  value: string
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void
  options: string[]
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
}: SelectFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none shadow-sm transition duration-300 hover:border-[#c59b2a]/55 hover:shadow-[0_10px_24px_rgba(30,58,95,0.06)] focus:border-[#1e3a5f] focus:ring-4 focus:ring-[#1e3a5f]/10"
      >
        <option value="">اختر</option>
        {options.map((option) => (
          <option key={option} value={option} className="text-black">
            {option}
          </option>
        ))}
      </select>
    </div>
  )
}

type TextareaFieldProps = {
  label: string
  name: keyof MainFormState
  value: string
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void
  placeholder?: string
  rows?: number
}

function TextareaField({
  label,
  name,
  value,
  onChange,
  placeholder,
  rows = 4,
}: TextareaFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none shadow-sm transition duration-300 placeholder:text-slate-400 hover:border-[#c59b2a]/55 hover:shadow-[0_10px_24px_rgba(30,58,95,0.06)] focus:border-[#1e3a5f] focus:ring-4 focus:ring-[#1e3a5f]/10"
      />
    </div>
  )
}

type CheckboxFieldProps = {
  label: string
  name: keyof MainFormState
  checked: boolean
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

function CheckboxField({
  label,
  name,
  checked,
  onChange,
}: CheckboxFieldProps) {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 transition hover:border-[#9fd8b5]/30">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-[#1e3a5f]"
      />
      <span>{label}</span>
    </label>
  )
}

type DynamicInputProps = {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
  placeholder?: string
}

function DynamicInput({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
}: DynamicInputProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none shadow-sm transition duration-300 placeholder:text-slate-400 hover:border-[#c59b2a]/55 hover:shadow-[0_10px_24px_rgba(30,58,95,0.06)] focus:border-[#1e3a5f] focus:ring-4 focus:ring-[#1e3a5f]/10"
      />
    </div>
  )
}

export default function NewEmployeeAffairsPage() {
  const [form, setForm] = useState<MainFormState>(initialForm)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null)
  const [submitMessage, setSubmitMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [saving, setSaving] = useState(false)

  const [battleRecords, setBattleRecords] = useState<BattleRecord[]>([
    { ...emptyBattleRecord },
  ])
  const [factionWorkRecords, setFactionWorkRecords] = useState<
    FactionWorkRecord[]
  >([{ ...emptyFactionWorkRecord }])
  const [courseRecords, setCourseRecords] = useState<CourseRecord[]>([
    { ...emptyCourseRecord },
  ])
  const [formerIsisRelatives, setFormerIsisRelatives] = useState<
    RelativeRecord[]
  >([{ ...emptyRelativeRecord }])
  const [outsideSyriaRelatives, setOutsideSyriaRelatives] = useState<
    RelativeRecord[]
  >([{ ...emptyRelativeRecord }])
  const [prisonRecords, setPrisonRecords] = useState<PrisonRecord[]>([
    { ...emptyPrisonRecord },
  ])
  const [travelRecords, setTravelRecords] = useState<TravelRecord[]>([
    { ...emptyTravelRecord },
  ])

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: checked,
    }))
  }

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const imageUrl = URL.createObjectURL(file)
    setSelectedImageFile(file)
    setImagePreview(imageUrl)
  }

  const updateBattleRecord = (
    index: number,
    field: keyof BattleRecord,
    value: string
  ) => {
    setBattleRecords((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    )
  }

  const addBattleRecord = () => {
    setBattleRecords((prev) => [...prev, { ...emptyBattleRecord }])
  }

  const removeBattleRecord = (index: number) => {
    setBattleRecords((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const updateFactionWorkRecord = (
    index: number,
    field: keyof FactionWorkRecord,
    value: string
  ) => {
    setFactionWorkRecords((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    )
  }

  const addFactionWorkRecord = () => {
    setFactionWorkRecords((prev) => [...prev, { ...emptyFactionWorkRecord }])
  }

  const removeFactionWorkRecord = (index: number) => {
    setFactionWorkRecords((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const updateCourseRecord = (
    index: number,
    field: keyof CourseRecord,
    value: string
  ) => {
    setCourseRecords((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    )
  }

  const addCourseRecord = () => {
    setCourseRecords((prev) => [...prev, { ...emptyCourseRecord }])
  }

  const removeCourseRecord = (index: number) => {
    setCourseRecords((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const updateFormerIsisRelative = (
    index: number,
    field: keyof RelativeRecord,
    value: string
  ) => {
    setFormerIsisRelatives((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    )
  }

  const addFormerIsisRelative = () => {
    setFormerIsisRelatives((prev) => [...prev, { ...emptyRelativeRecord }])
  }

  const removeFormerIsisRelative = (index: number) => {
    setFormerIsisRelatives((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const updateOutsideRelative = (
    index: number,
    field: keyof RelativeRecord,
    value: string
  ) => {
    setOutsideSyriaRelatives((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    )
  }

  const addOutsideRelative = () => {
    setOutsideSyriaRelatives((prev) => [...prev, { ...emptyRelativeRecord }])
  }

  const removeOutsideRelative = (index: number) => {
    setOutsideSyriaRelatives((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const updatePrisonRecord = (
    index: number,
    field: keyof PrisonRecord,
    value: string
  ) => {
    setPrisonRecords((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    )
  }

  const addPrisonRecord = () => {
    setPrisonRecords((prev) => [...prev, { ...emptyPrisonRecord }])
  }

  const removePrisonRecord = (index: number) => {
    setPrisonRecords((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const updateTravelRecord = (
    index: number,
    field: keyof TravelRecord,
    value: string
  ) => {
    setTravelRecords((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    )
  }

  const addTravelRecord = () => {
    setTravelRecords((prev) => [...prev, { ...emptyTravelRecord }])
  }

  const removeTravelRecord = (index: number) => {
    setTravelRecords((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setSaving(true)
    setErrorMessage('')
    setSubmitMessage('')

    try {
      const supabase = createClient()

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser()

      if (userError || !user) {
        setErrorMessage('تعذر التحقق من المستخدم الحالي')
        setSaving(false)
        return
      }

      let uploadedImageUrl: string | null = null

      if (selectedImageFile) {
        const fileExt = selectedImageFile.name.split('.').pop() || 'jpg'
        const filePath = `${user.id}/${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}.${fileExt}`

        const { error: uploadError } = await supabase.storage
          .from('employees-affairs-images')
          .upload(filePath, selectedImageFile, {
            cacheControl: '3600',
            upsert: false,
          })

        if (uploadError) {
          setErrorMessage(`فشل رفع الصورة: ${uploadError.message}`)
          setSaving(false)
          return
        }

        const { data: publicUrlData } = supabase.storage
          .from('employees-affairs-images')
          .getPublicUrl(filePath)

        uploadedImageUrl = publicUrlData.publicUrl
      }

      const payload = {
        full_name: form.fullName || null,
        mother_name: form.motherName || null,
        national_number: form.nationalNumber || null,
        self_number: form.selfNumber || null,
        image_url: uploadedImageUrl,
        created_by: user.id,
        form_data: {
          form,
          battleRecords,
          factionWorkRecords,
          courseRecords,
          formerIsisRelatives,
          outsideSyriaRelatives,
          prisonRecords,
          travelRecords,
        },
      }

      const { error } = await supabase
        .from('employees_affairs_records')
        .insert(payload)

      if (error) {
        setErrorMessage(`فشل حفظ الاستمارة: ${error.message}`)
        setSaving(false)
        return
      }

      setSubmitMessage('تم حفظ استمارة شؤون العاملين بنجاح')
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'حدث خطأ غير متوقع أثناء الحفظ'
      )
    } finally {
      setSaving(false)
    }
  }


  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#1e3a5f]">شؤون العاملين</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
            إضافة بيانات جديدة
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            تم تجهيز جميع أقسام الاستمارة ضمن صفحة واحدة
          </p>
        </div>

        <Link
          href="/dashboard/employees-affairs"
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 text-sm font-semibold text-slate-500 transition hover:border-[#c59b2a]/45 hover:bg-white"
        >
          <ArrowRight className="h-4 w-4" />
          عودة
        </Link>
      </div>

      <div className="rounded-[28px] border border-slate-200 bg-gradient-to-l from-[#0f2742] via-[#123253] to-[#1c4b41] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
        <p className="text-sm leading-8 text-slate-500">
          هذه الصفحة تحتوي الآن على جميع أقسام استمارة شؤون العاملين:
          المعلومات الشخصية، التحصيل العلمي والمهني، الموجز العسكري، تفاصيل
          الخدمة الإلزامية والأقارب، وتفاصيل أخرى.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-[1.3fr_0.45fr]">
          <div className="space-y-6">
            <div className="rounded-[26px] border border-slate-200 bg-white/95 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur transition duration-300 hover:border-[#c59b2a]/35 hover:shadow-[0_20px_40px_rgba(30,58,95,0.08)]">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] text-white shadow-[0_12px_24px_rgba(30,58,95,0.18)] transition duration-300 hover:scale-[1.03]">
                  <UserRound className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    المعلومات الشخصية
                  </h3>
                  <p className="text-sm text-slate-500">
                    الهوية الأساسية، الولادة، العناوين، والسكن
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <InputField
                  label="الاسم الثلاثي"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="أدخل الاسم الثلاثي"
                />
                <InputField
                  label="اسم الأم"
                  name="motherName"
                  value={form.motherName}
                  onChange={handleChange}
                  placeholder="أدخل اسم الأم"
                />
                <InputField
                  label="الرقم الذاتي"
                  name="selfNumber"
                  value={form.selfNumber}
                  onChange={handleChange}
                  placeholder="أدخل الرقم الذاتي"
                />
                <InputField
                  label="الطول"
                  name="height"
                  value={form.height}
                  onChange={handleChange}
                  placeholder="مثال: 175 سم"
                />
                <InputField
                  label="الوزن"
                  name="weight"
                  value={form.weight}
                  onChange={handleChange}
                  placeholder="مثال: 75 كغ"
                />
                <SelectField
                  label="زمرة الدم"
                  name="bloodType"
                  value={form.bloodType}
                  onChange={handleChange}
                  options={['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']}
                />
                <InputField
                  label="الرقم الوطني"
                  name="nationalNumber"
                  value={form.nationalNumber}
                  onChange={handleChange}
                  placeholder="أدخل الرقم الوطني"
                />
                <div className="md:col-span-2 xl:col-span-2">
                  <TextareaField
                    label="العلامات المميزة"
                    name="distinctiveMarks"
                    value={form.distinctiveMarks}
                    onChange={handleChange}
                    placeholder="أدخل العلامات المميزة إن وجدت"
                    rows={3}
                  />
                </div>

                <InputField
                  label="مكان الولادة"
                  name="birthPlace"
                  value={form.birthPlace}
                  onChange={handleChange}
                  placeholder="أدخل مكان الولادة"
                />
                <InputField
                  label="تاريخ الولادة"
                  name="birthDate"
                  value={form.birthDate}
                  onChange={handleChange}
                  type="date"
                />
                <InputField
                  label="محافظة الولادة"
                  name="birthGovernorate"
                  value={form.birthGovernorate}
                  onChange={handleChange}
                  placeholder="أدخل المحافظة"
                />
                <InputField
                  label="مدينة الولادة"
                  name="birthCity"
                  value={form.birthCity}
                  onChange={handleChange}
                  placeholder="أدخل المدينة"
                />
                <div className="md:col-span-2 xl:col-span-3">
                  <TextareaField
                    label="عنوان الولادة"
                    name="birthAddress"
                    value={form.birthAddress}
                    onChange={handleChange}
                    placeholder="أدخل العنوان بالتفصيل"
                    rows={3}
                  />
                </div>

                <InputField
                  label="المحافظة الأصلية"
                  name="originalGovernorate"
                  value={form.originalGovernorate}
                  onChange={handleChange}
                  placeholder="أدخل المحافظة الأصلية"
                />
                <InputField
                  label="المدينة الأصلية"
                  name="originalCity"
                  value={form.originalCity}
                  onChange={handleChange}
                  placeholder="أدخل المدينة الأصلية"
                />
                <div className="md:col-span-2 xl:col-span-3">
                  <TextareaField
                    label="العنوان الأصلي"
                    name="originalAddress"
                    value={form.originalAddress}
                    onChange={handleChange}
                    placeholder="أدخل العنوان الأصلي"
                    rows={3}
                  />
                </div>

                <InputField
                  label="محافظة الإقامة الحالية"
                  name="currentGovernorate"
                  value={form.currentGovernorate}
                  onChange={handleChange}
                  placeholder="أدخل المحافظة الحالية"
                />
                <InputField
                  label="مدينة الإقامة الحالية"
                  name="currentCity"
                  value={form.currentCity}
                  onChange={handleChange}
                  placeholder="أدخل المدينة الحالية"
                />
                <div className="md:col-span-2 xl:col-span-3">
                  <TextareaField
                    label="عنوان الإقامة الحالية"
                    name="currentAddress"
                    value={form.currentAddress}
                    onChange={handleChange}
                    placeholder="أدخل عنوان الإقامة الحالية"
                    rows={3}
                  />
                </div>

                <SelectField
                  label="الوضع الاجتماعي"
                  name="maritalStatus"
                  value={form.maritalStatus}
                  onChange={handleChange}
                  options={['متزوج', 'أعزب']}
                />
                <InputField
                  label="عدد الزوجات"
                  name="wivesCount"
                  value={form.wivesCount}
                  onChange={handleChange}
                  placeholder="أدخل العدد"
                />
                <InputField
                  label="عدد الأبناء"
                  name="childrenCount"
                  value={form.childrenCount}
                  onChange={handleChange}
                  placeholder="أدخل العدد"
                />
                <InputField
                  label="عدد الذكور"
                  name="maleChildrenCount"
                  value={form.maleChildrenCount}
                  onChange={handleChange}
                  placeholder="أدخل العدد"
                />
                <InputField
                  label="عدد الإناث"
                  name="femaleChildrenCount"
                  value={form.femaleChildrenCount}
                  onChange={handleChange}
                  placeholder="أدخل العدد"
                />
                <SelectField
                  label="طبيعة السكن"
                  name="housingNature"
                  value={form.housingNature}
                  onChange={handleChange}
                  options={[
                    'ملك',
                    'عند والدي',
                    'عند الأقارب',
                    'مصادرات',
                    'مقر',
                    'إيجار',
                  ]}
                />

                {form.housingNature === 'إيجار' && (
                  <InputField
                    label="قيمة الإيجار"
                    name="rentValue"
                    value={form.rentValue}
                    onChange={handleChange}
                    placeholder="أدخل قيمة الإيجار"
                  />
                )}

                <SelectField
                  label="شكل السكن"
                  name="housingForm"
                  value={form.housingForm}
                  onChange={handleChange}
                  options={['بيت', 'خيمة', 'كتلة سكنية']}
                />

                <SelectField
                  label="هل تعاني من مرض مزمن أو إصابة؟"
                  name="hasChronicIllnessOrInjury"
                  value={form.hasChronicIllnessOrInjury}
                  onChange={handleChange}
                  options={['نعم', 'لا']}
                />

                {form.hasChronicIllnessOrInjury === 'نعم' && (
                  <SelectField
                    label="هل تعيق الإصابة عن العمل؟"
                    name="injuryAffectsWork"
                    value={form.injuryAffectsWork}
                    onChange={handleChange}
                    options={['نعم', 'لا']}
                  />
                )}
              </div>
            </div>

            <div className="rounded-[26px] border border-slate-200 bg-white/95 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur transition duration-300 hover:border-[#c59b2a]/35 hover:shadow-[0_20px_40px_rgba(30,58,95,0.08)]">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] text-white shadow-[0_12px_24px_rgba(30,58,95,0.18)] transition duration-300 hover:scale-[1.03]">
                  <BookOpenText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    التحصيل العلمي والمهني
                  </h3>
                  <p className="text-sm text-slate-500">
                    الدراسة، الشهادات، اللغات، والمهارات
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <SelectField
                  label="الواقع الحالي للدراسة"
                  name="currentStudyStatus"
                  value={form.currentStudyStatus}
                  onChange={handleChange}
                  options={['متوقف', 'منقطع جامعياً', 'متابع للدراسة', 'خريج']}
                />
                <InputField
                  label="المرحلة الدراسية"
                  name="studyStage"
                  value={form.studyStage}
                  onChange={handleChange}
                  placeholder="أدخل المرحلة الدراسية"
                />
                <InputField
                  label="الكلية أو المعهد"
                  name="collegeInstitute"
                  value={form.collegeInstitute}
                  onChange={handleChange}
                  placeholder="أدخل الكلية أو المعهد"
                />
                <InputField
                  label="القسم أو الاختصاص"
                  name="studyDepartment"
                  value={form.studyDepartment}
                  onChange={handleChange}
                  placeholder="أدخل القسم أو الاختصاص"
                />
                <InputField
                  label="السنة التي أتممتها"
                  name="completedStudyYear"
                  value={form.completedStudyYear}
                  onChange={handleChange}
                  placeholder="أدخل السنة"
                />
              </div>

              <div className="mt-6 border-t border-[#d4af37]/10 pt-6">
                <h4 className="mb-4 text-base font-bold text-slate-900">
                  الشهادات العلمية الحاصل عليها
                </h4>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  <InputField
                    label="نوع الشهادة"
                    name="certificateType"
                    value={form.certificateType}
                    onChange={handleChange}
                    placeholder="أدخل نوع الشهادة"
                  />
                  <InputField
                    label="الكلية أو المعهد"
                    name="certificateInstitute"
                    value={form.certificateInstitute}
                    onChange={handleChange}
                    placeholder="أدخل الجهة التعليمية"
                  />
                  <InputField
                    label="الاختصاص"
                    name="certificateSpecialization"
                    value={form.certificateSpecialization}
                    onChange={handleChange}
                    placeholder="أدخل الاختصاص"
                  />
                  <InputField
                    label="عام الحصول عليها"
                    name="certificateYear"
                    value={form.certificateYear}
                    onChange={handleChange}
                    placeholder="أدخل العام"
                  />
                  <InputField
                    label="المعدل بالنسبة المئوية"
                    name="certificateAverage"
                    value={form.certificateAverage}
                    onChange={handleChange}
                    placeholder="أدخل المعدل"
                  />
                  <SelectField
                    label="وجود الوثيقة"
                    name="certificateDocumentAvailable"
                    value={form.certificateDocumentAvailable}
                    onChange={handleChange}
                    options={['نعم', 'لا']}
                  />
                </div>
              </div>

              <div className="mt-6 border-t border-[#d4af37]/10 pt-6">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] text-white shadow-[0_12px_24px_rgba(30,58,95,0.18)] transition duration-300 hover:scale-[1.03]">
                    <Languages className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900">
                      اللغات والمهارات
                    </h4>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    <CheckboxField
                      label="الإنجليزية"
                      name="knowsEnglish"
                      checked={form.knowsEnglish}
                      onChange={handleCheckboxChange}
                    />
                    <CheckboxField
                      label="التركية"
                      name="knowsTurkish"
                      checked={form.knowsTurkish}
                      onChange={handleCheckboxChange}
                    />
                    <CheckboxField
                      label="الروسية"
                      name="knowsRussian"
                      checked={form.knowsRussian}
                      onChange={handleCheckboxChange}
                    />
                    <CheckboxField
                      label="الفرنسية"
                      name="knowsFrench"
                      checked={form.knowsFrench}
                      onChange={handleCheckboxChange}
                    />
                  </div>

                  <InputField
                    label="لغة أخرى"
                    name="otherLanguage"
                    value={form.otherLanguage}
                    onChange={handleChange}
                    placeholder="أدخل أي لغة أخرى"
                  />

                  <TextareaField
                    label="المهن أو المهارات التي تتقنها"
                    name="skillsSummary"
                    value={form.skillsSummary}
                    onChange={handleChange}
                    placeholder="أدخل الخبرات المدنية أو المهارات قبل وبعد الثورة"
                    rows={4}
                  />
                </div>
              </div>

              <div className="mt-6 border-t border-[#d4af37]/10 pt-6">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] text-white shadow-[0_12px_24px_rgba(30,58,95,0.18)] transition duration-300 hover:scale-[1.03]">
                    <BriefcaseBusiness className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900">
                      الخبرات المهنية
                    </h4>
                  </div>
                </div>

                <div className="grid gap-6 xl:grid-cols-2">
                  <div className="rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition duration-300 hover:border-[#c59b2a]/35">
                    <h4 className="mb-4 text-base font-bold text-slate-900">
                      قبل الثورة
                    </h4>

                    <div className="grid gap-4">
                      <InputField
                        label="العمل"
                        name="preRevolutionJob"
                        value={form.preRevolutionJob}
                        onChange={handleChange}
                        placeholder="أدخل طبيعة العمل"
                      />
                      <InputField
                        label="عدد سنوات الخبرة"
                        name="preRevolutionExperienceYears"
                        value={form.preRevolutionExperienceYears}
                        onChange={handleChange}
                        placeholder="أدخل عدد السنوات"
                      />
                      <InputField
                        label="مكان اكتساب الخبرة"
                        name="preRevolutionExperiencePlace"
                        value={form.preRevolutionExperiencePlace}
                        onChange={handleChange}
                        placeholder="أدخل المكان"
                      />
                      <InputField
                        label="التاريخ"
                        name="preRevolutionExperienceDate"
                        value={form.preRevolutionExperienceDate}
                        onChange={handleChange}
                        placeholder="أدخل التاريخ"
                      />
                    </div>
                  </div>

                  <div className="rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition duration-300 hover:border-[#c59b2a]/35">
                    <h4 className="mb-4 text-base font-bold text-slate-900">
                      بعد الثورة
                    </h4>

                    <div className="grid gap-4">
                      <InputField
                        label="العمل"
                        name="postRevolutionJob"
                        value={form.postRevolutionJob}
                        onChange={handleChange}
                        placeholder="أدخل طبيعة العمل"
                      />
                      <InputField
                        label="عدد سنوات الخبرة"
                        name="postRevolutionExperienceYears"
                        value={form.postRevolutionExperienceYears}
                        onChange={handleChange}
                        placeholder="أدخل عدد السنوات"
                      />
                      <InputField
                        label="مكان اكتساب الخبرة"
                        name="postRevolutionExperiencePlace"
                        value={form.postRevolutionExperiencePlace}
                        onChange={handleChange}
                        placeholder="أدخل المكان"
                      />
                      <InputField
                        label="التاريخ"
                        name="postRevolutionExperienceDate"
                        value={form.postRevolutionExperienceDate}
                        onChange={handleChange}
                        placeholder="أدخل التاريخ"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[26px] border border-slate-200 bg-white/95 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur transition duration-300 hover:border-[#c59b2a]/35 hover:shadow-[0_20px_40px_rgba(30,58,95,0.08)]">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] text-white shadow-[0_12px_24px_rgba(30,58,95,0.18)] transition duration-300 hover:scale-[1.03]">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    الموجز العسكري
                  </h3>
                  <p className="text-sm text-slate-500">
                    الخبرات العسكرية والمعارك والفصائل والدورات
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                <TextareaField
                  label="ما هي الأسلحة التي تجيد استخدامها؟"
                  name="weaponsUsed"
                  value={form.weaponsUsed}
                  onChange={handleChange}
                  placeholder="أدخل أنواع الأسلحة التي يجيد استخدامها"
                  rows={4}
                />

                <div className="grid gap-4 md:grid-cols-2">
                  <SelectField
                    label="هل شاركت بمعارك من قبل؟"
                    name="participatedInBattles"
                    value={form.participatedInBattles}
                    onChange={handleChange}
                    options={['نعم', 'لا']}
                  />

                  <SelectField
                    label="هل عملت مع أحد الفصائل العسكرية من قبل؟"
                    name="workedWithMilitaryFactions"
                    value={form.workedWithMilitaryFactions}
                    onChange={handleChange}
                    options={['نعم', 'لا']}
                  />
                </div>
              </div>

              {form.participatedInBattles === 'نعم' && (
                <div className="mt-6 rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition duration-300 hover:border-[#c59b2a]/35">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h4 className="text-base font-bold text-slate-900">
                      سجل المعارك السابقة
                    </h4>

                    <button
                      type="button"
                      onClick={addBattleRecord}
                      className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#c59b2a]/55 hover:text-[#1e3a5f] hover:shadow-[0_14px_28px_rgba(30,58,95,0.08)]"
                    >
                      <Plus className="h-4 w-4" />
                      إضافة معركة
                    </button>
                  </div>

                  <div className="space-y-4">
                    {battleRecords.map((record, index) => (
                      <div
                        key={`battle-${index}`}
                        className="rounded-[20px] border border-slate-200 bg-[#0d1a2b] p-4"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-bold text-slate-900">
                            المعركة {index + 1}
                          </p>

                          <button
                            type="button"
                            onClick={() => removeBattleRecord(index)}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-500/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                          <DynamicInput
                            label="مكان المعركة"
                            value={record.location}
                            onChange={(value) =>
                              updateBattleRecord(index, 'location', value)
                            }
                            placeholder="أدخل مكان المعركة"
                          />
                          <DynamicInput
                            label="اسم الفصيل"
                            value={record.factionName}
                            onChange={(value) =>
                              updateBattleRecord(index, 'factionName', value)
                            }
                            placeholder="أدخل اسم الفصيل"
                          />
                          <DynamicInput
                            label="ماذا كان عملك فيها"
                            value={record.role}
                            onChange={(value) =>
                              updateBattleRecord(index, 'role', value)
                            }
                            placeholder="أدخل طبيعة العمل"
                          />
                          <DynamicInput
                            label="التاريخ"
                            type="date"
                            value={record.date}
                            onChange={(value) =>
                              updateBattleRecord(index, 'date', value)
                            }
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {form.workedWithMilitaryFactions === 'نعم' && (
                <div className="mt-6 rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition duration-300 hover:border-[#c59b2a]/35">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h4 className="text-base font-bold text-slate-900">
                      العمل مع الفصائل العسكرية
                    </h4>

                    <button
                      type="button"
                      onClick={addFactionWorkRecord}
                      className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#c59b2a]/55 hover:text-[#1e3a5f] hover:shadow-[0_14px_28px_rgba(30,58,95,0.08)]"
                    >
                      <Plus className="h-4 w-4" />
                      إضافة سجل
                    </button>
                  </div>

                  <div className="space-y-4">
                    {factionWorkRecords.map((record, index) => (
                      <div
                        key={`faction-${index}`}
                        className="rounded-[20px] border border-slate-200 bg-[#0d1a2b] p-4"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-bold text-slate-900">
                            السجل {index + 1}
                          </p>

                          <button
                            type="button"
                            onClick={() => removeFactionWorkRecord(index)}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-500/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                          <DynamicInput
                            label="اسم الفصيل"
                            value={record.factionName}
                            onChange={(value) =>
                              updateFactionWorkRecord(index, 'factionName', value)
                            }
                            placeholder="أدخل اسم الفصيل"
                          />
                          <DynamicInput
                            label="المسؤول المباشر"
                            value={record.directSupervisor}
                            onChange={(value) =>
                              updateFactionWorkRecord(
                                index,
                                'directSupervisor',
                                value
                              )
                            }
                            placeholder="أدخل اسم المسؤول المباشر"
                          />
                          <DynamicInput
                            label="طبيعة العمل"
                            value={record.workNature}
                            onChange={(value) =>
                              updateFactionWorkRecord(index, 'workNature', value)
                            }
                            placeholder="أدخل طبيعة العمل"
                          />
                          <DynamicInput
                            label="مدة العمل معه"
                            value={record.duration}
                            onChange={(value) =>
                              updateFactionWorkRecord(index, 'duration', value)
                            }
                            placeholder="أدخل مدة العمل"
                          />
                          <DynamicInput
                            label="الدورات الخاضع لها معه"
                            value={record.coursesWithFaction}
                            onChange={(value) =>
                              updateFactionWorkRecord(
                                index,
                                'coursesWithFaction',
                                value
                              )
                            }
                            placeholder="أدخل الدورات"
                          />
                          <DynamicInput
                            label="أماكن ومدة الرباط"
                            value={record.stationPlacesDuration}
                            onChange={(value) =>
                              updateFactionWorkRecord(
                                index,
                                'stationPlacesDuration',
                                value
                              )
                            }
                            placeholder="أدخل أماكن ومدة الرباط"
                          />
                          <div className="md:col-span-2 xl:col-span-3">
                            <DynamicInput
                              label="تاريخ وسبب الترك"
                              value={record.leaveDateReason}
                              onChange={(value) =>
                                updateFactionWorkRecord(
                                  index,
                                  'leaveDateReason',
                                  value
                                )
                              }
                              placeholder="أدخل تاريخ وسبب الترك"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition duration-300 hover:border-[#c59b2a]/35">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h4 className="text-base font-bold text-slate-900">
                    الدورات التي خضعت لها
                  </h4>

                  <button
                    type="button"
                    onClick={addCourseRecord}
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#c59b2a]/55 hover:text-[#1e3a5f] hover:shadow-[0_14px_28px_rgba(30,58,95,0.08)]"
                  >
                    <Plus className="h-4 w-4" />
                    إضافة دورة
                  </button>
                </div>

                <div className="space-y-4">
                  {courseRecords.map((record, index) => (
                    <div
                      key={`course-${index}`}
                      className="rounded-[20px] border border-slate-200 bg-[#0d1a2b] p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <p className="text-sm font-bold text-slate-900">
                          الدورة {index + 1}
                        </p>

                        <button
                          type="button"
                          onClick={() => removeCourseRecord(index)}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-500/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        <DynamicInput
                          label="نوع الدورة"
                          value={record.courseType}
                          onChange={(value) =>
                            updateCourseRecord(index, 'courseType', value)
                          }
                          placeholder="شرعية / عسكرية / إدارية..."
                        />
                        <DynamicInput
                          label="اسم الدورة"
                          value={record.courseName}
                          onChange={(value) =>
                            updateCourseRecord(index, 'courseName', value)
                          }
                          placeholder="أدخل اسم الدورة"
                        />
                        <DynamicInput
                          label="المكان"
                          value={record.place}
                          onChange={(value) =>
                            updateCourseRecord(index, 'place', value)
                          }
                          placeholder="أدخل المكان"
                        />
                        <DynamicInput
                          label="المدة"
                          value={record.duration}
                          onChange={(value) =>
                            updateCourseRecord(index, 'duration', value)
                          }
                          placeholder="أدخل المدة"
                        />
                        <DynamicInput
                          label="الجهة المشرفة"
                          value={record.supervisingEntity}
                          onChange={(value) =>
                            updateCourseRecord(index, 'supervisingEntity', value)
                          }
                          placeholder="أدخل الجهة المشرفة"
                        />
                        <DynamicInput
                          label="المسؤول عنها"
                          value={record.responsiblePerson}
                          onChange={(value) =>
                            updateCourseRecord(index, 'responsiblePerson', value)
                          }
                          placeholder="أدخل اسم المسؤول"
                        />
                        <DynamicInput
                          label="المعدل"
                          value={record.grade}
                          onChange={(value) =>
                            updateCourseRecord(index, 'grade', value)
                          }
                          placeholder="أدخل المعدل"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[26px] border border-slate-200 bg-white/95 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur transition duration-300 hover:border-[#c59b2a]/35 hover:shadow-[0_20px_40px_rgba(30,58,95,0.08)]">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] text-white shadow-[0_12px_24px_rgba(30,58,95,0.18)] transition duration-300 hover:scale-[1.03]">
                  <BriefcaseBusiness className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    تفاصيل الخدمة الإلزامية والأقارب
                  </h3>
                  <p className="text-sm text-slate-500">
                    الوظائف السابقة، الخدمة السابقة، الأقارب، والسجن السابق
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition duration-300 hover:border-[#c59b2a]/35">
                  <h4 className="mb-4 text-base font-bold text-slate-900">
                    العمل في مناطق النظام البائد
                  </h4>

                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    <SelectField
                      label="هل عملت بوظيفة في مناطق النظام البائد؟"
                      name="workedInOldRegimeJob"
                      value={form.workedInOldRegimeJob}
                      onChange={handleChange}
                      options={['نعم', 'لا']}
                    />

                    {form.workedInOldRegimeJob === 'نعم' && (
                      <>
                        <InputField
                          label="مدة العمل"
                          name="oldRegimeJobDuration"
                          value={form.oldRegimeJobDuration}
                          onChange={handleChange}
                          placeholder="أدخل مدة العمل"
                        />
                        <InputField
                          label="طبيعة العمل"
                          name="oldRegimeJobNature"
                          value={form.oldRegimeJobNature}
                          onChange={handleChange}
                          placeholder="أدخل طبيعة العمل"
                        />
                        <InputField
                          label="تاريخ ترك الوظيفة"
                          type="date"
                          name="oldRegimeJobLeaveDate"
                          value={form.oldRegimeJobLeaveDate}
                          onChange={handleChange}
                        />
                        <div className="md:col-span-2 xl:col-span-2">
                          <InputField
                            label="سبب ترك الوظيفة"
                            name="oldRegimeJobLeaveReason"
                            value={form.oldRegimeJobLeaveReason}
                            onChange={handleChange}
                            placeholder="أدخل سبب ترك الوظيفة"
                          />
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition duration-300 hover:border-[#c59b2a]/35">
                  <h4 className="mb-4 text-base font-bold text-slate-900">
                    الخدمة السابقة في جيش أو مؤسسات النظام البائد
                  </h4>

                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    <SelectField
                      label="هل عملت في جيش النظام البائد أو أحد المؤسسات الأمنية؟"
                      name="workedInOldRegimeMilitary"
                      value={form.workedInOldRegimeMilitary}
                      onChange={handleChange}
                      options={['نعم', 'لا']}
                    />

                    {form.workedInOldRegimeMilitary === 'نعم' && (
                      <>
                        <SelectField
                          label="نوع الخدمة"
                          name="oldRegimeMilitaryServiceType"
                          value={form.oldRegimeMilitaryServiceType}
                          onChange={handleChange}
                          options={['تطوع', 'إلزامي']}
                        />
                        <InputField
                          label="المدة"
                          name="oldRegimeMilitaryDuration"
                          value={form.oldRegimeMilitaryDuration}
                          onChange={handleChange}
                          placeholder="أدخل المدة"
                        />
                        <InputField
                          label="مكان الخدمة"
                          name="oldRegimeMilitaryPlace"
                          value={form.oldRegimeMilitaryPlace}
                          onChange={handleChange}
                          placeholder="أدخل مكان الخدمة"
                        />
                        <InputField
                          label="الاختصاص"
                          name="oldRegimeMilitarySpecialization"
                          value={form.oldRegimeMilitarySpecialization}
                          onChange={handleChange}
                          placeholder="أدخل الاختصاص"
                        />
                        <InputField
                          label="الرتبة"
                          name="oldRegimeMilitaryRank"
                          value={form.oldRegimeMilitaryRank}
                          onChange={handleChange}
                          placeholder="أدخل الرتبة"
                        />
                        <InputField
                          label="الانتقال ضمن الخدمة"
                          name="oldRegimeMilitaryTransfer"
                          value={form.oldRegimeMilitaryTransfer}
                          onChange={handleChange}
                          placeholder="أدخل تفاصيل الانتقال"
                        />
                        <SelectField
                          label="نهاية الخدمة"
                          name="oldRegimeMilitaryEndType"
                          value={form.oldRegimeMilitaryEndType}
                          onChange={handleChange}
                          options={['انشقاق', 'تسريح']}
                        />
                        <InputField
                          label="تاريخ نهاية الخدمة"
                          type="date"
                          name="oldRegimeMilitaryEndDate"
                          value={form.oldRegimeMilitaryEndDate}
                          onChange={handleChange}
                        />
                      </>
                    )}
                  </div>
                </div>

                <div className="rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition duration-300 hover:border-[#c59b2a]/35">
                  <h4 className="mb-4 text-base font-bold text-slate-900">
                    أقارب ينتمون لتنظيم الدولة سابقًا
                  </h4>

                  <div className="grid gap-4">
                    <SelectField
                      label="هل لك أقارب ينتمون لتنظيم الدولة سابقًا؟"
                      name="hasFormerIsisRelatives"
                      value={form.hasFormerIsisRelatives}
                      onChange={handleChange}
                      options={['نعم', 'لا']}
                    />

                    {form.hasFormerIsisRelatives === 'نعم' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold text-slate-900">
                            سجلات الأقارب
                          </p>
                          <button
                            type="button"
                            onClick={addFormerIsisRelative}
                            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#c59b2a]/55 hover:text-[#1e3a5f] hover:shadow-[0_14px_28px_rgba(30,58,95,0.08)]"
                          >
                            <Plus className="h-4 w-4" />
                            إضافة قريب
                          </button>
                        </div>

                        {formerIsisRelatives.map((record, index) => (
                          <div
                            key={`isis-relative-${index}`}
                            className="rounded-[20px] border border-slate-200 bg-[#0d1a2b] p-4"
                          >
                            <div className="mb-4 flex items-center justify-between">
                              <p className="text-sm font-bold text-slate-900">
                                القريب {index + 1}
                              </p>
                              <button
                                type="button"
                                onClick={() => removeFormerIsisRelative(index)}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-500/20"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                              <DynamicInput
                                label="اسم الشخص"
                                value={record.name}
                                onChange={(value) =>
                                  updateFormerIsisRelative(index, 'name', value)
                                }
                                placeholder="أدخل الاسم"
                              />
                              <DynamicInput
                                label="صلة القرابة"
                                value={record.relationship}
                                onChange={(value) =>
                                  updateFormerIsisRelative(
                                    index,
                                    'relationship',
                                    value
                                  )
                                }
                                placeholder="أدخل صلة القرابة"
                              />
                              <DynamicInput
                                label="مكان تواجده"
                                value={record.location}
                                onChange={(value) =>
                                  updateFormerIsisRelative(
                                    index,
                                    'location',
                                    value
                                  )
                                }
                                placeholder="أدخل مكان التواجد"
                              />
                              <DynamicInput
                                label="هل لك تواصل معه؟"
                                value={record.hasContact}
                                onChange={(value) =>
                                  updateFormerIsisRelative(
                                    index,
                                    'hasContact',
                                    value
                                  )
                                }
                                placeholder="نعم / لا"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition duration-300 hover:border-[#c59b2a]/35">
                  <h4 className="mb-4 text-base font-bold text-slate-900">
                    أقارب خارج سوريا
                  </h4>

                  <div className="grid gap-4">
                    <SelectField
                      label="هل لك أقارب خارج سوريا؟"
                      name="hasRelativesOutsideSyria"
                      value={form.hasRelativesOutsideSyria}
                      onChange={handleChange}
                      options={['نعم', 'لا']}
                    />

                    {form.hasRelativesOutsideSyria === 'نعم' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold text-slate-900">
                            سجلات الأقارب خارج سوريا
                          </p>
                          <button
                            type="button"
                            onClick={addOutsideRelative}
                            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#c59b2a]/55 hover:text-[#1e3a5f] hover:shadow-[0_14px_28px_rgba(30,58,95,0.08)]"
                          >
                            <Plus className="h-4 w-4" />
                            إضافة قريب
                          </button>
                        </div>

                        {outsideSyriaRelatives.map((record, index) => (
                          <div
                            key={`outside-relative-${index}`}
                            className="rounded-[20px] border border-slate-200 bg-[#0d1a2b] p-4"
                          >
                            <div className="mb-4 flex items-center justify-between">
                              <p className="text-sm font-bold text-slate-900">
                                القريب {index + 1}
                              </p>
                              <button
                                type="button"
                                onClick={() => removeOutsideRelative(index)}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-500/20"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                              <DynamicInput
                                label="اسم الشخص"
                                value={record.name}
                                onChange={(value) =>
                                  updateOutsideRelative(index, 'name', value)
                                }
                                placeholder="أدخل الاسم"
                              />
                              <DynamicInput
                                label="صلة القرابة"
                                value={record.relationship}
                                onChange={(value) =>
                                  updateOutsideRelative(
                                    index,
                                    'relationship',
                                    value
                                  )
                                }
                                placeholder="أدخل صلة القرابة"
                              />
                              <DynamicInput
                                label="مكان تواجده"
                                value={record.location}
                                onChange={(value) =>
                                  updateOutsideRelative(index, 'location', value)
                                }
                                placeholder="أدخل مكان التواجد"
                              />
                              <DynamicInput
                                label="هل لك تواصل معه؟"
                                value={record.hasContact}
                                onChange={(value) =>
                                  updateOutsideRelative(
                                    index,
                                    'hasContact',
                                    value
                                  )
                                }
                                placeholder="نعم / لا"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition duration-300 hover:border-[#c59b2a]/35">
                  <h4 className="mb-4 text-base font-bold text-slate-900">
                    السجن السابق
                  </h4>

                  <div className="grid gap-4">
                    <SelectField
                      label="هل تم سجنك سابقًا؟"
                      name="wasImprisonedBefore"
                      value={form.wasImprisonedBefore}
                      onChange={handleChange}
                      options={['نعم', 'لا']}
                    />

                    {form.wasImprisonedBefore === 'نعم' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold text-slate-900">
                            سجلات السجن
                          </p>
                          <button
                            type="button"
                            onClick={addPrisonRecord}
                            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#c59b2a]/55 hover:text-[#1e3a5f] hover:shadow-[0_14px_28px_rgba(30,58,95,0.08)]"
                          >
                            <Plus className="h-4 w-4" />
                            إضافة سجل
                          </button>
                        </div>

                        {prisonRecords.map((record, index) => (
                          <div
                            key={`prison-${index}`}
                            className="rounded-[20px] border border-slate-200 bg-[#0d1a2b] p-4"
                          >
                            <div className="mb-4 flex items-center justify-between">
                              <p className="text-sm font-bold text-slate-900">
                                السجل {index + 1}
                              </p>
                              <button
                                type="button"
                                onClick={() => removePrisonRecord(index)}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-500/20"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                              <DynamicInput
                                label="السبب"
                                value={record.reason}
                                onChange={(value) =>
                                  updatePrisonRecord(index, 'reason', value)
                                }
                                placeholder="أدخل السبب"
                              />
                              <DynamicInput
                                label="الجهة"
                                value={record.authority}
                                onChange={(value) =>
                                  updatePrisonRecord(index, 'authority', value)
                                }
                                placeholder="أدخل الجهة"
                              />
                              <DynamicInput
                                label="المدة"
                                value={record.duration}
                                onChange={(value) =>
                                  updatePrisonRecord(index, 'duration', value)
                                }
                                placeholder="أدخل المدة"
                              />
                              <DynamicInput
                                label="المكان"
                                value={record.location}
                                onChange={(value) =>
                                  updatePrisonRecord(index, 'location', value)
                                }
                                placeholder="أدخل المكان"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[26px] border border-slate-200 bg-white/95 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur transition duration-300 hover:border-[#c59b2a]/35 hover:shadow-[0_20px_40px_rgba(30,58,95,0.08)]">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] text-white shadow-[0_12px_24px_rgba(30,58,95,0.18)] transition duration-300 hover:scale-[1.03]">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">تفاصيل أخرى</h3>
                  <p className="text-sm text-slate-500">
                    السفر، التواصل، موجز الحياة، والتواقيع
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition duration-300 hover:border-[#c59b2a]/35">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h4 className="text-base font-bold text-slate-900">
                      الأماكن التي سافرت إليها
                    </h4>

                    <button
                      type="button"
                      onClick={addTravelRecord}
                      className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#c59b2a]/55 hover:text-[#1e3a5f] hover:shadow-[0_14px_28px_rgba(30,58,95,0.08)]"
                    >
                      <Plus className="h-4 w-4" />
                      إضافة سجل سفر
                    </button>
                  </div>

                  <div className="space-y-4">
                    {travelRecords.map((record, index) => (
                      <div
                        key={`travel-${index}`}
                        className="rounded-[20px] border border-slate-200 bg-[#0d1a2b] p-4"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-bold text-slate-900">
                            السفر {index + 1}
                          </p>

                          <button
                            type="button"
                            onClick={() => removeTravelRecord(index)}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-500/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                          <DynamicInput
                            label="مكان السفر"
                            value={record.place}
                            onChange={(value) =>
                              updateTravelRecord(index, 'place', value)
                            }
                            placeholder="أدخل مكان السفر"
                          />
                          <DynamicInput
                            label="سبب السفر"
                            value={record.reason}
                            onChange={(value) =>
                              updateTravelRecord(index, 'reason', value)
                            }
                            placeholder="أدخل سبب السفر"
                          />
                          <DynamicInput
                            label="المدة"
                            value={record.duration}
                            onChange={(value) =>
                              updateTravelRecord(index, 'duration', value)
                            }
                            placeholder="أدخل المدة"
                          />
                          <DynamicInput
                            label="التاريخ"
                            type="date"
                            value={record.date}
                            onChange={(value) =>
                              updateTravelRecord(index, 'date', value)
                            }
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <InputField
                  label="طريقة التواصل معك"
                  name="communicationMethod"
                  value={form.communicationMethod}
                  onChange={handleChange}
                  placeholder="أدخل وسيلة التواصل"
                />

                <TextareaField
                  label="موجز عن حياتك"
                  name="lifeSummary"
                  value={form.lifeSummary}
                  onChange={handleChange}
                  placeholder="أدخل موجزًا عن الحياة"
                  rows={6}
                />

                <TextareaField
                  label="اسم وملاحظات منظم الاستمارة"
                  name="formOrganizerNotes"
                  value={form.formOrganizerNotes}
                  onChange={handleChange}
                  placeholder="أدخل الاسم والملاحظات"
                  rows={4}
                />

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  <InputField
                    label="اسم مسؤول الجهة"
                    name="authorityManagerName"
                    value={form.authorityManagerName}
                    onChange={handleChange}
                    placeholder="أدخل الاسم"
                  />
                  <InputField
                    label="توقيع مسؤول الجهة"
                    name="authorityManagerSignature"
                    value={form.authorityManagerSignature}
                    onChange={handleChange}
                    placeholder="أدخل التوقيع أو الوصف"
                  />
                  <InputField
                    label="اسم صاحب الاستمارة وتوقيعه"
                    name="applicantNameSignature"
                    value={form.applicantNameSignature}
                    onChange={handleChange}
                    placeholder="أدخل الاسم والتوقيع"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[26px] border border-slate-200 bg-white/95 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur transition duration-300 hover:border-[#c59b2a]/35 hover:shadow-[0_20px_40px_rgba(30,58,95,0.08)]">
              <h3 className="mb-4 text-lg font-bold text-slate-900">
                الصورة الشخصية
              </h3>

              <div className="rounded-[24px] border border-dashed border-[#d4af37]/25 bg-white p-4">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-52 w-full items-center justify-center overflow-hidden rounded-[22px] border border-slate-200 bg-[#0d1a2b]">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="معاينة الصورة"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="text-center text-slate-500">
                        <ImagePlus className="mx-auto mb-3 h-10 w-10 text-[#1e3a5f]" />
                        <p className="text-sm">لا توجد صورة مرفوعة</p>
                      </div>
                    )}
                  </div>
                </div>

                <label className="block cursor-pointer rounded-2xl border border-[#1e3a5f]/15 bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] px-4 py-3 text-center text-sm font-bold text-white shadow-[0_14px_28px_rgba(30,58,95,0.16)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(15,118,110,0.18)] hover:border-[#c59b2a]/45">
                  إدراج صورة
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-[26px] border border-[#9fd8b5]/15 bg-white/95 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
              <h3 className="mb-3 text-lg font-bold text-slate-900">
                ملاحظات هذه المرحلة
              </h3>
              <p className="text-sm leading-8 text-slate-500">
                تم الآن تجهيز النموذج كاملًا ضمن ملف واحد بدون استيراد مكونات
                إضافية.
              </p>
              <p className="mt-3 text-sm leading-8 text-slate-500">
                الحفظ أصبح مربوطًا بقاعدة البيانات.
                <span className="mx-1 font-bold text-slate-900">
                  الصورة ستحتاج Bucket في Supabase Storage باسم employees-affairs-images
                </span>
                حتى يتم رفعها وحفظ رابطها بشكل صحيح.
              </p>
            </div>
          </div>
        </div>

        {errorMessage && (
          <div className="rounded-[22px] border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
            {errorMessage}
          </div>
        )}

        {submitMessage && (
          <div className="rounded-[22px] border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-slate-700">
            {submitMessage}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/25 bg-gradient-to-l from-[#1e3a5f] to-[#0f766e] px-5 py-3 text-sm font-bold text-slate-900 transition hover:border-[#c59b2a]/45 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Save className="h-4 w-4" />
            {saving ? 'جارٍ حفظ الاستمارة...' : 'حفظ الاستمارة'}
          </button>

          <button
            type="button"
            className="rounded-2xl border border-slate-200 bg-white/95 px-5 py-3 text-sm font-semibold text-slate-500 transition hover:border-[#c59b2a]/45 hover:bg-white"
          >
            الانتقال لاحقًا إلى عرض السجلات
          </button>
        </div>
      </form>
    </section>
  )
}