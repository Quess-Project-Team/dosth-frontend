import { Headphones, Mail, MessageCircle, BookOpen } from 'lucide-react'

import SettingsCard from '../../../components/settings/SettingsCard'

const HelpSettings = () => {
  return (
    <SettingsCard
      title="Help & Support"
      description="Find assistance and support for using the DOSTH Admin Panel."
      icon={<Headphones size={22} className="text-[var(--primary-color)]" />}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {/* Documentation */}
        <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
          <BookOpen size={25} className="text-[var(--primary-color)]" />

          <h3 className="mt-3 font-semibold text-slate-800 dark:text-white">User Guide</h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Learn how to manage bookings, helpers, payments and other admin features.
          </p>
        </div>

        {/* Contact Support */}
        <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
          <Headphones size={25} className="text-[var(--primary-color)]" />

          <h3 className="mt-3 font-semibold text-slate-800 dark:text-white">Contact Support</h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Contact your project support team if you need assistance.
          </p>
        </div>

        {/* Email Support */}
        <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
          <Mail size={25} className="text-[var(--primary-color)]" />

          <h3 className="mt-3 font-semibold text-slate-800 dark:text-white">Email Support</h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Contact the administrator for technical support and queries.
          </p>
        </div>

        {/* Feedback */}
        <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
          <MessageCircle size={25} className="text-[var(--primary-color)]" />

          <h3 className="mt-3 font-semibold text-slate-800 dark:text-white">Feedback</h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Share suggestions to improve the DOSTH Admin Panel.
          </p>
        </div>
      </div>
    </SettingsCard>
  )
}

export default HelpSettings
