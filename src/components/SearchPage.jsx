import { useState, useEffect } from 'react'
import { Search, Mic, TrendingUp } from 'lucide-react'
import '../App.css'
import ApiService from '../services/api'

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('songs')
  const [searchResults, setSearchResults] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults(null)
      return
    }

    setIsLoading(true)
    setError(null)
    
    try {
      const results = await ApiService.search(query)
      setSearchResults(results)
    } catch (err) {
      setError('حدث خطأ أثناء البحث')
      console.error('Search error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const query = e.target.value
    setSearchQuery(query)
    
    // Debounce search
    const timeoutId = setTimeout(() => {
      handleSearch(query)
    }, 500)

    return () => clearTimeout(timeoutId)
  }

  const filters = [
    { id: 'songs', label: 'الأغاني' },
    { id: 'artists', label: 'الفنانين' },
    { id: 'albums', label: 'الألبومات' },
    { id: 'podcasts', label: 'البودكاست' }
  ]

  const recentSearches = [
    'boys like you',
    'maiinaliange',
    'live music'
  ]

  const trendingSearches = [
    { query: 'party hits', trending: true },
    { query: 'john legend', trending: true },
    { query: 'boys don\'t cry', trending: true },
    { query: 'post malone', trending: true }
  ]

  const genres = [
    { name: 'Pop', color: 'bg-gradient-to-br from-pink-500 to-purple-600' },
    { name: 'Rock', color: 'bg-gradient-to-br from-gray-700 to-gray-900' },
    { name: 'Hip-Hop', color: 'bg-gradient-to-br from-yellow-500 to-orange-600' },
    { name: 'Jazz', color: 'bg-gradient-to-br from-blue-500 to-indigo-600' },
    { name: 'Classical', color: 'bg-gradient-to-br from-green-500 to-teal-600' },
    { name: 'Electronic', color: 'bg-gradient-to-br from-purple-500 to-pink-600' }
  ]

  return (
    <div className="flex-1 p-6 pb-24 overflow-y-auto">
      {/* Search Header */}
      <div className="mb-8">
        <div className="relative mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
            <input
              type="text"
              placeholder="ابحث عن الأغاني، الفنانين، الألبومات..."
              value={searchQuery}
              onChange={handleInputChange}
              className="w-full bg-input border border-border rounded-full py-3 pl-12 pr-12 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors">
              <Mic size={20} />
            </button>
          </div>
        </div>

        {/* Search Filters */}
        <div className="flex gap-2 mb-6">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === filter.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search Content */}
      {!searchQuery ? (
        <div className="space-y-8">
          {/* Recent Searches */}
          <section>
            <h2 className="text-xl font-bold mb-4">عمليات البحث الأخيرة</h2>
            <div className="space-y-2">
              {recentSearches.map((search, index) => (
                <button
                  key={index}
                  className="flex items-center gap-3 w-full text-right p-2 rounded-md hover:bg-muted/50 transition-colors"
                >
                  <Search size={16} className="text-muted-foreground" />
                  <span className="text-sm">{search}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Trending Searches */}
          <section>
            <h2 className="text-xl font-bold mb-4">البحث الشائع</h2>
            <div className="grid grid-cols-2 gap-2">
              {trendingSearches.map((item, index) => (
                <button
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-md bg-card hover:bg-card/80 transition-colors text-right"
                >
                  <TrendingUp size={16} className="text-primary" />
                  <span className="text-sm">{item.query}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Browse Genres */}
          <section>
            <h2 className="text-xl font-bold mb-4">تصفح حسب النوع</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {genres.map((genre, index) => (
                <button
                  key={index}
                  className={`${genre.color} rounded-lg p-6 text-white font-bold text-lg hover:scale-105 transition-transform`}
                >
                  {genre.name}
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div>
          {/* Loading State */}
          {isLoading && (
            <div className="text-center py-8">
              <div className="text-muted-foreground">جاري البحث...</div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-8">
              <div className="text-red-400">{error}</div>
            </div>
          )}

          {/* Search Results */}
          {searchResults && !isLoading && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold mb-4">نتائج البحث عن "{searchQuery}"</h2>
              
              {/* Songs Results */}
              {searchResults.songs && searchResults.songs.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">الأغاني</h3>
                  <div className="space-y-2">
                    {searchResults.songs.map((song) => (
                      <div key={song.id} className="flex items-center p-3 rounded-lg hover:bg-muted/50 cursor-pointer">
                        <div className="w-12 h-12 bg-muted rounded mr-3 flex items-center justify-center">
                          <Search className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{song.title}</div>
                          <div className="text-muted-foreground text-sm">{song.artist}</div>
                        </div>
                        <div className="text-muted-foreground text-sm">
                          {Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Artists Results */}
              {searchResults.artists && searchResults.artists.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">الفنانين</h3>
                  <div className="space-y-2">
                    {searchResults.artists.map((artist, index) => (
                      <div key={index} className="flex items-center p-3 rounded-lg hover:bg-muted/50 cursor-pointer">
                        <div className="w-12 h-12 bg-muted rounded-full mr-3 flex items-center justify-center">
                          <TrendingUp className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{artist.name}</div>
                          <div className="text-muted-foreground text-sm">فنان</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Albums Results */}
              {searchResults.albums && searchResults.albums.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">الألبومات</h3>
                  <div className="space-y-2">
                    {searchResults.albums.map((album, index) => (
                      <div key={index} className="flex items-center p-3 rounded-lg hover:bg-muted/50 cursor-pointer">
                        <div className="w-12 h-12 bg-muted rounded mr-3 flex items-center justify-center">
                          <Search className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{album.name}</div>
                          <div className="text-muted-foreground text-sm">{album.artist}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* No Results */}
              {(!searchResults.songs || searchResults.songs.length === 0) &&
               (!searchResults.artists || searchResults.artists.length === 0) &&
               (!searchResults.albums || searchResults.albums.length === 0) && (
                <div className="text-center py-12 text-muted-foreground">
                  <Search size={48} className="mx-auto mb-4 opacity-50" />
                  <p>لم يتم العثور على نتائج لـ "{searchQuery}"</p>
                </div>
              )}
            </div>
          )}

          {/* Default empty state */}
          {!searchResults && !isLoading && !error && (
            <div className="text-center py-12 text-muted-foreground">
              <Search size={48} className="mx-auto mb-4 opacity-50" />
              <p>ابدأ بالكتابة للبحث عن الموسيقى والفنانين والألبومات</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default SearchPage

