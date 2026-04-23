import {
  ArchiveRestore,
  BadgeDollarSign,
  Bell,
  BriefcaseBusiness,
  ClipboardList,
  FilePlus2,
  FileText,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Printer,
  ShieldCheck,
  UserCog,
  Users,
  Wrench,
} from 'lucide-react'

export type NavLinkItem = {
  title: string
  href: string
}

export type DashboardNavItem =
  | {
      type: 'link'
      id: string
      title: string
      href: string
      icon: React.ComponentType<{ className?: string }>
    }
  | {
      type: 'group'
      id: string
      title: string
      icon: React.ComponentType<{ className?: string }>
      items: NavLinkItem[]
    }

export const dashboardNavItems: DashboardNavItem[] = [
  {
    type: 'link',
    id: 'dashboard-home',
    title: 'الرئيسية',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    type: 'link',
    id: 'system-trash',
    title: 'سلة المحذوفات',
    href: '/dashboard/trash',
    icon: ArchiveRestore,
  },
  {
    type: 'group',
    id: 'admin-tools',
    title: 'الأدوات الإدارية',
    icon: ShieldCheck,
    items: [
      { title: 'الصلاحيات والأدوار', href: '/dashboard/roles' },
      { title: 'إنشاء مستند', href: '/dashboard/documents/create' },
      { title: 'إنشاء تقرير', href: '/dashboard/reports/create' },
      { title: 'الطباعة', href: '/dashboard/print' },
      { title: 'الإشعارات', href: '/dashboard/notifications' },
    ],
  },
  {
    type: 'group',
    id: 'payroll',
    title: 'جدول الرواتب الشهرية',
    icon: BadgeDollarSign,
    items: [
      { title: 'الجدول الشهري', href: '/dashboard/payroll' },
      { title: 'إضافة جدول جديد', href: '/dashboard/payroll/new' },
      { title: 'أرشيف الجداول', href: '/dashboard/payroll/archive' },
    ],
  },
  {
    type: 'group',
    id: 'employees-affairs',
    title: 'شؤون العاملين',
    icon: Users,
    items: [
      { title: 'عرض بيانات شؤون العاملين', href: '/dashboard/employees-affairs' },
      { title: 'إضافة بيانات جديدة', href: '/dashboard/employees-affairs/new' },
    ],
  },
  {
    type: 'group',
    id: 'data-management',
    title: 'قسم البيانات',
    icon: ClipboardList,
    items: [
      { title: 'النقل الداخلي', href: '/dashboard/data/internal-transfer' },
      { title: 'النقل الخارجي', href: '/dashboard/data/external-transfer' },
      { title: 'إضافة بيانات جديدة', href: '/dashboard/data/new' },
    ],
  },
  {
    type: 'group',
    id: 'recruitment',
    title: 'الانتساب والتوظيف',
    icon: BriefcaseBusiness,
    items: [
      { title: 'الانتساب', href: '/dashboard/recruitment/onboarding' },
      { title: 'التوظيف', href: '/dashboard/recruitment/employment' },
      { title: 'إضافة جديدة', href: '/dashboard/recruitment/new' },
    ],
  },
  {
    type: 'group',
    id: 'development',
    title: 'التنمية والتطوير',
    icon: GraduationCap,
    items: [
      { title: 'ترشيح الدورات', href: '/dashboard/development-training/nominations' },
      { title: 'دورة اللغة الإنجليزية', href: '/dashboard/development-training/english-course' },
      { title: 'دورة السياقة', href: '/dashboard/development-training/driving-course' },
      { title: 'إضافة دورة جديدة', href: '/dashboard/development-training/new-course' },
    ],
  },
  {
    type: 'group',
    id: 'assets',
    title: 'الأصول',
    icon: Wrench,
    items: [
      { title: 'السلاح', href: '/dashboard/assets/weapons' },
      { title: 'التقنيات', href: '/dashboard/assets/technologies' },
      { title: 'جرد الأثاث والتجهيزات المكتبية', href: '/dashboard/assets/furniture' },
      { title: 'جرد الآليات والآلات والمعدات', href: '/dashboard/assets/vehicles-equipment' },
      { title: 'إضافة أصل جديد', href: '/dashboard/assets/new' },
    ],
  },
  {
    type: 'group',
    id: 'gap-analysis',
    title: 'تحليل الفجوة وتقييم الأثر',
    icon: FolderKanban,
    items: [{ title: 'إضافة جديد', href: '/dashboard/gap-analysis/new' }],
  },
  {
    type: 'group',
    id: 'planning',
    title: 'التنظيم والتخطيط',
    icon: FileText,
    items: [{ title: 'إضافة جديد', href: '/dashboard/planning/new' }],
  },
  {
    type: 'group',
    id: 'follow-up',
    title: 'المتابعة والتقييم',
    icon: Bell,
    items: [{ title: 'إضافة جديد', href: '/dashboard/follow-up/new' }],
  },
  {
    type: 'group',
    id: 'rank-staff',
    title: 'الصف',
    icon: UserCog,
    items: [{ title: 'إضافة صف جديد', href: '/dashboard/rank-staff/new' }],
  },
  {
    type: 'group',
    id: 'civilians',
    title: 'المدنيين',
    icon: FilePlus2,
    items: [{ title: 'إضافة جديد', href: '/dashboard/civilians/new' }],
  },
  {
    type: 'group',
    id: 'officers',
    title: 'الضباط',
    icon: ShieldCheck,
    items: [{ title: 'إضافة جديد', href: '/dashboard/officers/new' }],
  },
  {
    type: 'group',
    id: 'personnel',
    title: 'الأفراد',
    icon: Users,
    items: [{ title: 'إضافة جديد', href: '/dashboard/personnel/new' }],
  },
  {
    type: 'group',
    id: 'education',
    title: 'تيسير التعليم',
    icon: Printer,
    items: [{ title: 'إضافة جديد', href: '/dashboard/education/new' }],
  },
]