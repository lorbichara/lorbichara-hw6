import { Target, TrendingUp, Calendar } from 'lucide-react'

function GoalProgress({ goal }) {
  const isDebtGoal = goal.type === 'debt'
  
  // For debt goals, progress is based on how much has been paid off
  const progress = isDebtGoal
    ? ((goal.current_amount / (goal.current_amount + goal.target_amount)) * 100)
    : ((goal.current_amount / goal.target_amount) * 100)
  
  // For debt goals, we want to show remaining debt
  const displayProgress = isDebtGoal ? 100 - progress : progress
  
  const getProgressColor = () => {
    if (displayProgress >= 80) return 'bg-green-500'
    if (displayProgress >= 50) return 'bg-yellow-500'
    return 'bg-blue-500'
  }

  const getPriorityBadgeColor = () => {
    switch (goal.priority) {
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  const remainingAmount = isDebtGoal 
    ? goal.current_amount 
    : goal.target_amount - goal.current_amount

  return (
    <div className="border border-gray-200 rounded-lg p-5 hover:border-primary-300 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3">
          <div className="bg-primary-100 p-2 rounded-lg mt-1">
            <Target className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{goal.name}</h4>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityBadgeColor()}`}>
                {goal.priority} priority
              </span>
              <span className="text-xs text-gray-500 flex items-center">
                <Calendar className="h-3 w-3 mr-1" />
                {formatDate(goal.target_date)}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-600">
            {isDebtGoal ? 'Remaining' : 'Progress'}
          </p>
          <p className="text-lg font-bold text-gray-900">
            {displayProgress.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full ${getProgressColor()} transition-all duration-500 rounded-full`}
            style={{ width: `${Math.min(displayProgress, 100)}%` }}
          />
        </div>
      </div>

      {/* Amount Details */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-1 text-gray-600">
          <span className="font-medium">Current:</span>
          <span className={isDebtGoal ? 'text-red-600' : 'text-green-600'}>
            ${goal.current_amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        </div>
        <div className="flex items-center space-x-1 text-gray-600">
          <span className="font-medium">{isDebtGoal ? 'Remaining:' : 'Target:'}</span>
          <span className="text-gray-900">
            ${isDebtGoal 
              ? goal.current_amount.toLocaleString('en-US', { minimumFractionDigits: 2 })
              : goal.target_amount.toLocaleString('en-US', { minimumFractionDigits: 2 })
            }
          </span>
        </div>
      </div>

      {/* Additional Info */}
      {remainingAmount > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-center text-xs text-gray-500">
            <TrendingUp className="h-3 w-3 mr-1" />
            <span>
              {isDebtGoal 
                ? `$${remainingAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })} left to pay off`
                : `$${remainingAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })} more needed`
              }
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default GoalProgress
