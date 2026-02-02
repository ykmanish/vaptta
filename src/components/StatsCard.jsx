export default function StatsCard({ title, value, icon, color, description, change }) {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200',
    green: 'bg-green-50 border-green-200',
    purple: 'bg-purple-50 border-purple-200',
    orange: 'bg-orange-50 border-orange-200',
    red: 'bg-red-50 border-red-200'
  }

  const textColors = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
    red: 'text-red-600'
  }

  const changeColors = {
    blue: 'text-blue-700 bg-blue-100',
    green: 'text-green-700 bg-green-100',
    purple: 'text-purple-700 bg-purple-100',
    orange: 'text-orange-700 bg-orange-100',
    red: 'text-red-700 bg-red-100'
  }

  return (
    <div className={`rounded-3xl p-6 border ${colorClasses[color]}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900 mt-2">
            {value}
          </h3>
        </div>
        <div className={`w-12 h-12 rounded-full ${colorClasses[color]} flex items-center justify-center border`}>
          {icon}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">
          {description}
        </div>
        {change && (
          <span className={`px-2 py-1 rounded-lg text-xs font-medium ${changeColors[color]}`}>
            {change}
          </span>
        )}
      </div>
    </div>
  )
}