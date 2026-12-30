// import { Headphones, Mail, MessageCircle, BookOpen } from 'lucide-react'

// import SettingsCard from '../../../components/settings/SettingsCard'

// const HelpSettings = () => {
//   return (
//     <SettingsCard
//       title="Help & Support"
//       description="Find assistance and support for using the DOSTH Admin Panel."
//       icon={<Headphones size={22} className="text-[var(--primary-color)]" />}
//     >
//       <div className="grid gap-4 md:grid-cols-2">
//         {/* Documentation */}
//         <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
//           <BookOpen size={25} className="text-[var(--primary-color)]" />

//           <h3 className="mt-3 font-semibold text-slate-800 dark:text-white">User Guide</h3>

//           <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//             Learn how to manage bookings, helpers, payments and other admin features.
//           </p>
//         </div>

//         {/* Contact Support */}
//         <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
//           <Headphones size={25} className="text-[var(--primary-color)]" />

//           <h3 className="mt-3 font-semibold text-slate-800 dark:text-white">Contact Support</h3>

//           <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//             Contact your project support team if you need assistance.
//           </p>
//         </div>

//         {/* Email Support */}
//         <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
//           <Mail size={25} className="text-[var(--primary-color)]" />

//           <h3 className="mt-3 font-semibold text-slate-800 dark:text-white">Email Support</h3>

//           <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//             Contact the administrator for technical support and queries.
//           </p>
//         </div>

//         {/* Feedback */}
//         <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
//           <MessageCircle size={25} className="text-[var(--primary-color)]" />

//           <h3 className="mt-3 font-semibold text-slate-800 dark:text-white">Feedback</h3>

//           <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//             Share suggestions to improve the DOSTH Admin Panel.
//           </p>
//         </div>
//       </div>
//     </SettingsCard>
//   )
// }

// export default HelpSettings

// import { Headphones, Mail, MessageCircle, BookOpen, ArrowUpRight } from 'lucide-react'

// import SettingsCard from '../../../components/settings/SettingsCard'

// const HelpSettings = () => {
//   const supportItems = [
//     {
//       title: 'User Guide',
//       description: 'Learn how to manage bookings, helpers, payments and other admin features.',
//       icon: BookOpen,
//       label: 'Documentation',
//     },
//     {
//       title: 'Contact Support',
//       description: 'Contact your project support team if you need assistance with the admin panel.',
//       icon: Headphones,
//       label: 'Technical Assistance',
//     },
//     {
//       title: 'Email Support',
//       description: 'Contact the administrator for technical support and general queries.',
//       icon: Mail,
//       label: 'Email Assistance',
//     },
//     {
//       title: 'Feedback',
//       description: 'Share your suggestions and ideas to help improve the DOSTH Admin Panel.',
//       icon: MessageCircle,
//       label: 'Suggestions',
//     },
//   ]

//   return (
//     <SettingsCard
//       title="Help & Support"
//       description="Find assistance and support for using the DOSTH Admin Panel."
//       icon={<Headphones size={22} className="text-[var(--primary-color)]" />}
//     >
//       <div className="space-y-5">
//         {/* Introduction */}
//         <div>
//           <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
//             How can we help you?
//           </h3>
//           <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//             Explore the available support resources below.
//           </p>
//         </div>

//         {/* Support Options */}
//         <div className="grid gap-4 sm:grid-cols-2">
//           {supportItems.map((item) => {
//             const Icon = item.icon

//             return (
//               <div
//                 key={item.title}
//                 className="
//                   group rounded-xl border border-slate-200
//                   bg-white p-5 transition-all duration-200
//                   hover:border-[var(--primary-color)]
//                   hover:shadow-md
//                   dark:border-slate-700 dark:bg-slate-900
//                   dark:hover:border-[var(--primary-color)]
//                 "
//               >
//                 <div className="flex items-start justify-between">
//                   <div
//                     className="
//                     flex h-11 w-11 items-center justify-center
//                     rounded-xl bg-primary-soft
//                     text-[var(--primary-color)]
//                   "
//                   >
//                     <Icon size={22} />
//                   </div>

//                   <ArrowUpRight
//                     size={17}
//                     className="
//                       text-slate-400 transition-colors
//                       group-hover:text-[var(--primary-color)]
//                       dark:text-slate-500
//                     "
//                   />
//                 </div>

