import { useState } from 'react'
import { Play, MoreHorizontal, Download, Heart, Clock, Grid, List } from 'lucide-react'
import '../App.css'

const LibraryPage = () => {
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('recent')

  const playlists = [
    { id: 1, name: 'قائمة التشغيل المفضلة', songs: 47, duration: '3 ساعات 12 دقيقة', image: null, type: 'playlist' },
    { id: 2, name: 'أغاني الصباح', songs: 23, duration: '1 ساعة 45 دقيقة', image: null, type: 'playlist' },
    { id: 3, name: 'موسيقى التركيز', songs: 35, duration: '2 ساعة 30 دقيقة', image: null, type: 'playlist' },
    { id: 4, name: 'أغاني الرياضة', songs: 28, duration: '1 ساعة 55 دقيقة', image: null, type: 'playlist' }
  ]

  const albums = [
    { id: 1, name: 'Future Nostalgia', artist: 'Dua Lipa', year: 2020, type: 'album' },
    { id: 2, name: 'After Hours', artist: 'The Weeknd', year: 2020, type: 'album' },
    { id: 3, name: 'Positions', artist: 'Ariana Grande', year: 2020, type: 'album' }
  ]

  const podcasts = [
    { id: 1, name: 'The Joe Rogan Experience', episodes: 156, type: 'podcast' },
    { id: 2, name: 'Serial', episodes: 23, type: 'podcast' },
    { id: 3, name: 'This American Life', episodes: 45, type: 'podcast' }
  ]

  const allItems = [...playlists, ...albums, ...podcasts]

  const sortOptions = [
    { id: 'recent', label: 'الأحدث' },
    { id: 'alphabetical', label: 'أبجدياً' },
    { id: 'creator', label: 'المنشئ' },
    { id: 'custom', label: 'ترتيب مخصص' }
  ]

  return (
    <div className="flex-1 p-6 pb-24 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">مكتبتك</h1>
        <div className="flex items-center gap-4">
          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-input border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>

          {/* View Mode Toggle */}
          <div className="flex bg-muted rounded-md p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'grid' ? 'bg-background text-foreground' : 'text-muted-foreground'
              }`}
            >
              <Grid size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'list' ? 'bg-background text-foreground' : 'text-muted-foreground'
              }`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Access */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="music-card group">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-md flex items-center justify-center">
              <Heart size={20} className="text-white" />
            </div>
            <span className="font-medium">الأغاني المحبوبة</span>
          </div>
        </div>
        
        <div className="music-card group">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-md flex items-center justify-center">
              <Download size={20} className="text-white" />
            </div>
            <span className="font-medium">التحميلات</span>
          </div>
        </div>

        <div className="music-card group">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-md flex items-center justify-center">
              <Clock size={20} className="text-white" />
            </div>
            <span className="font-medium">تم تشغيلها مؤخراً</span>
          </div>
        </div>
      </div>

      {/* Library Content */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {allItems.map((item) => (
            <div key={`${item.type}-${item.id}`} className="music-card group">
              <div className="aspect-square bg-muted rounded-lg mb-3 relative overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  {item.type === 'playlist' && <Heart size={24} className="text-muted-foreground" />}
                  {item.type === 'album' && <div className="w-8 h-8 bg-muted-foreground rounded"></div>}
                  {item.type === 'podcast' && <div className="w-8 h-8 bg-accent rounded-full"></div>}
                </div>
                <button className="play-button absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <Play size={16} />
                </button>
              </div>
              <h3 className="font-medium text-sm truncate">{item.name}</h3>
              <p className="text-xs text-muted-foreground truncate">
                {item.type === 'playlist' && `${item.songs} أغنية`}
                {item.type === 'album' && `${item.artist} • ${item.year}`}
                {item.type === 'podcast' && `${item.episodes} حلقة`}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {allItems.map((item) => (
            <div key={`${item.type}-${item.id}`} className="flex items-center gap-4 p-3 rounded-md hover:bg-muted/50 transition-colors group">
              <div className="w-12 h-12 bg-muted rounded-md flex-shrink-0 flex items-center justify-center">
                {item.type === 'playlist' && <Heart size={16} className="text-muted-foreground" />}
                {item.type === 'album' && <div className="w-6 h-6 bg-muted-foreground rounded"></div>}
                {item.type === 'podcast' && <div className="w-6 h-6 bg-accent rounded-full"></div>}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium truncate">{item.name}</h4>
                <p className="text-xs text-muted-foreground truncate">
                  {item.type === 'playlist' && `قائمة تشغيل • ${item.songs} أغنية`}
                  {item.type === 'album' && `ألبوم • ${item.artist}`}
                  {item.type === 'podcast' && `بودكاست • ${item.episodes} حلقة`}
                </p>
              </div>
              <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                <Play size={16} className="text-primary" />
              </button>
              <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal size={16} className="text-muted-foreground" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default LibraryPage

