import React from 'react'

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="bg-white shadow rounded-lg p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            About Liklot
          </h1>
          <div className="prose max-w-none">
            <p className="text-gray-600 mb-4">
              Liklot is a modern web application built with the latest
              technologies to provide a seamless user experience.
            </p>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Technology Stack
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>React 19 with TypeScript for type-safe development</li>
              <li>Vite for lightning-fast development and builds</li>
              <li>Tailwind CSS for utility-first styling</li>
              <li>React Router for client-side routing</li>
              <li>Redux Toolkit for state management</li>
              <li>Axios for HTTP requests</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
