// import { Wallet, CheckCircle, Clock, XCircle } from 'lucide-react'

// import type { Payment } from '../../types/payment.types'

// interface Props {
//   payments: Payment[]
// }

// const PaymentStats = ({ payments }: Props) => {
//   const totalAmount = payments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0)

//   const successfulAmount = payments
//     .filter((p) => p.status === 'Success')
//     .reduce((sum, p) => sum + Number(p.amount || 0), 0)

//   const pendingAmount = payments
//     .filter((p) => p.status === 'Pending')
//     .reduce((sum, p) => sum + Number(p.amount || 0), 0)

//   const failedAmount = payments
//     .filter((p) => p.status === 'Failed')
//     .reduce((sum, p) => sum + Number(p.amount || 0), 0)

//   const stats = [
//     {
//       title: 'Total Payments',
//       amount: totalAmount,
//       icon: Wallet,
//       bg: 'bg-blue-50 dark:bg-blue-950/40',
//       iconBg: 'bg-blue-100 dark:bg-slate-700',
//       iconColor: 'bg-blue-100 dark:bg-blue-900/50',
//     },
//     {
//       title: 'Successful Payments',
//       amount: successfulAmount,
//       icon: CheckCircle,
//       bg: 'bg-green-50 dark:bg-slate-800',
//       iconBg: 'bg-green-100 dark:bg-green-900/40',
//       iconColor: 'text-green-600 dark:text-green-400',
//     },
//     {
//       title: 'Pending Payments',
//       amount: pendingAmount,
//       icon: Clock,
//       bg: 'bg-orange-50 dark:bg-slate-800',
//       iconBg: 'bg-orange-100 dark:bg-orange-900/40',
//       iconColor: 'text-orange-600 dark:text-orange-400',
//     },
//     {
//       title: 'Failed Payments',
//       amount: failedAmount,
//       icon: XCircle,
//       bg: 'bg-purple-50 dark:bg-slate-800',
//       iconBg: 'bg-purple-100 dark:bg-purple-900/40',
//       iconColor: 'text-purple-600 dark:text-purple-400',
//     },
//   ]

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
//       {stats.map((item) => {
//         const Icon = item.icon

//         return (
//           <div
//             key={item.title}
//             className={`${item.bg} rounded-xl p-5 border border-gray-100 dark:border-slate-700 shadow-sm transition-colors duration-200`}
//           >
//             <div className="flex items-center gap-4">
//               <div className={`${item.iconBg} p-4 rounded-xl`}>
//                 <Icon size={30} className={item.iconColor} />
//               </div>

//               <div>
//                 <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">{item.title}</p>

//                 <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
//                   ₹{item.amount.toLocaleString('en-IN')}
//                 </h2>
//               </div>
//             </div>
//           </div>
//         )
//       })}
//     </div>
//   )
// }

// export default PaymentStats

import { Wallet, CheckCircle, Clock, XCircle } from 'lucide-react'

import type { Payment } from '../../types/payment.types'

interface Props {
  payments: Payment[]
}

const PaymentStats = ({ payments }: Props) => {
  const totalAmount = payments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0)

  const successfulAmount = payments
    .filter((payment) => payment.status === 'Success')
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0)

  const pendingAmount = payments
    .filter((payment) => payment.status === 'Pending')
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0)

  const failedAmount = payments
    .filter((payment) => payment.status === 'Failed')
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0)

  const stats = [
    {
      title: 'Total Payments',
      amount: totalAmount,
      icon: Wallet,
      cardStyle:
        'border-[var(--primary-color)]/15 bg-primary-soft dark:border-[var(--primary-color)]/30 dark:bg-[#263750]',
      iconStyle: 'bg-white/80 text-primary dark:bg-[#34445E] dark:text-white',
      amountStyle: 'text-[#17243D] dark:text-white',
    },
    {
      title: 'Successful Payments',
      amount: successfulAmount,
      icon: CheckCircle,
      cardStyle: 'border-emerald-200 bg-emerald-50/80 dark:border-emerald-900 dark:bg-[#173B37]',
      iconStyle: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/60 dark:text-emerald-300',
      amountStyle: 'text-[#17243D] dark:text-white',
    },
    {
      title: 'Pending Payments',
      amount: pendingAmount,
      icon: Clock,
      cardStyle: 'border-amber-200 bg-amber-50/80 dark:border-amber-900 dark:bg-[#42351F]',
      iconStyle: 'bg-amber-100 text-amber-600 dark:bg-amber-900/60 dark:text-amber-300',
      amountStyle: 'text-[#17243D] dark:text-white',
    },
    {
      title: 'Failed Payments',
      amount: failedAmount,
      icon: XCircle,
      cardStyle: 'border-rose-200 bg-rose-50/80 dark:border-rose-900 dark:bg-[#422B39]',
      iconStyle: 'bg-rose-100 text-rose-600 dark:bg-rose-900/60 dark:text-rose-300',
      amountStyle: 'text-[#17243D] dark:text-white',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.title}
            className={`rounded-2xl border p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${item.cardStyle}`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.iconStyle}`}
              >
                <Icon size={25} strokeWidth={2} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#52627B] dark:text-[#C4D0E0]">
                  {item.title}
                </p>

                <h2 className={`mt-1 text-2xl font-bold tracking-tight ${item.amountStyle}`}>
                  ₹{item.amount.toLocaleString('en-IN')}
                </h2>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default PaymentStats
