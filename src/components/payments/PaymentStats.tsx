import { Wallet, CheckCircle, Clock, XCircle } from 'lucide-react'

import type { Payment } from '../../types/payment.types'

interface Props {
  payments: Payment[]
}

const PaymentStats = ({ payments }: Props) => {
  const totalAmount = payments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0)

  const successfulAmount = payments
    .filter((p) => p.status === 'Success')
    .reduce((sum, p) => sum + Number(p.amount || 0), 0)

  const pendingAmount = payments
    .filter((p) => p.status === 'Pending')
    .reduce((sum, p) => sum + Number(p.amount || 0), 0)

  const failedAmount = payments
    .filter((p) => p.status === 'Failed')
    .reduce((sum, p) => sum + Number(p.amount || 0), 0)

  const stats = [
    {
      title: 'Total Payments',
      amount: totalAmount,
      icon: Wallet,
      bg: 'bg-blue-50 dark:bg-slate-800',
      iconBg: 'bg-blue-100 dark:bg-blue-900/40',
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Successful Payments',
      amount: successfulAmount,
      icon: CheckCircle,
      bg: 'bg-green-50 dark:bg-slate-800',
      iconBg: 'bg-green-100 dark:bg-green-900/40',
      iconColor: 'text-green-600 dark:text-green-400',
    },
    {
      title: 'Pending Payments',
      amount: pendingAmount,
      icon: Clock,
      bg: 'bg-orange-50 dark:bg-slate-800',
      iconBg: 'bg-orange-100 dark:bg-orange-900/40',
      iconColor: 'text-orange-600 dark:text-orange-400',
    },
    {
      title: 'Failed Payments',
      amount: failedAmount,
      icon: XCircle,
      bg: 'bg-purple-50 dark:bg-slate-800',
      iconBg: 'bg-purple-100 dark:bg-purple-900/40',
      iconColor: 'text-purple-600 dark:text-purple-400',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.title}
            className={`${item.bg} rounded-xl p-5 border border-gray-100 dark:border-slate-700 shadow-sm transition-colors duration-200`}
          >
            <div className="flex items-center gap-4">
              <div className={`${item.iconBg} p-4 rounded-xl`}>
                <Icon size={30} className={item.iconColor} />
              </div>

              <div>
                <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">{item.title}</p>

                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  â‚¹{item.amount.toLocaleString('en-IN')}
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
