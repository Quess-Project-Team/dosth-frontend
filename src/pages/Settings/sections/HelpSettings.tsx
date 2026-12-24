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

import { Headphones, Mail, MessageCircle, BookOpen, ArrowUpRight } from 'lucide-react'

import SettingsCard from '../../../components/settings/SettingsCard'

const HelpSettings = () => {
  const supportItems = [
    {
      title: 'User Guide',
      description: 'Learn how to manage bookings, helpers, payments and other admin features.',
      icon: BookOpen,
      label: 'Documentation',
    },
    {
      title: 'Contact Support',
      description: 'Contact your project support team if you need assistance with the admin panel.',
      icon: Headphones,
      label: 'Technical Assistance',
    },
    {
      title: 'Email Support',
      description: 'Contact the administrator for technical support and general queries.',
      icon: Mail,
      label: 'Email Assistance',
    },
    {
      title: 'Feedback',
      description: 'Share your suggestions and ideas to help improve the DOSTH Admin Panel.',
      icon: MessageCircle,
      label: 'Suggestions',
    },
  ]

  return (
    <SettingsCard
      title="Help & Support"
      description="Find assistance and support for using the DOSTH Admin Panel."
      icon={<Headphones size={22} className="text-[var(--primary-color)]" />}
    >
      <div className="space-y-5">
        {/* Introduction */}
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
            How can we help you?
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Explore the available support resources below.
          </p>
        </div>

        {/* Support Options */}
        <div className="grid gap-4 sm:grid-cols-2">
          {supportItems.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="
                  group rounded-xl border border-slate-200
                  bg-white p-5 transition-all duration-200
                  hover:border-[var(--primary-color)]
                  hover:shadow-md
                  dark:border-slate-700 dark:bg-slate-900
                  dark:hover:border-[var(--primary-color)]
                "
              >
                <div className="flex items-start justify-between">
                  <div
                    className="
                    flex h-11 w-11 items-center justify-center
                    rounded-xl bg-primary-soft
                    text-[var(--primary-color)]
                  "
                  >
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="
                      text-slate-400 transition-colors
                      group-hover:text-[var(--primary-color)]
                      dark:text-slate-500
                    "
                  />
                </div>

                <h3 className="mt-4 text-sm font-bold text-slate-800 dark:text-slate-100">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs font-medium text-[var(--primary-color)]">{item.label}</p>

                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Support Information */}
        <div
          className="
          rounded-xl border border-slate-200
          bg-slate-50 p-4
          dark:border-slate-700 dark:bg-slate-950
        "
        >
          <div className="flex items-start gap-3">
            <Headphones size={19} className="mt-0.5 shrink-0 text-[var(--primary-color)]" />

            <div>
              <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Need additional assistance?
              </h4>

              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Please connect with your project support team or administrator for further
                assistance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SettingsCard>
  )
}

export default HelpSettings
