const API_BASE_URL = '/api';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Songs API
  async getSongs(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/songs${queryString ? `?${queryString}` : ''}`);
  }

  async getSong(id) {
    return this.request(`/songs/${id}`);
  }

  async getTrendingSongs(limit = 10) {
    return this.request(`/songs/trending?limit=${limit}`);
  }

  async getRecentSongs(limit = 10) {
    return this.request(`/songs/recent?limit=${limit}`);
  }

  async playSong(id) {
    return this.request(`/songs/${id}/play`, { method: 'POST' });
  }

  async likeSong(songId, userId) {
    return this.request(`/songs/${songId}/like`, {
      method: 'POST',
      body: JSON.stringify({ user_id: userId }),
    });
  }

  async unlikeSong(songId, userId) {
    return this.request(`/songs/${songId}/unlike`, {
      method: 'DELETE',
      body: JSON.stringify({ user_id: userId }),
    });
  }

  // Search API
  async search(query, limit = 10) {
    return this.request(`/search?q=${encodeURIComponent(query)}&limit=${limit}`);
  }

  async searchSongs(query, page = 1, perPage = 20) {
    return this.request(`/search/songs?q=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}`);
  }

  async searchArtists(query, limit = 20) {
    return this.request(`/search/artists?q=${encodeURIComponent(query)}&limit=${limit}`);
  }

  async searchAlbums(query, limit = 20) {
    return this.request(`/search/albums?q=${encodeURIComponent(query)}&limit=${limit}`);
  }

  async searchPlaylists(query, page = 1, perPage = 20) {
    return this.request(`/search/playlists?q=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}`);
  }

  async getSearchSuggestions(query, limit = 5) {
    return this.request(`/search/suggestions?q=${encodeURIComponent(query)}&limit=${limit}`);
  }

  // Playlists API
  async getPlaylists(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/playlists${queryString ? `?${queryString}` : ''}`);
  }

  async getPlaylist(id) {
    return this.request(`/playlists/${id}`);
  }

  async createPlaylist(data) {
    return this.request('/playlists', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updatePlaylist(id, data) {
    return this.request(`/playlists/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deletePlaylist(id) {
    return this.request(`/playlists/${id}`, { method: 'DELETE' });
  }

  async addSongToPlaylist(playlistId, songId) {
    return this.request(`/playlists/${playlistId}/songs`, {
      method: 'POST',
      body: JSON.stringify({ song_id: songId }),
    });
  }

  async removeSongFromPlaylist(playlistId, songId) {
    return this.request(`/playlists/${playlistId}/songs/${songId}`, {
      method: 'DELETE',
    });
  }

  async reorderPlaylistSongs(playlistId, songOrders) {
    return this.request(`/playlists/${playlistId}/reorder`, {
      method: 'PUT',
      body: JSON.stringify({ song_orders: songOrders }),
    });
  }

  // Users API
  async getUsers() {
    return this.request('/users');
  }

  async getUser(id) {
    return this.request(`/users/${id}`);
  }

  async createUser(data) {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateUser(id, data) {
    return this.request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteUser(id) {
    return this.request(`/users/${id}`, { method: 'DELETE' });
  }
}

export default new ApiService();

