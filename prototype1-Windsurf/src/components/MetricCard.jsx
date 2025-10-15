function MetricCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  subtitle, 
  iconBgColor = 'bg-blue-100',
  iconColor = 'text-blue-600',
  isPercentage = false
}) {
  const getTrendColor = () => {
    switch (trend) {
      case 'positive':
        return 'text-green-600'
      case 'negative':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const formatValue = (val) => {
    if (isPercentage) return val
    if (typeof val === 'number') {
      return `$${Math.abs(val).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    }
    return val
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-2">{title}</p>
          <div className="flex items-baseline space-x-2">
            <h3 className={`text-2xl font-bold ${getTrendColor()}`}>
              {formatValue(value)}
            </h3>
          </div>
          {subtitle && (
            <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`${iconBgColor} p-3 rounded-lg`}>
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>
      </div>
    </div>
  )
}

export default MetricCard
