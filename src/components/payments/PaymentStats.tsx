import { Wallet, CheckCircle, Clock, XCircle } from 'lucide-react'

const stats = [
  {
    title: 'Total Payments',
    amount: '₹2,48,750',
    growth: '↑ 12%',
    icon: Wallet,
    color: 'blue',
    bg: 'bg-blue-50',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    title: 'Successful Payments',
    amount: '₹2,35,200',
    growth: '↑ 95%',
    icon: CheckCircle,
    color: 'green',
    bg: 'bg-green-50',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    title: 'Pending Payments',
    amount: '₹8,550',
    growth: '↑ 3%',
    icon: Clock,
    color: 'orange',
    bg: 'bg-orange-50',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
  },
  {
    title: 'Failed Payments',
    amount: '₹4,000',
    growth: '↑ 2%',
    icon: XCircle,
    color: 'purple',
    bg: 'bg-purple-50',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
]

const PaymentStats = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.title}
            className={`${item.bg} rounded-xl p-5 border border-gray-100 shadow-sm`}
          >
            <div className="flex items-center gap-4">
              <div className={`${item.iconBg} p-4 rounded-xl`}>
                <Icon size={30} className={item.iconColor} />
              </div>

              <div>
                <p className="text-sm text-gray-600 font-medium">{item.title}</p>

                <h2 className="text-2xl font-bold text-gray-900 mt-1">{item.amount}</h2>

                <p className="text-sm text-green-600 mt-2 font-semibold">{item.growth}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default PaymentStats