//                 <h3 className="mt-4 text-sm font-bold text-slate-800 dark:text-slate-100">
//                   {item.title}
//                 </h3>

//                 <p className="mt-2 text-xs font-medium text-[var(--primary-color)]">{item.label}</p>

//                 <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
//                   {item.description}
//                 </p>
//               </div>
//             )
//           })}
//         </div>

//         {/* Support Information */}
//         <div
//           className="
//           rounded-xl border border-slate-200
//           bg-slate-50 p-4
//           dark:border-slate-700 dark:bg-slate-950
//         "
//         >
//           <div className="flex items-start gap-3">
//             <Headphones size={19} className="mt-0.5 shrink-0 text-[var(--primary-color)]" />

//             <div>
//               <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
//                 Need additional assistance?
//               </h4>

//               <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
//                 Please connect with your project support team or administrator for further
//                 assistance.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </SettingsCard>
//   )
// }

// export default HelpSettings

import { useMemo, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  Activity,
  AlertCircle,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileText,
  FolderCog,
  Gift,
  LayoutDashboard,
  Lightbulb,
  Search,
  Settings,
  ShieldCheck,
  Users,
  UserRound,
  Wallet,
  X,
} from 'lucide-react'

import SettingsCard from '../../../components/settings/SettingsCard'

type GuideSection = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  overview: string
  purpose: string
  features: string[]
  steps: string[]
  tip: string
}

