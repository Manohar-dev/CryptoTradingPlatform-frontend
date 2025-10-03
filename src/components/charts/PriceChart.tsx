import React from 'react'
import ReactECharts from 'echarts-for-react'

interface PriceDataPoint {
  timestamp: number
  price: number
}

interface PriceChartProps {
  data: PriceDataPoint[]
  timeframe: string
  height?: number
}

const PriceChart: React.FC<PriceChartProps> = ({
  data,
  timeframe,
  height = 400,
}) => {
  // Generate sample data if no data provided
  const generateSampleData = (): PriceDataPoint[] => {
    const now = Date.now()
    const sampleData: PriceDataPoint[] = []

    for (let i = 100; i >= 0; i--) {
      const timestamp = now - i * 1000 * 60 * 15 // 15-minute intervals
      const basePrice = 1020
      const volatility = 50
      const price =
        basePrice + Math.sin(i * 0.1) * volatility + (Math.random() - 0.5) * 20

      sampleData.push({
        timestamp,
        price: Math.round(price * 100) / 100,
      })
    }

    return sampleData
  }

  const chartData = data.length > 0 ? data : generateSampleData()

  // Prepare data for ECharts
  const xAxisData = chartData.map(point => {
    const date = new Date(point.timestamp)
    return timeframe === '1D'
      ? date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  })

  const seriesData = chartData.map(point => point.price)

  // Determine line color based on price trend
  const firstPrice = seriesData[0]
  const lastPrice = seriesData[seriesData.length - 1]
  const isPositive = lastPrice >= firstPrice
  const lineColor = isPositive ? '#00D4AA' : '#FF6B6B'
  const areaColor = isPositive
    ? {
        type: 'linear',
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [
          { offset: 0, color: 'rgba(0, 212, 170, 0.3)' },
          { offset: 1, color: 'rgba(0, 212, 170, 0.05)' },
        ],
      }
    : {
        type: 'linear',
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [
          { offset: 0, color: 'rgba(255, 107, 107, 0.3)' },
          { offset: 1, color: 'rgba(255, 107, 107, 0.05)' },
        ],
      }

  const option = {
    backgroundColor: 'transparent',
    grid: {
      left: '50',
      right: '80',
      top: '20',
      bottom: '60',
      containLabel: false,
    },
    xAxis: {
      type: 'category',
      data: xAxisData,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: '#6B7280',
        fontSize: 11,
        margin: 15,
      },
      boundaryGap: false,
    },
    yAxis: {
      type: 'value',
      position: 'right',
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: '#6B7280',
        fontSize: 11,
        formatter: (value: number) => {
          if (value >= 1000) {
            return (value / 1000).toFixed(1) + 'K'
          }
          return value.toFixed(0)
        },
      },
      splitLine: {
        lineStyle: {
          color: '#374151',
          type: 'dashed',
          width: 1,
        },
      },
    },
    series: [
      {
        name: 'Price',
        type: 'line',
        data: seriesData,
        smooth: true,
        symbol: 'none',
        lineStyle: {
          color: lineColor,
          width: 2,
        },
        areaStyle: areaColor,
        emphasis: {
          focus: 'series',
        },
      },
    ],
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(17, 24, 39, 0.95)',
      borderColor: '#374151',
      borderWidth: 1,
      textStyle: {
        color: '#F9FAFB',
      },
      formatter: (params: Array<{ value: number; dataIndex: number }>) => {
        const point = params[0]
        const price = point.value.toFixed(2)
        const time = xAxisData[point.dataIndex]
        return `
          <div style="padding: 8px;">
            <div style="color: #9CA3AF; font-size: 12px;">${time}</div>
            <div style="color: ${lineColor}; font-size: 14px; font-weight: bold;">$${price}</div>
          </div>
        `
      },
    },
  }

  return (
    <div className="w-full">
      <ReactECharts
        option={option}
        style={{ height: `${height}px`, width: '100%' }}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  )
}

export default PriceChart
