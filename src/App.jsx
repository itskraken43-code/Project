import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


function App() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">
        <h1 className="text-4xl font-bold text-blue-600">
          Hello React!
        </h1>

        <p className="text-gray-600 mt-4">
          My React and Tailwind CSS setup is working.
        </p>

        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg mt-6 hover:bg-blue-700">
          Get Started
        </button>
      </div>
    </div>
  )
}

export default App
