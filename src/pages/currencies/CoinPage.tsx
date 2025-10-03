import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import PriceChart from '../../components/charts/PriceChart'
import TimeFrameSelector from '../../components/TimeFrameSelector'

const CoinPage: React.FC = () => {
  const { coinId } = useParams<{ coinId: string }>()
  const [activeTab, setActiveTab] = useState('Price')
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D')

  const tabs = ['Price', 'Market cap']

  return (
    <div className="min-h-screen" style={{background: '#f0f2f5', color: '#34495e'}}>
      <div className="container mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8 p-6 rounded-3xl" style={{
          background: '#f0f2f5',
          boxShadow: '7px 7px 15px #d1d9e6, -7px -7px 15px #ffffff'
        }}>
          <h1 className="text-3xl font-bold mb-3 capitalize" style={{color: '#34495e'}}>
            {coinId?.toUpperCase()} / USD
          </h1>
          <div className="text-2xl font-bold" style={{color: '#27ae60'}}>
            $1,032.7
            <span className="text-sm ml-2" style={{color: '#27ae60'}}>+2.45%</span>
          </div>
        </div>

        {/* Chart Container */}
        <div className="rounded-3xl overflow-hidden" style={{
          background: '#f0f2f5',
          boxShadow: '7px 7px 15px #d1d9e6, -7px -7px 15px #ffffff'
        }}>
          {/* Top Controls */}
          <div className="flex items-center justify-between p-6" style={{borderBottom: '1px solid #d1d9e6'}}>
            <div className="flex rounded-2xl p-1" style={{
              background: '#f0f2f5',
              boxShadow: 'inset 7px 7px 15px #d1d9e6, inset -7px -7px 15px #ffffff'
            }}>
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-6 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300`}
                  style={activeTab === tab ? {
                    background: '#3498db',
                    color: '#ffffff',
                    boxShadow: '0 4px 12px rgba(52, 152, 219, 0.3)'
                  } : {
                    color: '#7f8c8d',
                    background: 'transparent'
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== tab) {
                      e.target.style.color = '#34495e';
                      e.target.style.background = '#f0f2f5';
                      e.target.style.boxShadow = '3px 3px 8px #d1d9e6, -3px -3px 8px #ffffff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab) {
                      e.target.style.color = '#7f8c8d';
                      e.target.style.background = 'transparent';
                      e.target.style.boxShadow = 'none';
                    }
                  }}
                >
                  <span className="relative z-10">{tab}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200" style={{
                background: '#3498db',
                color: '#ffffff',
                boxShadow: '4px 4px 12px #d1d9e6, -4px -4px 12px #ffffff'
              }} onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '6px 6px 16px #d1d9e6, -6px -6px 16px #ffffff';
              }} onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '4px 4px 12px #d1d9e6, -4px -4px 12px #ffffff';
              }}>
                <span>📈</span>
                <span>TradingView</span>
              </button>

              {/* <select className="bg-gray-700 text-white px-3 py-1.5 rounded-md text-sm border border-gray-600 focus:border-blue-500 focus:outline-none">
                <option>Compare with</option>
                <option>Bitcoin (BTC)</option>
                <option>Ethereum (ETH)</option>
                <option>USD Coin (USDC)</option>
              </select> */}

              <TimeFrameSelector
                selectedTimeframe={selectedTimeframe}
                onTimeframeChange={setSelectedTimeframe}
              />
            </div>
          </div>

          {/* Chart Area */}
          <div className="relative">
            {activeTab === 'Price' && (
              <PriceChart
                data={[]}
                timeframe={selectedTimeframe}
                height={500}
              />
            )}

            {activeTab === 'Market cap' && (
              <div className="h-[500px] flex flex-col items-center justify-center" style={{
                background: 'linear-gradient(135deg, #f0f2f5 0%, #e8ecf1 100%)',
                color: '#7f8c8d'
              }}>
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center" style={{
                    background: '#f0f2f5',
                    boxShadow: '7px 7px 15px #d1d9e6, -7px -7px 15px #ffffff'
                  }}>
                    <span className="text-2xl">📊</span>
                  </div>
                  <h3 className="text-xl font-semibold" style={{color: '#34495e'}}>Market Cap Chart</h3>
                  <p className="max-w-md" style={{color: '#7f8c8d'}}>
                    Interactive market capitalization visualization is coming soon.
                    Track the total market value of {coinId?.toUpperCase()} over time.
                  </p>

                  <div className="flex items-center justify-center space-x-2 mt-6">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{background: '#3498db'}}></div>
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{background: '#3498db', animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{background: '#3498db', animationDelay: '0.4s'}}></div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Trading Volume' && (
              <div className="h-[500px] flex items-center justify-center" style={{color: '#7f8c8d'}}>
                <p>Trading Volume chart coming soon...</p>
              </div>
            )}


            {/* Price Display Overlay */}
            <div className="absolute top-4 right-4 px-4 py-2 rounded-xl text-sm font-bold" style={{
              background: '#27ae60',
              color: '#ffffff',
              boxShadow: '4px 4px 12px rgba(39, 174, 96, 0.3)'
            }}>
              <div className="text-base">1032.7</div>
              <div className="text-xs opacity-80">1030.0</div>
            </div>
          </div>

          {/* Bottom Time Axis Labels */}
          <div className="px-4 py-2 text-xs" style={{color: '#7f8c8d', borderTop: '1px solid #d1d9e6'}}>
            <div className="flex justify-between">
              <span>Jan '18</span>
              <span>Jul '18</span>
              <span>Jan '19</span>
              <span>Jul '19</span>
              <span>Jan '20</span>
              <span>Jul '20</span>
              <span>Jan '21</span>
              <span>Jul '21</span>
              <span>Jan '22</span>
              <span>Jul '22</span>
              <span>Jan '23</span>
              <span>Jul '23</span>
              <span>Jan '24</span>
              <span>Jul '24</span>
              <span>Jan '25</span>
              <span>Jul '25</span>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-3xl p-6 transition-all duration-300 hover:transform hover:-translate-y-1" style={{
            background: '#f0f2f5',
            boxShadow: '7px 7px 15px #d1d9e6, -7px -7px 15px #ffffff'
          }}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium" style={{color: '#7f8c8d'}}>24h Volume</h3>
              <span style={{color: '#3498db'}}>📈</span>
            </div>
            <p className="text-2xl font-bold" style={{color: '#34495e'}}>$2.4B</p>
            <div className="text-xs mt-1" style={{color: '#27ae60'}}>+5.2%</div>
          </div>
          <div className="rounded-3xl p-6 transition-all duration-300 hover:transform hover:-translate-y-1" style={{
            background: '#f0f2f5',
            boxShadow: '7px 7px 15px #d1d9e6, -7px -7px 15px #ffffff'
          }}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium" style={{color: '#7f8c8d'}}>Market Cap</h3>
              <span style={{color: '#9b59b6'}}>💎</span>
            </div>
            <p className="text-2xl font-bold" style={{color: '#34495e'}}>$156.8B</p>
            <div className="text-xs mt-1" style={{color: '#27ae60'}}>+2.1%</div>
          </div>
          <div className="rounded-3xl p-6 transition-all duration-300 hover:transform hover:-translate-y-1" style={{
            background: '#f0f2f5',
            boxShadow: '7px 7px 15px #d1d9e6, -7px -7px 15px #ffffff'
          }}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium" style={{color: '#7f8c8d'}}>Circulating Supply</h3>
              <span style={{color: '#f39c12'}}>🪙</span>
            </div>
            <p className="text-2xl font-bold" style={{color: '#34495e'}}>151.9M {coinId?.toUpperCase()}</p>
            <div className="text-xs mt-1" style={{color: '#7f8c8d'}}>Max: 200M</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoinPage
