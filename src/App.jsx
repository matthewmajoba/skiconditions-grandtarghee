import { useState } from 'react'
import './App.css'
import ResortHeader from './components/ResortHeader'
import SnowAlert from './components/SnowAlert'
import LiveConditions from './components/LiveConditions'
import ElevationDelta from './components/ElevationDelta'
import StatCard from './components/StatCard'
import VillageMap from './components/VillageMap'
import SunriseSunset from './components/SunriseSunset'
import BookTickets from './components/BookTickets'
import BottomNav from './components/BottomNav'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="app">
      <ResortHeader name="Grand Targhee" updatedAgo="2M AGO" />

      <main className="app__content">
        <SnowAlert freshSnow="6" totalSnow="10" isPowderDay={true} />

        <LiveConditions
          temp={24}
          condition="Mostly Cloudy"
          wind={{ speed: 15, unit: 'MPH', direction: 'NW' }}
          visibility="GOOD"
          humidity={78}
        />

        <ElevationDelta summitTemp={18} baseTemp={26} />

        <div className="app__stats">
          <StatCard icon="lifts" label="LIFTS OPEN" value={5} total={5} />
          <StatCard icon="trails" label="TRAILS OPEN" value={97} total={97} />
          <StatCard icon="depth" label="BASE DEPTH" value={84} unit='"' />
        </div>

        <VillageMap />

        <SunriseSunset sunrise="7:14 AM" sunset="5:42 PM" />

        <div className="app__cta">
          <BookTickets />
        </div>
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}

export default App
