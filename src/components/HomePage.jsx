import { Play, MoreHorizontal } from 'lucide-react'
import '../App.css'

const HomePage = () => {
  const recentlyPlayed = [
    { id: 1, title: 'ROCKSTAR', artist: 'leal, reddy ricch', image: '/src/assets/u6uKM98wHEJa.jpg' },
    { id: 2, title: 'Desires', artist: 'Dritke', image: '/src/assets/7jRiW5Pa8vgd.jpg' },
    { id: 3, title: 'Time', artist: 'Tetline', image: '/src/assets/jWcgRztZWBFK.jpg' },
    { id: 4, title: 'Ta Rc...', artist: 'Ta flee', image: '/src/assets/xtLWPwRrPkw1.jpg' }
  ]

  const recommendedAlbums = [
    { id: 1, title: 'Future Nostalgia', artist: 'Dua Lipa', image: '/src/assets/u6uKM98wHEJa.jpg' },
    { id: 2, title: 'After Hours', artist: 'The Weeknd', image: '/src/assets/7jRiW5Pa8vgd.jpg' },
    { id: 3, title: 'Positions', artist: 'Ariana Grande', image: '/src/assets/jWcgRztZWBFK.jpg' }
  ]

  const trendingNow = [
    { id: 1, title: 'ROKSTAR', artist: 'leal, reddy ricch', rank: 1 },
    { id: 2, title: 'The Box', artist: 'freddy ricch', rank: 2 },
    { id: 3, title: 'Suge', artist: 'Debaby', rank: 3 },
    { id: 4, title: 'Blinding Lights', artist: 'The Weeknd', rank: 4 },
    { id: 5, title: 'Watermelon Sugar', artist: 'Harry Styles', rank: 5 }
  ]

  return (
    <div className="flex-1 p-6 pb-24 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">مرحباً بك مرة أخرى</h1>
        <p className="text-muted-foreground">اكتشف موسيقى جديدة واستمتع بأغانيك المفضلة</p>
      </div>

      {/* Recently Played */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">تم تشغيلها مؤخراً</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {recentlyPlayed.map((item) => (
            <div key={item.id} className="music-card group relative">
              <div className="aspect-square bg-muted rounded-lg mb-3 relative overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20"></div>
                <button className="play-button absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <Play size={16} />
                </button>
              </div>
              <h3 className="font-medium text-sm truncate">{item.title}</h3>
              <p className="text-xs text-muted-foreground truncate">{item.artist}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended for You */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">مقترح لك</h2>
          <button className="text-sm text-muted-foreground hover:text-foreground">عرض الكل</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {recommendedAlbums.map((album) => (
            <div key={album.id} className="music-card group">
              <div className="aspect-square bg-muted rounded-lg mb-3 relative overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-accent/20 to-primary/20"></div>
                <button className="play-button absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <Play size={16} />
                </button>
              </div>
              <h3 className="font-medium text-sm truncate">{album.title}</h3>
              <p className="text-xs text-muted-foreground truncate">{album.artist}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">الشائع الآن</h2>
          <button className="text-sm text-muted-foreground hover:text-foreground">عرض الكل</button>
        </div>
        <div className="bg-card rounded-lg p-4">
          {trendingNow.map((song) => (
            <div key={song.id} className="flex items-center gap-4 p-2 rounded-md hover:bg-muted/50 transition-colors group">
              <span className="text-muted-foreground text-sm w-6">{song.rank}</span>
              <div className="w-10 h-10 bg-muted rounded-md flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium truncate">{song.title}</h4>
                <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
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
      </section>
    </div>
  )
}

export default HomePage

