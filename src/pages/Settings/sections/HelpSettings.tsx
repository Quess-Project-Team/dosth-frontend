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

import { useState } from 'react'
import {
  Headphones,
  Mail,
  MessageCircle,
  BookOpen,
  ArrowUpRight,
  X,
  ChevronDown,
  Send,
  LifeBuoy,
} from 'lucide-react'

import SettingsCard from '../../../components/settings/SettingsCard'

// Replace this with your approved project support email.
const SUPPORT_EMAIL = 'YOUR_SUPPORT_EMAIL@example.com'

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
    description: 'Share your suggestions and ideas to help improve the MyDOSTH Admin Panel.',
    icon: MessageCircle,
    label: 'Suggestions',
  },
]

const faqs = [
  {
    question: 'How can I manage bookings?',
    answer:
      'Open Booking Management from the sidebar. You can search bookings, view booking details and check their current status.',
  },
  {
    question: 'How can I verify helper KYC?',
    answer:
      'Open KYC Verification, select an application, review the submitted documents and approve or reject the application.',
  },
  {
    question: 'How can I manage customer disputes?',
    answer:
      'Open Dispute Management, select a dispute, review its details and take the appropriate action.',
  },
  {
    question: 'How can I check payment details?',
    answer:
      'Open Payments from the sidebar to review available payment records and their statuses.',
  },
  {
    question: 'What should I do if a page is not loading?',
    answer:
      'Refresh the page, check your internet connection and verify that the backend service is running. If the problem continues, contact support.',
  },
]

