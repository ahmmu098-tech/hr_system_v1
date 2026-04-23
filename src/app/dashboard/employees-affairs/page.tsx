import Link from 'next/link'
import { FilePlus2, Files, Search, Users } from 'lucide-react'

export default function EmployeesAffairsPage() {
  return (
    <section className="space-y-6">
      <div className="rounded-[28px] border border-[#d4af37]/20 bg-gradient-to-l from-[#0f2742] via-[#123253] to-[#1c4b41] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
        <p className="mb-3 text-sm font-medium text-[#d4af37]">
          قسم شؤون العاملين
        </p>

        <h2 className="text-3xl font-extrabold leading-tight text-white">
          إدارة بيانات شؤون العاملين
        </h2>

        <p className="mt-4 max-w-3xl text-sm leading-8 text-[#d8e6dc]">
          من هذه الصفحة يمكن إضافة بيانات جديدة للعاملين، أو عرض ومتابعة
          السجلات المدخلة سابقًا ضمن النظام.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/dashboard/employees-affairs/new"
          className="group rounded-[24px] border border-[#d4af37]/20 bg-[#0d1a2b]/85 p-6 shadow-[0_16px_40px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-[#9fd8b5]/35 hover:bg-[#11233a]"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-l from-[#0f2742] to-[#1c4b41] text-[#d4af37] shadow-[0_10px_25px_rgba(0,0,0,0.15)]">
            <FilePlus2 className="h-6 w-6" />
          </div>

          <h3 className="text-lg font-bold text-white">إضافة بيانات جديدة</h3>
          <p className="mt-2 text-sm leading-7 text-[#d8e6dc]">
            فتح نموذج شؤون العاملين لإدخال سجل جديد بشكل منظم.
          </p>
        </Link>

        <Link
          href="/dashboard/employees-affairs/records"
          className="group rounded-[24px] border border-[#d4af37]/20 bg-[#0d1a2b]/85 p-6 shadow-[0_16px_40px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-[#9fd8b5]/35 hover:bg-[#11233a]"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-l from-[#0f2742] to-[#1c4b41] text-[#d4af37] shadow-[0_10px_25px_rgba(0,0,0,0.15)]">
            <Files className="h-6 w-6" />
          </div>

          <h3 className="text-lg font-bold text-white">
            عرض بيانات شؤون العاملين
          </h3>
          <p className="mt-2 text-sm leading-7 text-[#d8e6dc]">
            عرض السجلات المدخلة والبحث عنها ومراجعتها لاحقًا.
          </p>
        </Link>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[24px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 p-5 shadow-[0_14px_35px_rgba(0,0,0,0.2)]">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#11233a] text-[#9fd8b5]">
              <Search className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">بحث سريع</h3>
              <p className="text-sm text-[#d8e6dc]">
                البحث سيكون متاحًا لاحقًا ضمن السجلات المحفوظة
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-[22px] border border-[#d4af37]/20 bg-[#11233a] px-4 py-3">
            <Search className="h-5 w-5 text-[#9fd8b5]" />
            <input
              type="text"
              placeholder="ابحث بالاسم أو الرقم الوطني..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#d8e6dc]/60"
              disabled
            />
          </div>
        </div>

        <div className="rounded-[24px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 p-5 shadow-[0_14px_35px_rgba(0,0,0,0.2)]">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#11233a] text-[#d4af37]">
              <Users className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">حالة القسم</h3>
              <p className="text-sm text-[#d8e6dc]">
                القسم جاهز للبدء بإدخال البيانات
              </p>
            </div>
          </div>

          <div className="rounded-[20px] border border-[#9fd8b5]/15 bg-[#11233a] p-4">
            <p className="text-sm leading-7 text-[#d8e6dc]">
              الخطوة التالية ستكون إنشاء نموذج شؤون العاملين الكامل، ثم صفحة
              عرض السجلات المسجلة.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}