const guideSections: GuideSection[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'Platform overview and activities',
    icon: LayoutDashboard,
    overview:
      'The Dashboard provides an overview of the MyDOSTH platform. It helps administrators understand the current platform activity and access important information.',
    purpose:
      'Use the Dashboard to get a quick overview of platform operations without opening each management module.',
    features: [
      'View available dashboard statistics.',
      'Review booking summaries.',
      'Monitor recent platform activities.',
      'Access other admin modules through navigation.',
    ],
    steps: [
      'Log in to the MyDOSTH Admin Panel.',
      'Open Dashboard from the left navigation menu.',
      'Review the available statistics and summary information.',
      'Check recent activities for the latest updates.',
      'Open the relevant module when you need more detailed information.',
    ],
    tip: 'Dashboard figures provide an overview. Open the relevant module to review individual records and details.',
  },
  {
    id: 'helpers',
    title: 'Helper Management',
    description: 'Helper profiles and account management',
    icon: Users,
    overview:
      'Helper Management allows administrators to view helper profiles and monitor their account information and status.',
    purpose: 'Use this module to review helper information and manage helper accounts.',
    features: [
      'View helper profiles.',
      'Search and review helper information.',
      'Check helper account status.',
      'Open individual helper details.',
    ],
    steps: [
      'Select Helper Management from the sidebar.',
      'Review the available helper records.',
      'Search for a helper using the available search options.',
      'Select a helper to view the profile and available details.',
      'Review the account information before taking any available administrative action.',
    ],
    tip: 'Check the helper profile and current account status before making changes.',
  },
  {
    id: 'kyc',
    title: 'KYC Verification',
    description: 'Review and verify helper documents',
    icon: ShieldCheck,
    overview:
      'KYC Verification is used to review helper verification applications and their submitted documents.',
    purpose: 'Use this module to verify submitted information and make appropriate KYC decisions.',
    features: [
      'View KYC applications.',
      'Review submitted identity documents.',
      'Open individual application details.',
      'Review application status and verification history.',
      'Approve or reject applications with remarks.',
    ],
    steps: [
      'Open KYC Verification from the sidebar.',
      'Review the available KYC application list.',
      'Select an application to open its details.',
      'Carefully review the submitted information and documents.',
      'Check the application status and available verification details.',
      'Choose the appropriate decision when authorized.',
      'Provide the required remarks when approving or rejecting an application.',
      'Review the updated application status.',
    ],
    tip: 'Always verify the submitted documents carefully. Approval and rejection decisions should include the required remarks.',
  },
  {
    id: 'customers',
    title: 'Customer Management',
    description: 'Customer profiles and account information',
    icon: UserRound,
    overview:
      'Customer Management helps administrators view customer profiles and review their account information.',
    purpose: 'Use this module to monitor customer records and manage customer-related information.',
    features: [
      'View customer records.',
      'Search customer information.',
      'Review individual customer profiles.',
      'Check available account information and status.',
    ],
    steps: [
      'Open Customer Management from the sidebar.',
      'Review the available customer records.',
      'Search for the required customer.',
      'Select the customer to view their profile.',
      'Review the available account information.',
      'Use the available administrative actions when required and authorized.',
    ],
    tip: 'Confirm that you have selected the correct customer before updating any account information.',
  },
  {
    id: 'users',
    title: 'User Management',
    description: 'User accounts, roles and permissions',
    icon: Users,
    overview:
      'User Management provides access to user account information and the available user administration features.',
    purpose:
      'Use this module to review user accounts and manage access according to assigned permissions.',
    features: [
      'Review user accounts.',
      'Check available user information.',
      'Review assigned roles and permissions.',
      'Manage available user account actions.',
    ],
    steps: [
      'Open User Management from the sidebar.',
      'Review the available user records.',
      'Search for the required user.',
      'Open the user details.',
      'Review the assigned role and available permissions.',
      'Make changes only when you have the required authorization.',
      'Verify the updated information.',
    ],
    tip: 'Assign only the permissions required for a user’s responsibilities.',
  },
  {
    id: 'categories',
    title: 'Categories & Pricing',
    description: 'Service categories and pricing details',
    icon: FolderCog,
    overview:
      'Categories & Pricing is used to manage service categories and their associated pricing information.',
    purpose: 'Use this module to maintain service category information and pricing details.',
    features: [
      'Review available service categories.',
      'Manage category information.',
      'Review service pricing.',
      'Check category availability.',
    ],
    steps: [
      'Open Categories & Pricing from the sidebar.',
      'Review the available service categories.',
      'Select a category to review its information.',
      'Check the associated pricing details.',
      'Make the required changes using the available options.',
      'Review the information before saving.',
      'Confirm that the updated information is displayed correctly.',
    ],
    tip: 'Review pricing carefully before saving changes because pricing information can affect service bookings.',
  },
  {
    id: 'services',
    title: 'Service Configurations',
    description: 'Service rules and availability settings',
    icon: Settings,
    overview:
      'Service Configurations contains the available settings used to configure service-related options.',
    purpose: 'Use this module to review and maintain service configuration information.',
    features: [
      'Review service configurations.',
      'Manage available service-related settings.',
      'Review service rules.',
      'Check service availability options.',
    ],
    steps: [
      'Open Service Configurations from the sidebar.',
      'Review the available configuration options.',
      'Select the configuration you want to review.',
      'Understand the existing values before making changes.',
      'Update the required information using the available controls.',
      'Save the changes if the option is available.',
      'Verify that the configuration has been updated correctly.',
    ],
    tip: 'Understand the purpose of a configuration before changing its value.',
  },
  {
    id: 'promotions',
    title: 'Promotions & Offers',
    description: 'Promotional offers and discounts',
    icon: Gift,
    overview:
      'Promotions & Offers provides the available tools to manage promotional offers and discounts on the platform.',
    purpose: 'Use this module to review and maintain promotional information.',
    features: [
      'Review available promotions.',
      'Create promotional offers when available.',
      'Update offer information.',
      'Review offer details and availability.',
    ],
    steps: [
      'Open Promotions & Offers from the sidebar.',
      'Review the existing promotional offers.',
      'Select an offer to view its details.',
      'Use the available option to create or update an offer.',
      'Review the offer information carefully.',
      'Save the changes and verify the updated details.',
    ],
    tip: 'Check offer details and applicable conditions before publishing or updating a promotion.',
  },
  {
    id: 'bookings',
    title: 'Booking Management',
    description: 'Booking details and status management',
    icon: CalendarDays,
    overview:
      'Booking Management allows administrators to review booking records, monitor booking statuses and access booking details.',
    purpose: 'Use this module to track bookings and review booking-related information.',
    features: [
      'View booking records.',
      'Search for individual bookings.',
      'Review booking details.',
      'Monitor booking statuses.',
      'Review available booking-related actions.',
    ],
    steps: [
      'Open Booking Management from the sidebar.',
      'Review the booking list.',
      'Use the available search and filters to find a booking.',
      'Select the booking to open its details.',
      'Review customer and helper information.',
      'Check the booking status and other available details.',
      'Use the available actions according to the booking situation.',
      'Verify the booking information after completing an action.',
    ],
    tip: 'Always review the booking status and booking details before performing a booking-related action.',
  },
  {
    id: 'disputes',
    title: 'Dispute Management',
    description: 'Review and resolve customer disputes',
    icon: AlertCircle,
    overview:
      'Dispute Management helps administrators review disputes raised in connection with platform services and bookings.',
    purpose: 'Use this module to investigate reported issues and manage dispute decisions.',
    features: [
      'View dispute records.',
      'Filter disputes by available criteria.',
      'Review dispute details.',
      'Check customer and helper information.',
      'Review dispute status and category.',
      'Manage available dispute decisions.',
    ],
    steps: [
      'Open Dispute Management from the sidebar.',
      'Review the available dispute records.',
      'Use the available filters to find a specific dispute.',
      'Select a dispute to view its details.',
      'Review the reported issue and related booking information.',
      'Check the customer and helper details.',
      'Review the dispute history and current status.',
      'Take the appropriate action using the available options.',
    ],
    tip: 'Review the reported issue and supporting information carefully before making a dispute decision.',
  },
  {
    id: 'payments',
    title: 'Payments',
    description: 'Payment records and transactions',
    icon: Wallet,
    overview:
      'The Payments module provides access to payment-related records and transaction information.',
    purpose:
      'Use this module to review payment information and monitor available transaction statuses.',
    features: [
      'View payment records.',
      'Review transaction details.',
      'Check payment statuses.',
      'Search available payment information.',
    ],
    steps: [
      'Open Payments from the sidebar.',
      'Review the available payment records.',
      'Search for the required payment using available options.',
      'Select a payment record to view its details.',
      'Review the transaction information and payment status.',
      'Use the available information when investigating a payment-related query.',
    ],
    tip: 'Check the transaction details and current payment status before responding to payment-related queries.',
  },
  {
    id: 'reports',
    title: 'Reports & Analytics',
    description: 'Reports and platform performance',
    icon: ClipboardList,
    overview:
      'Reports & Analytics provides administrative reporting and available platform performance information.',
    purpose: 'Use this module to review platform information and understand business activity.',
    features: [
      'View available reports.',
      'Review platform activity information.',
      'Check available performance summaries.',
      'Use available reporting filters.',
    ],
    steps: [
      'Open Reports & Analytics from the sidebar.',
      'Review the available reports.',
      'Select the report you want to view.',
      'Apply available filters if required.',
      'Review the displayed information.',
      'Use the available export option if provided.',
    ],
    tip: 'Check the selected date range and filters before interpreting a report.',
  },
  {
    id: 'notifications',
    title: 'Notifications & Activity',
    description: 'Notifications and activity updates',
    icon: Activity,
    overview:
      'Notifications & Activity helps administrators review notifications and monitor available activity updates.',
    purpose: 'Use this module to stay informed about important platform events.',
    features: [
      'View notifications.',
      'Review read and unread messages.',
      'Monitor activity updates.',
      'Check available notification information.',
    ],
    steps: [
      'Open Notifications & Activity from the sidebar.',
      'Review the available notifications.',
      'Identify unread notifications.',
      'Open a notification to review its information.',
      'Use the available controls to manage notification status.',
      'Check the activity information when further details are needed.',
    ],
    tip: 'Review important notifications regularly so that administrative updates are not missed.',
  },
  {
    id: 'audit',
    title: 'Audit Logs',
    description: 'Administrative activity records',
    icon: FileText,
    overview: 'Audit Logs provides a record of administrative activities performed in the system.',
    purpose:
      'Use this module to review recorded activities and track important administrative actions.',
    features: [
      'Review recorded audit logs.',
      'Check available activity details.',
      'Monitor administrative actions.',
      'Use available search and filtering options.',
    ],
    steps: [
      'Open Audit Logs from the sidebar or the available navigation option.',
      'Review the recorded activity list.',
      'Search or filter records when those options are available.',
      'Select a record to review its available details.',
      'Check the activity information and related timestamps.',
      'Use the records when investigating administrative activities.',
    ],
    tip: 'Audit logs are useful for tracking administrative actions. Review the recorded details carefully.',
  },
  {
    id: 'admin',
    title: 'Admin Management',
    description: 'Administrator accounts and access',
    icon: ShieldCheck,
    overview:
      'Admin Management is used to manage administrator accounts and administrative access.',
    purpose: 'Use this module to review administrator accounts and maintain appropriate access.',
    features: [
      'Review administrator accounts.',
      'Check administrator information.',
      'Manage available administrative access options.',
      'Review account roles and permissions where available.',
    ],
    steps: [
      'Open Admin Management from the sidebar.',
      'Review the available administrator records.',
      'Select an administrator to review their information.',
      'Check the assigned access and permissions.',
      'Use the available options to make authorized changes.',
      'Verify the updated administrator information.',
    ],
    tip: 'Administrative access should be provided only to authorized users.',
  },
  {
    id: 'legal',
    title: 'Legal Content',
    description: 'Policies and legal documents',
    icon: FileText,
    overview:
      'Legal Content provides access to the legal documents and policy-related information managed through the admin panel.',
    purpose: 'Use this module to review and manage available legal content.',
    features: [
      'Review available legal documents.',
      'View policy-related information.',
      'Manage available legal content.',
      'Check updated document information.',
    ],
    steps: [
      'Open Legal Content from the sidebar.',
      'Review the available documents and policies.',
      'Select the document you want to review.',
      'Check the existing content carefully.',
      'Use the available options to update content when authorized.',
      'Review the saved information.',
    ],
    tip: 'Review legal content carefully and obtain the required approval before publishing changes.',
  },
  {
    id: 'settings',
    title: 'Settings',
    description: 'Profile, security and application preferences',
    icon: Settings,
    overview:
      'Settings allows administrators to manage their profile information and available application preferences.',
    purpose:
      'Use this module to configure personal preferences and review account security options.',
    features: [
      'General profile settings.',
      'Notification preferences.',
      'Security settings.',
      'Appearance and theme settings.',
      'Activity information.',
      'Application information.',
      'Help documentation.',
    ],
    steps: [
      'Open Settings from the sidebar.',
      'Select the required settings section.',
      'Review the existing information.',
      'Update the required preference using the available controls.',
      'Save changes when a save option is provided.',
      'Verify that the updated preference is applied correctly.',
    ],
    tip: 'Review your security and notification preferences regularly. Use only your authorized account.',
  },
]

