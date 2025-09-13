import { Home, Search, Library, Heart, Plus, Download } from 'lucide-react'
import '../App.css'

const Sidebar = ({ activeTab, setActiveTab }) => {
  const mainMenuItems = [
    { id: 'home', icon: Home, label: 'الرئيسية' },
    { id: 'search', icon: Search, label: 'البحث' },
    { id: 'library', icon: Library, label: 'مكتبتك' }
  ]

  const libraryItems = [
    { id: 'liked', icon: Heart, label: 'الأغاني المحبوبة' },
    { id: 'downloaded', icon: Download, label: 'التحميلات' }
  ]

  const playlists = [
    'قائمة التشغيل المفضلة',
    'أغاني الصباح',
    'موسيقى التركيز',
    'أغاني الرياضة',
    'موسيقى الاسترخاء'
  ]

  return (
    <div className="w-64 bg-sidebar h-screen flex flex-col border-r border-sidebar-border">
      {/* Logo */}
      <div className="p-6">
        <h1 className="text-2xl font-bold text-sidebar-primary">SoundWave</h1>
      </div>

      {/* Main Menu */}
      <nav className="px-3 mb-6">
        {mainMenuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`sidebar-item w-full ${activeTab === item.id ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Library Section */}
      <div className="px-3 mb-6">
        <div className="flex items-center justify-between mb-3 px-4">
          <span className="text-sm font-medium text-muted-foreground">مكتبتك</span>
          <button className="text-muted-foreground hover:text-foreground">
            <Plus size={16} />
          </button>
        </div>
        {libraryItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`sidebar-item w-full ${activeTab === item.id ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>

      {/* Playlists */}
      <div className="px-3 flex-1 overflow-y-auto">
        <div className="mb-3 px-4">
          <span className="text-sm font-medium text-muted-foreground">قوائم التشغيل</span>
        </div>
        {playlists.map((playlist, index) => (
          <button
            key={index}
            className="sidebar-item w-full text-right"
          >
            <span className="text-sm truncate">{playlist}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default Sidebar

