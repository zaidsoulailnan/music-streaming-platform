import { useState } from 'react'
import Sidebar from './components/Sidebar'
import HomePage from './components/HomePage'
import SearchPage from './components/SearchPage'
import LibraryPage from './components/LibraryPage'
import MusicPlayer from './components/MusicPlayer'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('home')

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage />
      case 'search':
        return <SearchPage />
      case 'library':
      case 'liked':
      case 'downloaded':
        return <LibraryPage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="h-screen bg-background text-foreground flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 flex flex-col">
        {renderContent()}
      </main>
      <MusicPlayer />
    </div>
  )
}

export default App