const HelpSettings = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedId, setSelectedId] = useState('dashboard')

  const filteredSections = useMemo(() => {
    const search = searchTerm.trim().toLowerCase()

    if (!search) return guideSections

    return guideSections.filter(
      (section) =>
        section.title.toLowerCase().includes(search) ||
        section.description.toLowerCase().includes(search) ||
        section.overview.toLowerCase().includes(search),
    )
  }, [searchTerm])

  const selectedSection = guideSections.find((section) => section.id === selectedId)

  const handleSearch = (value: string) => {
    setSearchTerm(value)

    if (!value.trim()) return

    const firstMatch = guideSections.find(
      (section) =>
        section.title.toLowerCase().includes(value.toLowerCase()) ||
        section.description.toLowerCase().includes(value.toLowerCase()),
    )

    if (firstMatch) {
      setSelectedId(firstMatch.id)
    }
  }

  return (
    <SettingsCard
      title="Help"
      description="Find guidance and step-by-step instructions for using the MyDOSTH Admin Panel."
      icon={<BookOpen size={22} className="text-[var(--primary-color)]" />}
    >
      <div className="space-y-5">
        {/* Search and Documentation Summary */}
        <div className="space-y-4">
          <div className="relative">
            <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search admin modules..."
              aria-label="Search admin documentation"
              className="
                w-full rounded-xl border border-slate-200
                bg-white py-3 pl-11 pr-10 text-sm
                text-slate-800 outline-none
                transition-colors
                placeholder:text-slate-400
                focus:border-[var(--primary-color)]
                focus:ring-2 focus:ring-[var(--primary-color)]/10
                dark:border-slate-700 dark:bg-slate-900
                dark:text-slate-100
              "
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                className="
                  absolute right-3 top-1/2 -translate-y-1/2
                  rounded-md p-1 text-slate-400
                  hover:bg-slate-100 hover:text-slate-700
                  dark:hover:bg-slate-800 dark:hover:text-white
                "
              >
                <X size={17} />
              </button>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div
              className="
                flex items-center gap-3 rounded-xl
                border border-slate-200 bg-white p-4
                dark:border-slate-700 dark:bg-slate-900
              "
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-[var(--primary-color)]">
                <BookOpen size={21} />
              </div>

              <div>
                <p className="text-lg font-bold text-slate-800 dark:text-white">
                  {guideSections.length}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Documentation Modules</p>
              </div>
            </div>

            <div
              className="
                flex items-center gap-3 rounded-xl
                border border-slate-200 bg-white p-4
                dark:border-slate-700 dark:bg-slate-900
              "
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-[var(--primary-color)]">
                <CheckCircle2 size={21} />
              </div>

              <div>
                <p className="text-lg font-bold text-slate-800 dark:text-white">Step-by-step</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Admin Instructions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Documentation Layout */}
        <div
          className="
            grid min-h-[520px] grid-cols-1 gap-4
            lg:grid-cols-[260px_minmax(0,1fr)]
          "
        >
          {/* Left Navigation */}
          <aside
            className="
              flex flex-col overflow-hidden rounded-xl
              border border-slate-200 bg-white
              dark:border-slate-700 dark:bg-slate-900
            "
          >
            <div className="border-b border-slate-200 p-4 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Documentation</h3>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Select a module to learn more.
              </p>
            </div>

            {/* <div className="max-h-[420px] space-y-1 overflow-y-auto p-2 lg:max-h-[650px]"> */}
            <div className="help-custom-scrollbar max-h-[420px] space-y-1 overflow-y-auto overflow-x-hidden p-2 lg:max-h-[650px]">
              {filteredSections.length > 0 ? (
                filteredSections.map((section) => {
                  const Icon = section.icon
                  const isActive = selectedId === section.id

                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => setSelectedId(section.id)}
                      aria-pressed={isActive}
                      className={`
                        flex w-full items-center gap-3 rounded-lg
                        px-3 py-3 text-left transition-all duration-200
                        ${
                          isActive
                            ? 'bg-primary-soft text-[var(--primary-color)]'
                            : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                        }
                      `}
                    >
                      <Icon size={18} className="shrink-0" />

                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">{section.title}</span>
                      </span>

                      <ChevronRight size={16} className="shrink-0 opacity-60" />
                    </button>
                  )
                })
              ) : (
                <div className="px-3 py-8 text-center">
                  <Search size={25} className="mx-auto text-slate-400" />
                  <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                    No modules found
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Try another search term.
                  </p>
                </div>
              )}
            </div>
          </aside>

          {/* Right Documentation Content */}
          <main
            className="
              min-w-0 overflow-hidden rounded-xl
              border border-slate-200 bg-white
              dark:border-slate-700 dark:bg-slate-900
            "
          >
            {selectedSection ? (
              <>
                {/* Module Header */}
                <div
                  className="
                    border-b border-slate-200 p-5
                    dark:border-slate-700 sm:p-6
                  "
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="
                        flex h-12 w-12 shrink-0 items-center
                        justify-center rounded-xl bg-primary-soft
                        text-[var(--primary-color)]
                      "
                    >
                      {(() => {
                        const Icon = selectedSection.icon
                        return <Icon size={25} />
                      })()}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                          {selectedSection.title}
                        </h2>

                        <span
                          className="
                            rounded-md bg-primary-soft px-2 py-1
                            text-[10px] font-semibold
                            text-[var(--primary-color)]
                          "
                        >
                          ADMIN GUIDE
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                        {selectedSection.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Documentation Body */}
                {/* <div className="max-h-[700px] space-y-6 overflow-y-auto p-5 sm:p-6"> */}
                <div className="help-custom-scrollbar max-h-[700px] space-y-6 overflow-y-auto overflow-x-hidden p-5 sm:p-6">
                  {/* Overview */}
                  <section>
                    <div className="mb-3 flex items-center gap-2">
                      <BookOpen size={19} className="text-[var(--primary-color)]" />
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white">Overview</h3>
                    </div>

                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                      {selectedSection.overview}
                    </p>
                  </section>

                  {/* Purpose */}
                  <section>
                    <h3 className="mb-2 text-sm font-bold text-slate-800 dark:text-white">
                      Purpose of this module
                    </h3>

                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                      {selectedSection.purpose}
                    </p>
                  </section>

                  {/* Features */}
                  <section>
                    <div className="mb-3 flex items-center gap-2">
                      <CheckCircle2 size={19} className="text-[var(--primary-color)]" />

                      <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                        Available Features
                      </h3>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      {selectedSection.features.map((feature) => (
                        <div
                          key={feature}
                          className="
                            flex items-start gap-2 rounded-lg
                            border border-slate-200 p-3
                            dark:border-slate-700
                          "
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-[var(--primary-color)]"
                          />

                          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Step by Step Instructions */}
                  <section>
                    <div className="mb-4 flex items-center gap-2">
                      <ClipboardList size={19} className="text-[var(--primary-color)]" />

                      <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                        Step-by-Step Instructions
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {selectedSection.steps.map((step, index) => (
                        <div
                          key={`${selectedSection.id}-${index}`}
                          className="flex items-start gap-3"
                        >
                          <div
                            className="
                              flex h-7 w-7 shrink-0 items-center
                              justify-center rounded-full
                              bg-primary-soft text-xs font-bold
                              text-[var(--primary-color)]
                            "
                          >
                            {index + 1}
                          </div>

                          <p className="pt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Important Tip */}
                  <section
                    className="
                      rounded-xl border border-amber-200
                      bg-amber-50 p-4
                      dark:border-amber-900/60
                      dark:bg-amber-950/20
                    "
                  >
                    <div className="flex items-start gap-3">
                      <Lightbulb
                        size={20}
                        className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
                      />

                      <div>
                        <h3 className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                          Important Tip
                        </h3>

                        <p className="mt-1 text-sm leading-relaxed text-amber-800/80 dark:text-amber-200/80">
                          {selectedSection.tip}
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Bottom Navigation */}
                  <div
                    className="
                      flex flex-wrap items-center justify-between
                      gap-3 border-t border-slate-200 pt-5
                      dark:border-slate-700
                    "
                  >
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      MyDOSTH Admin Documentation
                    </p>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={guideSections.findIndex((item) => item.id === selectedId) === 0}
                        onClick={() => {
                          const index = guideSections.findIndex((item) => item.id === selectedId)
                          setSelectedId(guideSections[index - 1].id)
                          setSearchTerm('')
                        }}
                        className="
                          rounded-lg border border-slate-200
                          px-3 py-2 text-xs font-medium
                          text-slate-600 transition-colors
                          hover:bg-slate-50
                          disabled:cursor-not-allowed disabled:opacity-40
                          dark:border-slate-700 dark:text-slate-300
                          dark:hover:bg-slate-800
                        "
                      >
                        Previous
                      </button>

                      <button
                        type="button"
                        disabled={
                          guideSections.findIndex((item) => item.id === selectedId) ===
                          guideSections.length - 1
                        }
                        onClick={() => {
                          const index = guideSections.findIndex((item) => item.id === selectedId)
                          setSelectedId(guideSections[index + 1].id)
                          setSearchTerm('')
                        }}
                        className="
                          inline-flex items-center gap-2 rounded-lg
                          bg-[var(--primary-color)] px-3 py-2
                          text-xs font-semibold text-white
                          transition-opacity hover:opacity-90
                          disabled:cursor-not-allowed disabled:opacity-40
                        "
                      >
                        Next Module
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex min-h-[400px] flex-col items-center justify-center p-6 text-center">
                <BookOpen size={40} className="text-slate-400" />

                <h3 className="mt-4 text-base font-semibold text-slate-800 dark:text-white">
                  Select a Documentation Module
                </h3>

                <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                  Choose a module from the documentation menu to view its overview, features and
                  instructions.
                </p>
              </div>
            )}
          </main>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-center gap-2 pt-1">
          <BookOpen size={15} className="text-[var(--primary-color)]" />

          <p className="text-xs text-slate-500 dark:text-slate-400">
            MyDOSTH Admin Panel | Help Documentation
          </p>
        </div>
      </div>
    </SettingsCard>
  )
}

export default HelpSettings
