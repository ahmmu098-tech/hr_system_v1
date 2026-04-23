/* eslint-disable @next/next/no-img-element */
'use client'

import Link from 'next/link'
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '../../../../../../lib/supabase/client'
import {
  ArrowRight,
  ImagePlus,
  Plus,
  Save,
  Trash2,
} from 'lucide-react'

type EmployeeAffairsRecord = {
  id: string
  full_name: string | null
  mother_name: string | null
  national_number: string | null
  self_number: string | null
  image_url: string | null
  form_data: {
    form?: Record<string, unknown>
    battleRecords?: BattleRecord[]
    factionWorkRecords?: FactionWorkRecord[]
    courseRecords?: CourseRecord[]
    formerIsisRelatives?: RelativeRecord[]
    outsideSyriaRelatives?: RelativeRecord[]
    prisonRecords?: PrisonRecord[]
    travelRecords?: TravelRecord[]
  } | null
}

type EditFormState = {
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

const initialForm: EditFormState = {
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

function stringValue(value: unknown) {
  if (value === null || value === undefined) return ''
  return String(value)
}

async function uploadEmployeeImage(file: File) {
  const supabase = createClient()

  const fileExt = file.name.split('.').pop() || 'jpg'
  const fileName = `employees-affairs/${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}.${fileExt}`

  const { error: uploadError } = await supabase.storage
    .from('employees-affairs-images')
    .upload(fileName, file, {
      upsert: false,
    })

  if (uploadError) {
    throw new Error(uploadError.message)
  }

  const { data } = supabase.storage
    .from('employees-affairs-images')
    .getPublicUrl(fileName)

  return data.publicUrl
}

function InputField({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  label: string
  name: keyof EditFormState
  value: string
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[#e8efe9]">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-[#d4af37]/20 bg-[#11233a] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#d8e6dc]/50 focus:border-[#9fd8b5]/45 focus:bg-[#15304e]"
      />
    </div>
  )
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
}: {
  label: string
  name: keyof EditFormState
  value: string
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void
  options: string[]
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[#e8efe9]">
        {label}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-2xl border border-[#d4af37]/20 bg-[#11233a] px-4 py-3 text-sm text-white outline-none transition focus:border-[#9fd8b5]/45 focus:bg-[#15304e]"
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

function TextareaField({
  label,
  name,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  label: string
  name: keyof EditFormState
  value: string
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void
  placeholder?: string
  rows?: number
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[#e8efe9]">
        {label}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-2xl border border-[#d4af37]/20 bg-[#11233a] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#d8e6dc]/50 focus:border-[#9fd8b5]/45 focus:bg-[#15304e]"
      />
    </div>
  )
}

function DynamicInput({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[#e8efe9]">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-[#d4af37]/20 bg-[#11233a] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#d8e6dc]/50 focus:border-[#9fd8b5]/45 focus:bg-[#15304e]"
      />
    </div>
  )
}

export default function EditEmployeeAffairsRecordPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const id = params?.id

  const [record, setRecord] = useState<EmployeeAffairsRecord | null>(null)
  const [form, setForm] = useState<EditFormState>(initialForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [submitMessage, setSubmitMessage] = useState('')
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState('')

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

  const today = new Date()
  const gregorianDate = formatGregorianDate(today)
  const hijriDate = formatHijriDate(today)

  useEffect(() => {
    const fetchRecord = async () => {
      try {
        setLoading(true)
        setErrorMessage('')

        const supabase = createClient()

        const { data, error } = await supabase
          .from('employees_affairs_records')
          .select(
            'id, full_name, mother_name, national_number, self_number, image_url, form_data'
          )
          .eq('id', id)
          .single()

        if (error) {
          setErrorMessage(error.message)
          setRecord(null)
          return
        }

        const currentRecord = data as EmployeeAffairsRecord
        const loadedForm = (currentRecord.form_data?.form ?? {}) as Record<
          string,
          unknown
        >

        setRecord(currentRecord)
        setImagePreview(currentRecord.image_url ?? '')

        setForm({
          fullName: stringValue(loadedForm.fullName ?? currentRecord.full_name),
          motherName: stringValue(
            loadedForm.motherName ?? currentRecord.mother_name
          ),
          selfNumber: stringValue(
            loadedForm.selfNumber ?? currentRecord.self_number
          ),
          height: stringValue(loadedForm.height),
          weight: stringValue(loadedForm.weight),
          bloodType: stringValue(loadedForm.bloodType),
          distinctiveMarks: stringValue(loadedForm.distinctiveMarks),
          nationalNumber: stringValue(
            loadedForm.nationalNumber ?? currentRecord.national_number
          ),

          birthPlace: stringValue(loadedForm.birthPlace),
          birthDate: stringValue(loadedForm.birthDate),
          birthGovernorate: stringValue(loadedForm.birthGovernorate),
          birthCity: stringValue(loadedForm.birthCity),
          birthAddress: stringValue(loadedForm.birthAddress),

          originalGovernorate: stringValue(loadedForm.originalGovernorate),
          originalCity: stringValue(loadedForm.originalCity),
          originalAddress: stringValue(loadedForm.originalAddress),

          currentGovernorate: stringValue(loadedForm.currentGovernorate),
          currentCity: stringValue(loadedForm.currentCity),
          currentAddress: stringValue(loadedForm.currentAddress),

          maritalStatus: stringValue(loadedForm.maritalStatus),
          wivesCount: stringValue(loadedForm.wivesCount),
          childrenCount: stringValue(loadedForm.childrenCount),
          maleChildrenCount: stringValue(loadedForm.maleChildrenCount),
          femaleChildrenCount: stringValue(loadedForm.femaleChildrenCount),

          housingNature: stringValue(loadedForm.housingNature),
          rentValue: stringValue(loadedForm.rentValue),
          housingForm: stringValue(loadedForm.housingForm),

          hasChronicIllnessOrInjury: stringValue(
            loadedForm.hasChronicIllnessOrInjury
          ),
          injuryAffectsWork: stringValue(loadedForm.injuryAffectsWork),

          currentStudyStatus: stringValue(loadedForm.currentStudyStatus),
          studyStage: stringValue(loadedForm.studyStage),
          collegeInstitute: stringValue(loadedForm.collegeInstitute),
          studyDepartment: stringValue(loadedForm.studyDepartment),
          completedStudyYear: stringValue(loadedForm.completedStudyYear),

          certificateType: stringValue(loadedForm.certificateType),
          certificateInstitute: stringValue(loadedForm.certificateInstitute),
          certificateSpecialization: stringValue(
            loadedForm.certificateSpecialization
          ),
          certificateYear: stringValue(loadedForm.certificateYear),
          certificateAverage: stringValue(loadedForm.certificateAverage),
          certificateDocumentAvailable: stringValue(
            loadedForm.certificateDocumentAvailable
          ),

          otherLanguage: stringValue(loadedForm.otherLanguage),
          skillsSummary: stringValue(loadedForm.skillsSummary),

          preRevolutionJob: stringValue(loadedForm.preRevolutionJob),
          preRevolutionExperienceYears: stringValue(
            loadedForm.preRevolutionExperienceYears
          ),
          preRevolutionExperiencePlace: stringValue(
            loadedForm.preRevolutionExperiencePlace
          ),
          preRevolutionExperienceDate: stringValue(
            loadedForm.preRevolutionExperienceDate
          ),

          postRevolutionJob: stringValue(loadedForm.postRevolutionJob),
          postRevolutionExperienceYears: stringValue(
            loadedForm.postRevolutionExperienceYears
          ),
          postRevolutionExperiencePlace: stringValue(
            loadedForm.postRevolutionExperiencePlace
          ),
          postRevolutionExperienceDate: stringValue(
            loadedForm.postRevolutionExperienceDate
          ),

          weaponsUsed: stringValue(loadedForm.weaponsUsed),
          participatedInBattles: stringValue(loadedForm.participatedInBattles),
          workedWithMilitaryFactions: stringValue(
            loadedForm.workedWithMilitaryFactions
          ),

          workedInOldRegimeJob: stringValue(loadedForm.workedInOldRegimeJob),
          oldRegimeJobDuration: stringValue(loadedForm.oldRegimeJobDuration),
          oldRegimeJobNature: stringValue(loadedForm.oldRegimeJobNature),
          oldRegimeJobLeaveDate: stringValue(loadedForm.oldRegimeJobLeaveDate),
          oldRegimeJobLeaveReason: stringValue(
            loadedForm.oldRegimeJobLeaveReason
          ),

          workedInOldRegimeMilitary: stringValue(
            loadedForm.workedInOldRegimeMilitary
          ),
          oldRegimeMilitaryServiceType: stringValue(
            loadedForm.oldRegimeMilitaryServiceType
          ),
          oldRegimeMilitaryDuration: stringValue(
            loadedForm.oldRegimeMilitaryDuration
          ),
          oldRegimeMilitaryPlace: stringValue(loadedForm.oldRegimeMilitaryPlace),
          oldRegimeMilitarySpecialization: stringValue(
            loadedForm.oldRegimeMilitarySpecialization
          ),
          oldRegimeMilitaryRank: stringValue(loadedForm.oldRegimeMilitaryRank),
          oldRegimeMilitaryTransfer: stringValue(
            loadedForm.oldRegimeMilitaryTransfer
          ),
          oldRegimeMilitaryEndType: stringValue(
            loadedForm.oldRegimeMilitaryEndType
          ),
          oldRegimeMilitaryEndDate: stringValue(
            loadedForm.oldRegimeMilitaryEndDate
          ),

          hasFormerIsisRelatives: stringValue(loadedForm.hasFormerIsisRelatives),
          hasRelativesOutsideSyria: stringValue(
            loadedForm.hasRelativesOutsideSyria
          ),
          wasImprisonedBefore: stringValue(loadedForm.wasImprisonedBefore),

          communicationMethod: stringValue(loadedForm.communicationMethod),
          lifeSummary: stringValue(loadedForm.lifeSummary),
          formOrganizerNotes: stringValue(loadedForm.formOrganizerNotes),
          authorityManagerName: stringValue(loadedForm.authorityManagerName),
          authorityManagerSignature: stringValue(
            loadedForm.authorityManagerSignature
          ),
          applicantNameSignature: stringValue(
            loadedForm.applicantNameSignature
          ),
        })

        setBattleRecords(
          currentRecord.form_data?.battleRecords?.length
            ? currentRecord.form_data.battleRecords
            : [{ ...emptyBattleRecord }]
        )
        setFactionWorkRecords(
          currentRecord.form_data?.factionWorkRecords?.length
            ? currentRecord.form_data.factionWorkRecords
            : [{ ...emptyFactionWorkRecord }]
        )
        setCourseRecords(
          currentRecord.form_data?.courseRecords?.length
            ? currentRecord.form_data.courseRecords
            : [{ ...emptyCourseRecord }]
        )
        setFormerIsisRelatives(
          currentRecord.form_data?.formerIsisRelatives?.length
            ? currentRecord.form_data.formerIsisRelatives
            : [{ ...emptyRelativeRecord }]
        )
        setOutsideSyriaRelatives(
          currentRecord.form_data?.outsideSyriaRelatives?.length
            ? currentRecord.form_data.outsideSyriaRelatives
            : [{ ...emptyRelativeRecord }]
        )
        setPrisonRecords(
          currentRecord.form_data?.prisonRecords?.length
            ? currentRecord.form_data.prisonRecords
            : [{ ...emptyPrisonRecord }]
        )
        setTravelRecords(
          currentRecord.form_data?.travelRecords?.length
            ? currentRecord.form_data.travelRecords
            : [{ ...emptyTravelRecord }]
        )
      } catch {
        setErrorMessage('حدث خطأ أثناء جلب السجل')
        setRecord(null)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchRecord()
    }
  }, [id])

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setSelectedImageFile(file)
    const imageUrl = URL.createObjectURL(file)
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

  const updateFactionWorkRecord = (
    index: number,
    field: keyof FactionWorkRecord,
    value: string
  ) => {
    setFactionWorkRecords((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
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

  const updateFormerIsisRelative = (
    index: number,
    field: keyof RelativeRecord,
    value: string
  ) => {
    setFormerIsisRelatives((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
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

  const updatePrisonRecord = (
    index: number,
    field: keyof PrisonRecord,
    value: string
  ) => {
    setPrisonRecords((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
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

  const addBattleRecord = () => {
    setBattleRecords((prev) => [...prev, { ...emptyBattleRecord }])
  }

  const addFactionWorkRecord = () => {
    setFactionWorkRecords((prev) => [...prev, { ...emptyFactionWorkRecord }])
  }

  const addCourseRecord = () => {
    setCourseRecords((prev) => [...prev, { ...emptyCourseRecord }])
  }

  const addFormerIsisRelative = () => {
    setFormerIsisRelatives((prev) => [...prev, { ...emptyRelativeRecord }])
  }

  const addOutsideRelative = () => {
    setOutsideSyriaRelatives((prev) => [...prev, { ...emptyRelativeRecord }])
  }

  const addPrisonRecord = () => {
    setPrisonRecords((prev) => [...prev, { ...emptyPrisonRecord }])
  }

  const addTravelRecord = () => {
    setTravelRecords((prev) => [...prev, { ...emptyTravelRecord }])
  }

  const removeBattleRecord = (index: number) => {
    setBattleRecords((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const removeFactionWorkRecord = (index: number) => {
    setFactionWorkRecords((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const removeCourseRecord = (index: number) => {
    setCourseRecords((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const removeFormerIsisRelative = (index: number) => {
    setFormerIsisRelatives((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const removeOutsideRelative = (index: number) => {
    setOutsideSyriaRelatives((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const removePrisonRecord = (index: number) => {
    setPrisonRecords((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const removeTravelRecord = (index: number) => {
    setTravelRecords((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    )
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!record) return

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

      let uploadedImageUrl = record.image_url

      if (selectedImageFile) {
        uploadedImageUrl = await uploadEmployeeImage(selectedImageFile)
      }

      const currentFormData = record.form_data ?? {}
      const currentForm = (currentFormData.form ?? {}) as Record<string, unknown>

      const nextForm = {
        ...currentForm,
        ...form,
      }

      const nextFormData = {
        ...currentFormData,
        form: nextForm,
        battleRecords:
          form.participatedInBattles === 'نعم' ? battleRecords : [],
        factionWorkRecords:
          form.workedWithMilitaryFactions === 'نعم' ? factionWorkRecords : [],
        courseRecords,
        formerIsisRelatives:
          form.hasFormerIsisRelatives === 'نعم' ? formerIsisRelatives : [],
        outsideSyriaRelatives:
          form.hasRelativesOutsideSyria === 'نعم' ? outsideSyriaRelatives : [],
        prisonRecords:
          form.wasImprisonedBefore === 'نعم' ? prisonRecords : [],
        travelRecords,
      }

      const { error } = await supabase
        .from('employees_affairs_records')
        .update({
          full_name: form.fullName,
          mother_name: form.motherName,
          national_number: form.nationalNumber,
          self_number: form.selfNumber,
          image_url: uploadedImageUrl,
          updated_at: new Date().toISOString(),
          form_data: nextFormData,
        })
        .eq('id', record.id)

      if (error) {
        setErrorMessage(error.message)
        setSaving(false)
        return
      }

      setSubmitMessage('تم تعديل السجل بنجاح')
      setSaving(false)

      setTimeout(() => {
        router.push(`/dashboard/employees-affairs/records/${record.id}`)
      }, 700)
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'حدث خطأ أثناء حفظ التعديل'
      setErrorMessage(message)
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <section className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 px-6 py-10 text-center text-[#d8e6dc] shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
        جارٍ تحميل السجل...
      </section>
    )
  }

  if (errorMessage && !record) {
    return (
      <section className="space-y-4">
        <Link
          href="/dashboard/employees-affairs/records"
          className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#11233a] px-4 py-3 text-sm font-semibold text-white transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
        >
          <ArrowRight className="h-4 w-4" />
          عودة إلى السجلات
        </Link>

        <div className="rounded-[22px] border border-red-400/20 bg-red-500/10 px-5 py-4 text-sm text-red-200">
          {errorMessage}
        </div>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <div className="rounded-[28px] border border-[#d4af37]/20 bg-[#0d1a2b]/90 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
        <div className="grid gap-6 md:grid-cols-3 md:items-start">
          <div className="text-right">
            <h2 className="text-xl font-extrabold leading-9 text-white">
              الجمهورية العربية السورية
            </h2>
            <p className="text-base font-semibold text-white">وزارة الداخلية</p>
            <p className="text-base font-semibold text-[#d4af37]">
              مكتب نائب وزير الداخلية
            </p>
          </div>

          <div className="flex flex-col items-center justify-center text-center">
            <div className="mb-3 flex h-24 w-24 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#11233a] p-2 shadow-[0_10px_30px_rgba(212,175,55,0.12)]">
              <img
                src="https://i.postimg.cc/Z5dFzYD6/20260414-004125.jpg"
                alt="شعار"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
          </div>

          <div className="text-left">
            <div className="rounded-[22px] border border-[#d4af37]/15 bg-[#11233a] p-4">
              <p className="text-sm font-semibold text-white">
                التاريخ الهجري: <span className="text-[#d8e6dc]">{hijriDate}</span>
              </p>
              <p className="mt-3 text-sm font-semibold text-white">
                التاريخ الميلادي:{' '}
                <span className="text-[#d8e6dc]">{gregorianDate}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <div className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
              <h3 className="mb-5 text-lg font-bold text-white">
                المعلومات الشخصية
              </h3>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <InputField label="الاسم الثلاثي" name="fullName" value={form.fullName} onChange={handleChange} />
                <InputField label="اسم الأم" name="motherName" value={form.motherName} onChange={handleChange} />
                <InputField label="الرقم الذاتي" name="selfNumber" value={form.selfNumber} onChange={handleChange} />
                <InputField label="الطول" name="height" value={form.height} onChange={handleChange} />
                <InputField label="الوزن" name="weight" value={form.weight} onChange={handleChange} />
                <SelectField label="زمرة الدم" name="bloodType" value={form.bloodType} onChange={handleChange} options={['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']} />
                <InputField label="الرقم الوطني" name="nationalNumber" value={form.nationalNumber} onChange={handleChange} />
                <div className="md:col-span-2 xl:col-span-2">
                  <TextareaField label="العلامات المميزة" name="distinctiveMarks" value={form.distinctiveMarks} onChange={handleChange} rows={3} />
                </div>

                <InputField label="مكان الولادة" name="birthPlace" value={form.birthPlace} onChange={handleChange} />
                <InputField label="تاريخ الولادة" name="birthDate" type="date" value={form.birthDate} onChange={handleChange} />
                <InputField label="محافظة الولادة" name="birthGovernorate" value={form.birthGovernorate} onChange={handleChange} />
                <InputField label="مدينة الولادة" name="birthCity" value={form.birthCity} onChange={handleChange} />
                <div className="md:col-span-2 xl:col-span-3">
                  <TextareaField label="عنوان الولادة" name="birthAddress" value={form.birthAddress} onChange={handleChange} rows={3} />
                </div>

                <InputField label="المحافظة الأصلية" name="originalGovernorate" value={form.originalGovernorate} onChange={handleChange} />
                <InputField label="المدينة الأصلية" name="originalCity" value={form.originalCity} onChange={handleChange} />
                <div className="md:col-span-2 xl:col-span-3">
                  <TextareaField label="العنوان الأصلي" name="originalAddress" value={form.originalAddress} onChange={handleChange} rows={3} />
                </div>

                <InputField label="محافظة الإقامة الحالية" name="currentGovernorate" value={form.currentGovernorate} onChange={handleChange} />
                <InputField label="مدينة الإقامة الحالية" name="currentCity" value={form.currentCity} onChange={handleChange} />
                <div className="md:col-span-2 xl:col-span-3">
                  <TextareaField label="عنوان الإقامة الحالية" name="currentAddress" value={form.currentAddress} onChange={handleChange} rows={3} />
                </div>

                <SelectField label="الوضع الاجتماعي" name="maritalStatus" value={form.maritalStatus} onChange={handleChange} options={['متزوج', 'أعزب']} />
                <InputField label="عدد الزوجات" name="wivesCount" value={form.wivesCount} onChange={handleChange} />
                <InputField label="عدد الأبناء" name="childrenCount" value={form.childrenCount} onChange={handleChange} />
                <InputField label="عدد الذكور" name="maleChildrenCount" value={form.maleChildrenCount} onChange={handleChange} />
                <InputField label="عدد الإناث" name="femaleChildrenCount" value={form.femaleChildrenCount} onChange={handleChange} />
                <SelectField label="طبيعة السكن" name="housingNature" value={form.housingNature} onChange={handleChange} options={['ملك', 'عند والدي', 'عند الأقارب', 'مصادرات', 'مقر', 'إيجار']} />

                {form.housingNature === 'إيجار' && (
                  <InputField label="قيمة الإيجار" name="rentValue" value={form.rentValue} onChange={handleChange} />
                )}

                <SelectField label="شكل السكن" name="housingForm" value={form.housingForm} onChange={handleChange} options={['بيت', 'خيمة', 'كتلة سكنية']} />
                <SelectField label="هل تعاني من مرض مزمن أو إصابة؟" name="hasChronicIllnessOrInjury" value={form.hasChronicIllnessOrInjury} onChange={handleChange} options={['نعم', 'لا']} />

                {form.hasChronicIllnessOrInjury === 'نعم' && (
                  <SelectField label="هل تعيق الإصابة عن العمل؟" name="injuryAffectsWork" value={form.injuryAffectsWork} onChange={handleChange} options={['نعم', 'لا']} />
                )}
              </div>
            </div>

            <div className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
              <h3 className="mb-5 text-lg font-bold text-white">
                التحصيل العلمي والمهني
              </h3>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <SelectField label="الواقع الحالي للدراسة" name="currentStudyStatus" value={form.currentStudyStatus} onChange={handleChange} options={['متوقف', 'منقطع جامعياً', 'متابع للدراسة', 'خريج']} />
                <InputField label="المرحلة الدراسية" name="studyStage" value={form.studyStage} onChange={handleChange} />
                <InputField label="الكلية أو المعهد" name="collegeInstitute" value={form.collegeInstitute} onChange={handleChange} />
                <InputField label="القسم أو الاختصاص" name="studyDepartment" value={form.studyDepartment} onChange={handleChange} />
                <InputField label="السنة التي أتممتها" name="completedStudyYear" value={form.completedStudyYear} onChange={handleChange} />

                <InputField label="نوع الشهادة" name="certificateType" value={form.certificateType} onChange={handleChange} />
                <InputField label="الكلية أو المعهد للشهادة" name="certificateInstitute" value={form.certificateInstitute} onChange={handleChange} />
                <InputField label="اختصاص الشهادة" name="certificateSpecialization" value={form.certificateSpecialization} onChange={handleChange} />
                <InputField label="عام الحصول على الشهادة" name="certificateYear" value={form.certificateYear} onChange={handleChange} />
                <InputField label="المعدل بالنسبة المئوية" name="certificateAverage" value={form.certificateAverage} onChange={handleChange} />
                <SelectField label="وجود الوثيقة" name="certificateDocumentAvailable" value={form.certificateDocumentAvailable} onChange={handleChange} options={['نعم', 'لا']} />

                <InputField label="لغة أخرى" name="otherLanguage" value={form.otherLanguage} onChange={handleChange} />
                <div className="md:col-span-2 xl:col-span-3">
                  <TextareaField label="المهارات والخبرات" name="skillsSummary" value={form.skillsSummary} onChange={handleChange} rows={4} />
                </div>

                <InputField label="عمل قبل الثورة" name="preRevolutionJob" value={form.preRevolutionJob} onChange={handleChange} />
                <InputField label="سنوات الخبرة قبل الثورة" name="preRevolutionExperienceYears" value={form.preRevolutionExperienceYears} onChange={handleChange} />
                <InputField label="مكان اكتساب الخبرة قبل الثورة" name="preRevolutionExperiencePlace" value={form.preRevolutionExperiencePlace} onChange={handleChange} />
                <InputField label="تاريخ الخبرة قبل الثورة" name="preRevolutionExperienceDate" value={form.preRevolutionExperienceDate} onChange={handleChange} />

                <InputField label="عمل بعد الثورة" name="postRevolutionJob" value={form.postRevolutionJob} onChange={handleChange} />
                <InputField label="سنوات الخبرة بعد الثورة" name="postRevolutionExperienceYears" value={form.postRevolutionExperienceYears} onChange={handleChange} />
                <InputField label="مكان اكتساب الخبرة بعد الثورة" name="postRevolutionExperiencePlace" value={form.postRevolutionExperiencePlace} onChange={handleChange} />
                <InputField label="تاريخ الخبرة بعد الثورة" name="postRevolutionExperienceDate" value={form.postRevolutionExperienceDate} onChange={handleChange} />
              </div>
            </div>

            <div className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
              <h3 className="mb-5 text-lg font-bold text-white">
                الموجز العسكري
              </h3>

              <div className="grid gap-4">
                <TextareaField label="الأسلحة التي يجيد استخدامها" name="weaponsUsed" value={form.weaponsUsed} onChange={handleChange} rows={4} />

                <div className="grid gap-4 md:grid-cols-2">
                  <SelectField label="هل شارك بمعارك؟" name="participatedInBattles" value={form.participatedInBattles} onChange={handleChange} options={['نعم', 'لا']} />
                  <SelectField label="هل عمل مع فصائل عسكرية؟" name="workedWithMilitaryFactions" value={form.workedWithMilitaryFactions} onChange={handleChange} options={['نعم', 'لا']} />
                </div>
              </div>

              {form.participatedInBattles === 'نعم' && (
                <div className="mt-6 rounded-[22px] border border-[#d4af37]/15 bg-[#11233a] p-4">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h4 className="text-base font-bold text-white">سجل المعارك السابقة</h4>
                    <button
                      type="button"
                      onClick={addBattleRecord}
                      className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#0f2035] px-4 py-2 text-sm font-semibold text-[#d8e6dc] transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
                    >
                      <Plus className="h-4 w-4" />
                      إضافة معركة
                    </button>
                  </div>

                  <div className="space-y-4">
                    {battleRecords.map((recordItem, index) => (
                      <div key={`battle-${index}`} className="rounded-[20px] border border-[#d4af37]/15 bg-[#0d1a2b] p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-bold text-white">المعركة {index + 1}</p>
                          <button
                            type="button"
                            onClick={() => removeBattleRecord(index)}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-200 transition hover:bg-red-500/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                          <DynamicInput label="مكان المعركة" value={recordItem.location} onChange={(value) => updateBattleRecord(index, 'location', value)} />
                          <DynamicInput label="اسم الفصيل" value={recordItem.factionName} onChange={(value) => updateBattleRecord(index, 'factionName', value)} />
                          <DynamicInput label="العمل فيها" value={recordItem.role} onChange={(value) => updateBattleRecord(index, 'role', value)} />
                          <DynamicInput label="التاريخ" type="date" value={recordItem.date} onChange={(value) => updateBattleRecord(index, 'date', value)} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {form.workedWithMilitaryFactions === 'نعم' && (
                <div className="mt-6 rounded-[22px] border border-[#d4af37]/15 bg-[#11233a] p-4">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h4 className="text-base font-bold text-white">العمل مع الفصائل العسكرية</h4>
                    <button
                      type="button"
                      onClick={addFactionWorkRecord}
                      className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#0f2035] px-4 py-2 text-sm font-semibold text-[#d8e6dc] transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
                    >
                      <Plus className="h-4 w-4" />
                      إضافة سجل
                    </button>
                  </div>

                  <div className="space-y-4">
                    {factionWorkRecords.map((recordItem, index) => (
                      <div key={`faction-${index}`} className="rounded-[20px] border border-[#d4af37]/15 bg-[#0d1a2b] p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-bold text-white">السجل {index + 1}</p>
                          <button
                            type="button"
                            onClick={() => removeFactionWorkRecord(index)}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-200 transition hover:bg-red-500/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                          <DynamicInput label="اسم الفصيل" value={recordItem.factionName} onChange={(value) => updateFactionWorkRecord(index, 'factionName', value)} />
                          <DynamicInput label="المسؤول المباشر" value={recordItem.directSupervisor} onChange={(value) => updateFactionWorkRecord(index, 'directSupervisor', value)} />
                          <DynamicInput label="طبيعة العمل" value={recordItem.workNature} onChange={(value) => updateFactionWorkRecord(index, 'workNature', value)} />
                          <DynamicInput label="المدة" value={recordItem.duration} onChange={(value) => updateFactionWorkRecord(index, 'duration', value)} />
                          <DynamicInput label="الدورات" value={recordItem.coursesWithFaction} onChange={(value) => updateFactionWorkRecord(index, 'coursesWithFaction', value)} />
                          <DynamicInput label="أماكن ومدة الرباط" value={recordItem.stationPlacesDuration} onChange={(value) => updateFactionWorkRecord(index, 'stationPlacesDuration', value)} />
                          <div className="md:col-span-2 xl:col-span-3">
                            <DynamicInput label="تاريخ وسبب الترك" value={recordItem.leaveDateReason} onChange={(value) => updateFactionWorkRecord(index, 'leaveDateReason', value)} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 rounded-[22px] border border-[#d4af37]/15 bg-[#11233a] p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h4 className="text-base font-bold text-white">الدورات التي خضع لها</h4>
                  <button
                    type="button"
                    onClick={addCourseRecord}
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#0f2035] px-4 py-2 text-sm font-semibold text-[#d8e6dc] transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
                  >
                    <Plus className="h-4 w-4" />
                    إضافة دورة
                  </button>
                </div>

                <div className="space-y-4">
                  {courseRecords.map((recordItem, index) => (
                    <div key={`course-${index}`} className="rounded-[20px] border border-[#d4af37]/15 bg-[#0d1a2b] p-4">
                      <div className="mb-4 flex items-center justify-between">
                        <p className="text-sm font-bold text-white">الدورة {index + 1}</p>
                        <button
                          type="button"
                          onClick={() => removeCourseRecord(index)}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-200 transition hover:bg-red-500/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        <DynamicInput label="نوع الدورة" value={recordItem.courseType} onChange={(value) => updateCourseRecord(index, 'courseType', value)} />
                        <DynamicInput label="اسم الدورة" value={recordItem.courseName} onChange={(value) => updateCourseRecord(index, 'courseName', value)} />
                        <DynamicInput label="المكان" value={recordItem.place} onChange={(value) => updateCourseRecord(index, 'place', value)} />
                        <DynamicInput label="المدة" value={recordItem.duration} onChange={(value) => updateCourseRecord(index, 'duration', value)} />
                        <DynamicInput label="الجهة المشرفة" value={recordItem.supervisingEntity} onChange={(value) => updateCourseRecord(index, 'supervisingEntity', value)} />
                        <DynamicInput label="المسؤول عنها" value={recordItem.responsiblePerson} onChange={(value) => updateCourseRecord(index, 'responsiblePerson', value)} />
                        <DynamicInput label="المعدل" value={recordItem.grade} onChange={(value) => updateCourseRecord(index, 'grade', value)} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
              <h3 className="mb-5 text-lg font-bold text-white">
                تفاصيل الخدمة الإلزامية والأقارب
              </h3>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <SelectField label="العمل في مناطق النظام البائد" name="workedInOldRegimeJob" value={form.workedInOldRegimeJob} onChange={handleChange} options={['نعم', 'لا']} />

                {form.workedInOldRegimeJob === 'نعم' && (
                  <>
                    <InputField label="مدة العمل" name="oldRegimeJobDuration" value={form.oldRegimeJobDuration} onChange={handleChange} />
                    <InputField label="طبيعة العمل" name="oldRegimeJobNature" value={form.oldRegimeJobNature} onChange={handleChange} />
                    <InputField label="تاريخ ترك الوظيفة" name="oldRegimeJobLeaveDate" type="date" value={form.oldRegimeJobLeaveDate} onChange={handleChange} />
                    <div className="md:col-span-2 xl:col-span-2">
                      <InputField label="سبب ترك الوظيفة" name="oldRegimeJobLeaveReason" value={form.oldRegimeJobLeaveReason} onChange={handleChange} />
                    </div>
                  </>
                )}

                <SelectField label="الخدمة السابقة في جيش أو مؤسسات النظام" name="workedInOldRegimeMilitary" value={form.workedInOldRegimeMilitary} onChange={handleChange} options={['نعم', 'لا']} />

                {form.workedInOldRegimeMilitary === 'نعم' && (
                  <>
                    <SelectField label="نوع الخدمة" name="oldRegimeMilitaryServiceType" value={form.oldRegimeMilitaryServiceType} onChange={handleChange} options={['تطوع', 'إلزامي']} />
                    <InputField label="مدة الخدمة" name="oldRegimeMilitaryDuration" value={form.oldRegimeMilitaryDuration} onChange={handleChange} />
                    <InputField label="مكان الخدمة" name="oldRegimeMilitaryPlace" value={form.oldRegimeMilitaryPlace} onChange={handleChange} />
                    <InputField label="الاختصاص" name="oldRegimeMilitarySpecialization" value={form.oldRegimeMilitarySpecialization} onChange={handleChange} />
                    <InputField label="الرتبة" name="oldRegimeMilitaryRank" value={form.oldRegimeMilitaryRank} onChange={handleChange} />
                    <InputField label="الانتقال ضمن الخدمة" name="oldRegimeMilitaryTransfer" value={form.oldRegimeMilitaryTransfer} onChange={handleChange} />
                    <SelectField label="نهاية الخدمة" name="oldRegimeMilitaryEndType" value={form.oldRegimeMilitaryEndType} onChange={handleChange} options={['انشقاق', 'تسريح']} />
                    <InputField label="تاريخ نهاية الخدمة" name="oldRegimeMilitaryEndDate" type="date" value={form.oldRegimeMilitaryEndDate} onChange={handleChange} />
                  </>
                )}
              </div>

              <div className="mt-6 space-y-6">
                <div className="rounded-[22px] border border-[#d4af37]/15 bg-[#11233a] p-4">
                  <div className="mb-4 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                    <SelectField label="أقارب ينتمون لتنظيم الدولة سابقًا" name="hasFormerIsisRelatives" value={form.hasFormerIsisRelatives} onChange={handleChange} options={['نعم', 'لا']} />
                    {form.hasFormerIsisRelatives === 'نعم' && (
                      <button
                        type="button"
                        onClick={addFormerIsisRelative}
                        className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#0f2035] px-4 py-2 text-sm font-semibold text-[#d8e6dc] transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
                      >
                        <Plus className="h-4 w-4" />
                        إضافة قريب
                      </button>
                    )}
                  </div>

                  {form.hasFormerIsisRelatives === 'نعم' && (
                    <div className="space-y-4">
                      {formerIsisRelatives.map((recordItem, index) => (
                        <div key={`isis-${index}`} className="rounded-[20px] border border-[#d4af37]/15 bg-[#0d1a2b] p-4">
                          <div className="mb-4 flex items-center justify-between">
                            <p className="text-sm font-bold text-white">القريب {index + 1}</p>
                            <button
                              type="button"
                              onClick={() => removeFormerIsisRelative(index)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-200 transition hover:bg-red-500/20"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                            <DynamicInput label="الاسم" value={recordItem.name} onChange={(value) => updateFormerIsisRelative(index, 'name', value)} />
                            <DynamicInput label="صلة القرابة" value={recordItem.relationship} onChange={(value) => updateFormerIsisRelative(index, 'relationship', value)} />
                            <DynamicInput label="مكان التواجد" value={recordItem.location} onChange={(value) => updateFormerIsisRelative(index, 'location', value)} />
                            <DynamicInput label="هل يوجد تواصل" value={recordItem.hasContact} onChange={(value) => updateFormerIsisRelative(index, 'hasContact', value)} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-[22px] border border-[#d4af37]/15 bg-[#11233a] p-4">
                  <div className="mb-4 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                    <SelectField label="أقارب خارج سوريا" name="hasRelativesOutsideSyria" value={form.hasRelativesOutsideSyria} onChange={handleChange} options={['نعم', 'لا']} />
                    {form.hasRelativesOutsideSyria === 'نعم' && (
                      <button
                        type="button"
                        onClick={addOutsideRelative}
                        className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#0f2035] px-4 py-2 text-sm font-semibold text-[#d8e6dc] transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
                      >
                        <Plus className="h-4 w-4" />
                        إضافة قريب
                      </button>
                    )}
                  </div>

                  {form.hasRelativesOutsideSyria === 'نعم' && (
                    <div className="space-y-4">
                      {outsideSyriaRelatives.map((recordItem, index) => (
                        <div key={`outside-${index}`} className="rounded-[20px] border border-[#d4af37]/15 bg-[#0d1a2b] p-4">
                          <div className="mb-4 flex items-center justify-between">
                            <p className="text-sm font-bold text-white">القريب {index + 1}</p>
                            <button
                              type="button"
                              onClick={() => removeOutsideRelative(index)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-200 transition hover:bg-red-500/20"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                            <DynamicInput label="الاسم" value={recordItem.name} onChange={(value) => updateOutsideRelative(index, 'name', value)} />
                            <DynamicInput label="صلة القرابة" value={recordItem.relationship} onChange={(value) => updateOutsideRelative(index, 'relationship', value)} />
                            <DynamicInput label="مكان التواجد" value={recordItem.location} onChange={(value) => updateOutsideRelative(index, 'location', value)} />
                            <DynamicInput label="هل يوجد تواصل" value={recordItem.hasContact} onChange={(value) => updateOutsideRelative(index, 'hasContact', value)} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-[22px] border border-[#d4af37]/15 bg-[#11233a] p-4">
                  <div className="mb-4 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                    <SelectField label="هل تم سجنه سابقًا" name="wasImprisonedBefore" value={form.wasImprisonedBefore} onChange={handleChange} options={['نعم', 'لا']} />
                    {form.wasImprisonedBefore === 'نعم' && (
                      <button
                        type="button"
                        onClick={addPrisonRecord}
                        className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#0f2035] px-4 py-2 text-sm font-semibold text-[#d8e6dc] transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
                      >
                        <Plus className="h-4 w-4" />
                        إضافة سجل
                      </button>
                    )}
                  </div>

                  {form.wasImprisonedBefore === 'نعم' && (
                    <div className="space-y-4">
                      {prisonRecords.map((recordItem, index) => (
                        <div key={`prison-${index}`} className="rounded-[20px] border border-[#d4af37]/15 bg-[#0d1a2b] p-4">
                          <div className="mb-4 flex items-center justify-between">
                            <p className="text-sm font-bold text-white">السجل {index + 1}</p>
                            <button
                              type="button"
                              onClick={() => removePrisonRecord(index)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-200 transition hover:bg-red-500/20"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                            <DynamicInput label="السبب" value={recordItem.reason} onChange={(value) => updatePrisonRecord(index, 'reason', value)} />
                            <DynamicInput label="الجهة" value={recordItem.authority} onChange={(value) => updatePrisonRecord(index, 'authority', value)} />
                            <DynamicInput label="المدة" value={recordItem.duration} onChange={(value) => updatePrisonRecord(index, 'duration', value)} />
                            <DynamicInput label="المكان" value={recordItem.location} onChange={(value) => updatePrisonRecord(index, 'location', value)} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
              <h3 className="mb-5 text-lg font-bold text-white">
                تفاصيل أخرى
              </h3>

              <div className="space-y-6">
                <div className="rounded-[22px] border border-[#d4af37]/15 bg-[#11233a] p-4">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h4 className="text-base font-bold text-white">
                      سجل السفر
                    </h4>
                    <button
                      type="button"
                      onClick={addTravelRecord}
                      className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#0f2035] px-4 py-2 text-sm font-semibold text-[#d8e6dc] transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
                    >
                      <Plus className="h-4 w-4" />
                      إضافة سجل سفر
                    </button>
                  </div>

                  <div className="space-y-4">
                    {travelRecords.map((recordItem, index) => (
                      <div key={`travel-${index}`} className="rounded-[20px] border border-[#d4af37]/15 bg-[#0d1a2b] p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-bold text-white">السفر {index + 1}</p>
                          <button
                            type="button"
                            onClick={() => removeTravelRecord(index)}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-200 transition hover:bg-red-500/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                          <DynamicInput label="مكان السفر" value={recordItem.place} onChange={(value) => updateTravelRecord(index, 'place', value)} />
                          <DynamicInput label="سبب السفر" value={recordItem.reason} onChange={(value) => updateTravelRecord(index, 'reason', value)} />
                          <DynamicInput label="المدة" value={recordItem.duration} onChange={(value) => updateTravelRecord(index, 'duration', value)} />
                          <DynamicInput label="التاريخ" type="date" value={recordItem.date} onChange={(value) => updateTravelRecord(index, 'date', value)} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <InputField label="طريقة التواصل" name="communicationMethod" value={form.communicationMethod} onChange={handleChange} />
                <TextareaField label="موجز عن الحياة" name="lifeSummary" value={form.lifeSummary} onChange={handleChange} rows={6} />
                <TextareaField label="اسم وملاحظات منظم الاستمارة" name="formOrganizerNotes" value={form.formOrganizerNotes} onChange={handleChange} rows={4} />

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  <InputField label="اسم مسؤول الجهة" name="authorityManagerName" value={form.authorityManagerName} onChange={handleChange} />
                  <InputField label="توقيع مسؤول الجهة" name="authorityManagerSignature" value={form.authorityManagerSignature} onChange={handleChange} />
                  <InputField label="اسم صاحب الاستمارة وتوقيعه" name="applicantNameSignature" value={form.applicantNameSignature} onChange={handleChange} />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
              <h3 className="mb-4 text-lg font-bold text-white">الصورة الشخصية</h3>

              <div className="rounded-[24px] border border-dashed border-[#d4af37]/25 bg-[#11233a] p-4">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-[320px] w-full items-center justify-center overflow-hidden rounded-[22px] border border-[#d4af37]/15 bg-[#0d1a2b]">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="معاينة الصورة"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="text-center text-[#d8e6dc]">
                        <ImagePlus className="mx-auto mb-3 h-10 w-10 text-[#d4af37]" />
                        <p className="text-sm">لا توجد صورة</p>
                      </div>
                    )}
                  </div>
                </div>

                <label className="block cursor-pointer rounded-2xl border border-[#d4af37]/20 bg-gradient-to-l from-[#0f2742] to-[#1c4b41] px-4 py-3 text-center text-sm font-bold text-white transition hover:border-[#9fd8b5]/35">
                  تغيير الصورة
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
              <div className="flex flex-col gap-3">
                <Link
                  href={`/dashboard/employees-affairs/records/${id}`}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#11233a] px-4 py-3 text-sm font-semibold text-white transition hover:border-[#9fd8b5]/35 hover:bg-[#15304e]"
                >
                  <ArrowRight className="h-4 w-4" />
                  عودة إلى السجل
                </Link>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#d4af37]/25 bg-gradient-to-l from-[#0f2742] to-[#1c4b41] px-4 py-3 text-sm font-bold text-white transition hover:border-[#9fd8b5]/35 disabled:opacity-70"
                >
                  <Save className="h-4 w-4" />
                  {saving ? 'جارٍ حفظ التعديل...' : 'حفظ التعديل'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {errorMessage && (
          <div className="rounded-[22px] border border-red-400/20 bg-red-500/10 px-5 py-4 text-sm text-red-200">
            {errorMessage}
          </div>
        )}

        {submitMessage && (
          <div className="rounded-[22px] border border-[#9fd8b5]/20 bg-[#12352f] px-5 py-4 text-sm text-[#e8efe9]">
            {submitMessage}
          </div>
        )}
      </form>
    </section>
  )
}