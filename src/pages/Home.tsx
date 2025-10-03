import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { coinData, formatNumber, formatVolume, formatSupply } from '../data/coinData'

const Home: React.FC = () => {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'rank' | 'price' | 'change' | 'marketCap'>('rank')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [filteredCoins, setFilteredCoins] = useState(coinData)
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table')

  useEffect(() => {
    let filtered = coinData.filter(coin =>
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    )

    filtered.sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case 'rank':
          comparison = a.rank - b.rank
          break
        case 'price':
          comparison = a.price - b.price
          break
        case 'change':
          comparison = a.priceChange24h - b.priceChange24h
          break
        case 'marketCap':
          comparison = a.marketCap - b.marketCap
          break
      }
      return sortDirection === 'asc' ? comparison : -comparison
    })

    setFilteredCoins(filtered)
  }, [searchTerm, sortBy, sortDirection])

  const handleSort = (column: typeof sortBy) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortDirection('asc')
    }
  }

  // Calculate total market cap and volume
  const totalMarketCap = coinData.reduce((acc, coin) => acc + coin.marketCap, 0)
  const totalVolume = coinData.reduce((acc, coin) => acc + coin.volume24h, 0)
  const btcDominance = ((coinData[0]?.marketCap / totalMarketCap) * 100).toFixed(1)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Stats */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Today's Cryptocurrency Prices by Market Cap
              </h1>
              <p className="text-gray-600">
                The global crypto market cap is {formatNumber(totalMarketCap)}, a 2.34% increase over the last day.
              </p>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2 mt-4 lg:mt-0">
              <button
                onClick={() => setViewMode('table')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  viewMode === 'table'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <svg className="w-1 h-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  viewMode === 'grid'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <svg className="w-1 h-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Market Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-500 uppercase font-medium">Market Cap</span>
                <svg className="w-1 h-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <p className="text-xl font-bold text-gray-900">{formatNumber(totalMarketCap)}</p>
              <p className="text-xs text-green-600 mt-1 font-medium">+2.34%</p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-500 uppercase font-medium">24h Volume</span>
                <svg className="w-1 h-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <p className="text-xl font-bold text-gray-900">${formatVolume(totalVolume)}</p>
              <p className="text-xs text-green-600 mt-1 font-medium">+5.67%</p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-500 uppercase font-medium">BTC Dominance</span>
                <svg className="w-1 h-1 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
                </svg>
              </div>
              <p className="text-xl font-bold text-gray-900">{btcDominance}%</p>
              <p className="text-xs text-red-600 mt-1 font-medium">-0.12%</p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-500 uppercase font-medium">Cryptocurrencies</span>
                <svg className="w-1 h-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-xl font-bold text-gray-900">{coinData.length}</p>
              <p className="text-xs text-gray-500 mt-1">Tracked</p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search cryptocurrencies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
              <svg className="absolute left-4 top-3.5 w-1 h-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <select className="px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
              <option>All Categories</option>
              <option>DeFi</option>
              <option>NFT</option>
              <option>Metaverse</option>
              <option>Gaming</option>
            </select>

            <select className="px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
              <option>Show 50 Results</option>
              <option>Show 100 Results</option>
              <option>Show All</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {viewMode === 'table' ? (
          /* Table View */
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      #
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort('price')}
                        className="text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 flex items-center gap-1"
                      >
                        Price
                        {sortBy === 'price' && (
                          <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort('change')}
                        className="text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 flex items-center gap-1"
                      >
                        24h %
                        {sortBy === 'change' && (
                          <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      7d %
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort('marketCap')}
                        className="text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 flex items-center gap-1"
                      >
                        Market Cap
                        {sortBy === 'marketCap' && (
                          <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Volume(24h)
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Circulating Supply
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last 7 Days
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredCoins.map((coin, index) => (
                    <tr
                      key={coin.id}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onMouseEnter={() => setHoveredRow(index)}
                      onMouseLeave={() => setHoveredRow(null)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-600">
                          {coin.rank}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Link
                          to={`/currencies/${coin.id}`}
                          className="flex items-center gap-3 group"
                        >
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-xs shadow-sm"
                            style={{ backgroundColor: (coin as any).color || '#6B7280' }}
                          >
                            {(coin as any).icon}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                              {coin.name}
                            </div>
                            <div className="text-xs text-gray-500">{coin.symbol}</div>
                          </div>
                        </Link>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-semibold text-gray-900">
                          {coin.price < 1 ? `$${coin.price.toFixed(6)}` : formatNumber(coin.price)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          coin.priceChange24h >= 0
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {coin.priceChange24h >= 0 ? '↑' : '↓'} {Math.abs(coin.priceChange24h).toFixed(2)}%
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          ↑ 5.23%
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">
                          {formatNumber(coin.marketCap)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-600">
                          ${formatVolume(coin.volume24h)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">{formatSupply(coin.circulatingSupply)}</span>
                          <span className="text-xs ml-1 text-gray-400">{coin.symbol}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <svg className="w-24 h-8" viewBox="0 0 100 32">
                          <polyline
                            fill="none"
                            stroke={coin.priceChange24h >= 0 ? '#10b981' : '#ef4444'}
                            strokeWidth="2"
                            points={coin.priceChange24h >= 0
                              ? "2,28 12,24 22,26 32,18 42,22 52,14 62,16 72,12 82,8 98,4"
                              : "2,4 12,8 22,6 32,14 42,10 52,18 62,16 72,20 82,24 98,28"}
                          />
                        </svg>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCoins.map((coin, index) => (
              <Link
                key={coin.id}
                to={`/currencies/${coin.id}`}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all hover:border-blue-500 group"
                onMouseEnter={() => setHoveredRow(index)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm"
                      style={{ backgroundColor: (coin as any).color || '#6B7280' }}
                    >
                      {(coin as any).icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {coin.name}
                      </h3>
                      <p className="text-sm text-gray-500">{coin.symbol}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    #{coin.rank}
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {coin.price < 1 ? `$${coin.price.toFixed(6)}` : formatNumber(coin.price)}
                    </p>
                    <p className={`text-sm font-medium mt-1 ${
                      coin.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {coin.priceChange24h >= 0 ? '↑' : '↓'} {Math.abs(coin.priceChange24h).toFixed(2)}%
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-100">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Market Cap</span>
                      <span className="font-medium text-gray-900">{formatNumber(coin.marketCap)}</span>
                    </div>
                    <div className="flex justify-between text-sm mt-2">
                      <span className="text-gray-500">Volume 24h</span>
                      <span className="font-medium text-gray-900">${formatVolume(coin.volume24h)}</span>
                    </div>
                  </div>

                  <div className="pt-3">
                    <svg className="w-full h-12" viewBox="0 0 100 48">
                      <polyline
                        fill="none"
                        stroke={coin.priceChange24h >= 0 ? '#10b981' : '#ef4444'}
                        strokeWidth="2"
                        points={coin.priceChange24h >= 0
                          ? "2,44 12,40 22,42 32,34 42,38 52,30 62,32 72,28 82,24 98,20"
                          : "2,20 12,24 22,22 32,30 42,26 52,34 62,32 72,36 82,40 98,44"}
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
              Previous
            </button>
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white">1</button>
            <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
              2
            </button>
            <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
              3
            </button>
            <span className="px-3 text-gray-500">...</span>
            <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
              10
            </button>
            <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
              Next
            </button>
          </div>
          <p className="text-sm text-gray-500">
            Showing 1-12 of 120 cryptocurrencies
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home