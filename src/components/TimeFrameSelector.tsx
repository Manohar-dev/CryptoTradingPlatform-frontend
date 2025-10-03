import React from 'react'

interface TimeFrameSelectorProps {
  selectedTimeframe: string
  onTimeframeChange: (timeframe: string) => void
}

const TimeFrameSelector: React.FC<TimeFrameSelectorProps> = ({
  selectedTimeframe,
  onTimeframeChange,
}) => {
  const timeframes = [
    { label: '1D', value: '1D' },
    { label: '7D', value: '7D' },
    { label: '1M', value: '1M' },
    { label: '1Y', value: '1Y' },
    { label: 'All', value: 'ALL' },
    { label: 'LOG', value: 'LOG' },
  ]

  return (
    <div className="flex space-x-1 bg-gray-800 rounded-lg p-1">
      {timeframes.map(timeframe => (
        <button
          key={timeframe.value}
          onClick={() => onTimeframeChange(timeframe.value)}
          className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
            selectedTimeframe === timeframe.value
              ? 'bg-blue-600 text-white'
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
          }`}
        >
          {timeframe.label}
        </button>
      ))}
    </div>
  )
}

export default TimeFrameSelector
