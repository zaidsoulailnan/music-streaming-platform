from flask import Blueprint, request, jsonify
from src.models import db, User, Song, Playlist
from sqlalchemy import or_

search_bp = Blueprint('search', __name__)

@search_bp.route('/search', methods=['GET'])
def search_all():
    """Search across songs, artists, albums, and playlists"""
    try:
        query = request.args.get('q', '').strip()
        if not query:
            return jsonify({'error': 'Search query is required'}), 400
        
        limit = request.args.get('limit', 10, type=int)
        
        # Search songs
        songs = Song.query.filter(
            or_(
                Song.title.ilike(f'%{query}%'),
                Song.artist.ilike(f'%{query}%'),
                Song.album.ilike(f'%{query}%')
            )
        ).limit(limit).all()
        
        # Search playlists (public only)
        playlists = Playlist.query.filter(
            Playlist.is_public == True,
            or_(
                Playlist.name.ilike(f'%{query}%'),
                Playlist.description.ilike(f'%{query}%')
            )
        ).limit(limit).all()
        
        # Get unique artists from songs
        artists = db.session.query(Song.artist).filter(
            Song.artist.ilike(f'%{query}%')
        ).distinct().limit(limit).all()
        
        # Get unique albums from songs
        albums = db.session.query(Song.album, Song.artist).filter(
            Song.album.ilike(f'%{query}%'),
            Song.album.isnot(None)
        ).distinct().limit(limit).all()
        
        return jsonify({
            'songs': [song.to_dict() for song in songs],
            'playlists': [playlist.to_dict() for playlist in playlists],
            'artists': [{'name': artist[0]} for artist in artists],
            'albums': [{'name': album[0], 'artist': album[1]} for album in albums],
            'query': query
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@search_bp.route('/search/songs', methods=['GET'])
def search_songs():
    """Search specifically for songs"""
    try:
        query = request.args.get('q', '').strip()
        if not query:
            return jsonify({'error': 'Search query is required'}), 400
        
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        
        songs = Song.query.filter(
            or_(
                Song.title.ilike(f'%{query}%'),
                Song.artist.ilike(f'%{query}%'),
                Song.album.ilike(f'%{query}%')
            )
        ).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'songs': [song.to_dict() for song in songs.items],
            'total': songs.total,
            'pages': songs.pages,
            'current_page': page,
            'query': query
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@search_bp.route('/search/artists', methods=['GET'])
def search_artists():
    """Search for artists"""
    try:
        query = request.args.get('q', '').strip()
        if not query:
            return jsonify({'error': 'Search query is required'}), 400
        
        limit = request.args.get('limit', 20, type=int)
        
        # Get artists with their song counts
        artists = db.session.query(
            Song.artist,
            db.func.count(Song.id).label('song_count')
        ).filter(
            Song.artist.ilike(f'%{query}%')
        ).group_by(Song.artist).limit(limit).all()
        
        return jsonify({
            'artists': [
                {
                    'name': artist[0],
                    'song_count': artist[1]
                } for artist in artists
            ],
            'query': query
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@search_bp.route('/search/albums', methods=['GET'])
def search_albums():
    """Search for albums"""
    try:
        query = request.args.get('q', '').strip()
        if not query:
            return jsonify({'error': 'Search query is required'}), 400
        
        limit = request.args.get('limit', 20, type=int)
        
        # Get albums with their song counts
        albums = db.session.query(
            Song.album,
            Song.artist,
            db.func.count(Song.id).label('song_count'),
            db.func.min(Song.release_date).label('release_date')
        ).filter(
            Song.album.ilike(f'%{query}%'),
            Song.album.isnot(None)
        ).group_by(Song.album, Song.artist).limit(limit).all()
        
        return jsonify({
            'albums': [
                {
                    'name': album[0],
                    'artist': album[1],
                    'song_count': album[2],
                    'release_date': album[3].isoformat() if album[3] else None
                } for album in albums
            ],
            'query': query
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@search_bp.route('/search/playlists', methods=['GET'])
def search_playlists():
    """Search for public playlists"""
    try:
        query = request.args.get('q', '').strip()
        if not query:
            return jsonify({'error': 'Search query is required'}), 400
        
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        
        playlists = Playlist.query.filter(
            Playlist.is_public == True,
            or_(
                Playlist.name.ilike(f'%{query}%'),
                Playlist.description.ilike(f'%{query}%')
            )
        ).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'playlists': [playlist.to_dict() for playlist in playlists.items],
            'total': playlists.total,
            'pages': playlists.pages,
            'current_page': page,
            'query': query
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@search_bp.route('/search/suggestions', methods=['GET'])
def get_search_suggestions():
    """Get search suggestions based on partial query"""
    try:
        query = request.args.get('q', '').strip()
        if not query or len(query) < 2:
            return jsonify({'suggestions': []})
        
        limit = request.args.get('limit', 5, type=int)
        
        # Get song title suggestions
        song_suggestions = db.session.query(Song.title).filter(
            Song.title.ilike(f'{query}%')
        ).distinct().limit(limit).all()
        
        # Get artist suggestions
        artist_suggestions = db.session.query(Song.artist).filter(
            Song.artist.ilike(f'{query}%')
        ).distinct().limit(limit).all()
        
        suggestions = []
        suggestions.extend([{'text': s[0], 'type': 'song'} for s in song_suggestions])
        suggestions.extend([{'text': s[0], 'type': 'artist'} for s in artist_suggestions])
        
        # Remove duplicates and limit
        seen = set()
        unique_suggestions = []
        for suggestion in suggestions:
            if suggestion['text'] not in seen:
                seen.add(suggestion['text'])
                unique_suggestions.append(suggestion)
                if len(unique_suggestions) >= limit:
                    break
        
        return jsonify({'suggestions': unique_suggestions})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

