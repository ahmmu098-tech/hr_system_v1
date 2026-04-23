import {
  BadgeDollarSign,
  BriefcaseBusiness,
  ClipboardList,
  GraduationCap,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react'

const cards = [
  {
    title: 'شؤون العاملين',
    description: 'إدارة بيانات العاملين والاستمارات والسجلات الأساسية.',
    icon: Users,
  },
  {
    title: 'جدول الرواتب الشهرية',
    description: 'تنظيم الجداول الشهرية والأرشفة والمتابعة المالية.',
    icon: BadgeDollarSign,
  },
  {
    title: 'قسم البيانات',
    description: 'إدارة النقل الداخلي والخارجي والبيانات المرتبطة.',
    icon: ClipboardList,
  },
  {
    title: 'الانتساب والتوظيف',
    description: 'إدارة طلبات الانتساب والتوظيف والمباشرة.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'التنمية والتطوير',
    description: 'إدارة الدورات والترشيحات والتطوير الإداري.',
    icon: GraduationCap,
  },
  {
    title: 'الأصول',
    description: 'متابعة السلاح والتقنيات والأثاث والآليات.',
    icon: Wrench,
  },
  {
    title: 'الصلاحيات والأدوار',
    description: 'إدارة صلاحيات المستخدمين ومستويات الوصول.',
    icon: ShieldCheck,
  },
]

export default function DashboardPage() {
  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon

          return (
            <div
              key={card.title}
              className="group rounded-[26px] border border-[#d4af37]/15 bg-[#0d1a2b]/85 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-[#9fd8b5]/30 hover:bg-[#11233a]"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-l from-[#0f2742] to-[#1c4b41] text-[#d4af37] shadow-[0_10px_25px_rgba(0,0,0,0.15)]">
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="text-lg font-bold text-white">{card.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#d8e6dc]">
                {card.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}