const HelpSettings = () => {
  const [showAdditionalHelp, setShowAdditionalHelp] = useState(false)

  const [activeItem, setActiveItem] = useState<string | null>(null)
  const [feedbackType, setFeedbackType] = useState('Suggestion')
  const [feedbackSubject, setFeedbackSubject] = useState('')
  const [feedbackMessage, setFeedbackMessage] = useState('')

  const sendSupportEmail = (subject: string, body = '') => {
    const url = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = url
  }

  const handleFeedbackSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!feedbackSubject.trim() || !feedbackMessage.trim()) {
      return
    }

    sendSupportEmail(
      `MyDOSTH Admin Feedback: ${feedbackSubject}`,
      `Feedback Type: ${feedbackType}\n\nSubject: ${feedbackSubject}\n\nDescription:\n${feedbackMessage}`,
    )
  }

  return (
    <SettingsCard
      title="Help & Support"
      description="Find assistance and support for using the MyDOSTH Admin Panel."
      icon={<Headphones size={22} className="text-[var(--primary-color)]" />}
    >
      <div className="space-y-6">
        {/* Introduction */}
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
            How can we help you?
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Explore the available support resources below.
          </p>
        </div>

        {/* Clickable Support Cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {supportItems.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  if (item.title === 'Email Support') {
                    sendSupportEmail('MyDOSTH Admin Support Request')
                  } else {
                    setActiveItem(item.title)
                  }
                }}
                className="
                  group w-full cursor-pointer rounded-xl border
                  border-slate-200 bg-white p-5 text-left
                  transition-all duration-200
                  hover:border-[var(--primary-color)]
                  hover:shadow-md
                  focus-visible:outline-2
                  focus-visible:outline-[var(--primary-color)]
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
              </button>
            )
          })}
        </div>

        {/* FAQ Section */}
        {/* <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
          <div className="mb-4 flex items-center gap-2">
            <LifeBuoy size={20} className="text-[var(--primary-color)]" />
            <h3 className="font-semibold text-slate-800 dark:text-white">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-lg border border-slate-200 p-3 dark:border-slate-700"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-slate-800 dark:text-slate-100">
                  {faq.question}
                  <ChevronDown
                    size={17}
                    className="shrink-0 transition-transform group-open:rotate-180"
                  />
                </summary>

                <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>*/}

        {/* Troubleshooting */}
        {/* <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
          <h3 className="font-semibold text-slate-800 dark:text-white">
            Troubleshooting
          </h3>

          <div className="mt-3 space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <p>• Page not loading: Check the server and refresh the page.</p>
            <p>• Data not displaying: Check the API response in Network.</p>
            <p>• Unauthorized error: Check your login session.</p>
            <p>• Button not responding: Check the button action and browser Console.</p>
          </div>
        </div>*/}

        {/* Support Information */}
        {/* <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
          <div className="flex items-start gap-3">
            <Headphones
              size={19}
              className="mt-0.5 shrink-0 text-[var(--primary-color)]"
            />
            <div>
              <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Need additional assistance?
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Contact your project support team or administrator for further assistance.
              </p>
            </div>
          </div>
        </div>
  */}

        {/* Expandable Additional Assistance */}
        <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
          {/* Clickable Heading */}
          <button
            type="button"
            onClick={() => setShowAdditionalHelp((prev) => !prev)}
            aria-expanded={showAdditionalHelp}
            className="flex w-full items-start justify-between gap-3 text-left"
          >
            <div className="flex items-start gap-3">
              <Headphones size={20} className="mt-0.5 shrink-0 text-[var(--primary-color)]" />

              <div>
                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  Need additional assistance?
                </h4>

                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Contact your project support team or administrator for further assistance.
                </p>
              </div>
            </div>
            <ChevronDown
              size={19}
              className={`shrink-0 text-slate-500 transition-transform duration-200 ${
                showAdditionalHelp ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* FAQ and Troubleshooting Content */}
          {showAdditionalHelp && (
            <div className="mt-5 space-y-5 border-t border-slate-200 pt-5 dark:border-slate-700">
              {/* <div className="max-h-[400px] overflow-y-auto space-y-5 pr-2"> */}
              <div
                className="
    max-h-[400px] overflow-y-auto space-y-5 pr-2
    scrollbar-thin
    scrollbar-thumb-slate-400
    scrollbar-track-slate-100
    dark:scrollbar-thumb-slate-600
    dark:scrollbar-track-slate-900
  "
              >
                {/* Frequently Asked Questions */}
                <div>
                  <div className="mb-4 flex items-center gap-2">
                    <LifeBuoy size={20} className="text-[var(--primary-color)]" />

                    <h3 className="font-semibold text-slate-800 dark:text-white">
                      Frequently Asked Questions
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {faqs.map((faq) => (
                      <details
                        key={faq.question}
                        className="group rounded-lg border border-slate-200 p-3 dark:border-slate-700"
                      >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-slate-800 dark:text-slate-100">
                          {faq.question}

                          <ChevronDown
                            size={17}
                            className="shrink-0 transition-transform group-open:rotate-180"
                          />
                        </summary>

                        <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>

                {/* Troubleshooting */}
                <div className="border-t border-slate-200 pt-5 dark:border-slate-700">
                  <h3 className="font-semibold text-slate-800 dark:text-white">Troubleshooting</h3>

                  <div className="mt-3 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                    <p>• Page not loading: Check the server and refresh the page.</p>
                    <p>• Data not displaying: Check the API response in Network.</p>
                    <p>• Unauthorized error: Check your login session.</p>
                    <p>• Button not responding: Check the button action and browser Console.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Guide, Contact Support and Feedback Modal */}
        {activeItem && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setActiveItem(null)
              }
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="help-modal-title"
              // className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900"
              className="
  max-h-[85vh] w-full max-w-lg
  overflow-y-auto rounded-2xl
  bg-white p-6 shadow-xl
  text-slate-800
  dark:bg-slate-900 dark:text-slate-100
  [scrollbar-width:thin]
  [scrollbar-color:#cbd5e1_transparent]
  dark:[scrollbar-color:#475569_transparent]
"
            >
              <div className="flex items-center justify-between">
                <h2
                  id="help-modal-title"
                  className="text-lg font-bold text-slate-800 dark:text-white"
                >
                  {activeItem}
                </h2>

                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close dialog"
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X size={20} />
                </button>
              </div>

              {activeItem === 'User Guide' && (
                <div className="mt-5 space-y-4">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Follow these instructions to use the MyDOSTH Admin Panel.
                  </p>

                  {[
                    [
                      'Dashboard',
                      'View platform statistics, booking summaries and recent activity.',
                    ],

                    [
                      'Helper Management',
                      'View helper profiles, manage helper accounts and check helper status.',
                    ],

                    [
                      'KYC Verification',
                      'Review helper KYC applications, verify submitted documents and approve or reject applications.',
                    ],

                    [
                      'Customer Management',
                      'View customer profiles, manage customer information and monitor account status.',
                    ],

                    [
                      'User Management',
                      'Manage admin users, user accounts, roles and permissions.',
                    ],

                    [
                      'Categories & Pricing',
                      'Manage service categories, pricing details and category availability.',
                    ],

                    [
                      'Service Configurations',
                      'Configure service-related settings, rules and service availability.',
                    ],

                    [
                      'Promotions & Offers',
                      'Create, update and manage promotional offers and discounts.',
                    ],

                    [
                      'Booking Management',
                      'View bookings, check booking details, monitor booking statuses and manage booking-related actions.',
                    ],

                    [
                      'Dispute Management',
                      'Review customer disputes, investigate reported issues and manage dispute resolutions.',
                    ],

                    [
                      'Payment Management',
                      'View payment records, transaction details and payment statuses.',
                    ],

                    [
                      'Reports & Analytics',
                      'View administrative reports, platform activity and business performance information.',
                    ],

                    [
                      'Notifications & Activity',
                      'View notifications, manage read and unread messages and monitor activity updates.',
                    ],

                    [
                      'Audit Logs',
                      'Review administrative activity logs and track important actions performed in the system.',
                    ],

                    [
                      'Admin Management',
                      'Manage administrator accounts and administrative access.',
                    ],

                    [
                      'Legal Content',
                      'View and manage legal documents, policies and related content.',
                    ],

                    [
                      'Settings',
                      'Manage admin profile information, security, notifications, appearance and application preferences.',
                    ],
                  ].map(([title, description]) => (
                    <div
                      key={title}
                      className="rounded-lg border border-slate-200 p-3 dark:border-slate-700"
                    >
                      <h3 className="text-sm font-semibold text-slate-800 dark:text-white">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeItem === 'Contact Support' && (
                <div className="mt-5 space-y-4">
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    For technical problems, provide the following information to your project
                    support team:
                  </p>

                  <ul className="list-disc space-y-2 pl-5 text-sm text-slate-500 dark:text-slate-400">
                    <li>Admin panel module name.</li>
                    <li>Description of the problem.</li>
                    <li>Steps to reproduce the issue.</li>
                    <li>Screenshot of the error, if available.</li>
                  </ul>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    The project support contact details must be configured by your team.
                  </p>

                  <button
                    type="button"
                    onClick={() => sendSupportEmail('MyDOSTH Admin Support Request')}
                    className="rounded-lg bg-[var(--primary-color)] px-4 py-2 text-sm font-medium text-white"
                  >
                    Email Support
                  </button>
                </div>
              )}

              {activeItem === 'Feedback' && (
                <form onSubmit={handleFeedbackSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
                      Feedback Type
                    </label>
                    <select
                      value={feedbackType}
                      onChange={(event) => setFeedbackType(event.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-transparent p-3 text-sm dark:border-slate-700"
                    >
                      <option>Suggestion</option>
                      <option>Bug Report</option>
                      <option>Improvement</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
                      Subject
                    </label>
                    <input
                      required
                      value={feedbackSubject}
                      onChange={(event) => setFeedbackSubject(event.target.value)}
                      placeholder="Enter feedback subject"
                      className="w-full rounded-lg border border-slate-300 bg-transparent p-3 text-sm dark:border-slate-700"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
                      Description
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={feedbackMessage}
                      onChange={(event) => setFeedbackMessage(event.target.value)}
                      placeholder="Describe your feedback..."
                      className="w-full rounded-lg border border-slate-300 bg-transparent p-3 text-sm dark:border-slate-700"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-lg bg-[var(--primary-color)] px-4 py-2 text-sm font-medium text-white"
                  >
                    <Send size={16} />
                    Send Feedback
                  </button>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Feedback will be prepared in your email application. It is not stored in the
                    admin panel.
                  </p>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </SettingsCard>
  )
}

export default HelpSettings
