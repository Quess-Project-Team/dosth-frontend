// import type { ReactNode } from 'react'

// interface SettingsCardProps {
//   title: string
//   description?: string
//   icon?: ReactNode
//   children: ReactNode
//   className?: string
// }

// const SettingsCard = ({
//   title,
//   description,
//   icon,
//   children,
//   className = '',
// }: SettingsCardProps) => {
//   return (
//     <section
//       className={`
//         rounded-2xl border border-[#E9E5F2]
//         bg-white p-5 shadow-sm
//         transition-shadow duration-200
//         hover:shadow-md
//         dark:border-[#39354F]
//         dark:bg-[#211F32]
//         ${className}
//       `}
//     >
//       {/* Card Header */}
//       <div className="mb-6 flex items-start gap-3">
//         {icon && (
//           <div className="
//             flex h-11 w-11 shrink-0
//             items-center justify-center rounded-xl
//             bg-[#F0EDFA] text-[#5145A5]
//             dark:bg-[#302B48] dark:text-[#A99BF5]
//           ">
//             {icon}
//           </div>
//         )}

//         <div className="min-w-0 flex-1">
//           <h2 className="text-lg font-bold tracking-tight text-[#25243A] dark:text-[#F2F0FA]">
//             {title}
//           </h2>

//           {description && (
//             <p className="mt-1 text-sm leading-6 text-[#77748D] dark:text-[#AAA5C0]">
//               {description}
//             </p>
//           )}
//         </div>
//       </div>

//       {/* Card Content */}
//       <div>
//         {children}
//       </div>
//     </section>
//   )
// }

// export default SettingsCard

import type { ReactNode } from 'react'

interface SettingsCardProps {
  title: string
  description?: string
  icon?: ReactNode
  children: ReactNode
  className?: string
}

const SettingsCard = ({
  title,
  description,
  icon,
  children,
  className = '',
}: SettingsCardProps) => {
  return (
    <section
      className={`
        rounded-2xl border border-slate-200
        bg-white p-5 shadow-sm
        transition-all duration-200
        hover:shadow-md
        dark:border-slate-800
        dark:bg-slate-900
        ${className}
      `}
    >
      {/* Card Header */}
      <div className="mb-6 flex items-start gap-3">
        {icon && (
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: 'var(--primary-color-soft)',
              color: 'var(--primary-color)',
            }}
          >
            {icon}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            {title}
          </h2>

          {description && (
            <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export default SettingsCard
