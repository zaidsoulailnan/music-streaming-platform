from flask import Blueprint, request, jsonify
from src.models import db, Song, Playlist, PlaylistSong

playlists_bp = Blueprint('playlists', __name__)

@playlists_bp.route('/playlists', methods=['GET'])
def get_playlists():
    """Get all playlists with optional filtering"""
    try:
        user_id = request.args.get('user_id', type=int)
        is_public = request.args.get('is_public', type=bool)
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        
        query = Playlist.query
        
        if user_id:
            query = query.filter(Playlist.user_id == user_id)
        if is_public is not None:
            query = query.filter(Playlist.is_public == is_public)
        
        playlists = query.paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'playlists': [playlist.to_dict() for playlist in playlists.items],
            'total': playlists.total,
            'pages': playlists.pages,
            'current_page': page
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@playlists_bp.route('/playlists/<int:playlist_id>', methods=['GET'])
def get_playlist(playlist_id):
    """Get a specific playlist with its songs"""
    try:
        playlist = Playlist.query.get_or_404(playlist_id)
        
        # Get songs in the playlist ordered by position
        playlist_songs = PlaylistSong.query.filter_by(playlist_id=playlist_id)\
                                          .order_by(PlaylistSong.position)\
                                          .all()
        
        playlist_data = playlist.to_dict()
        playlist_data['songs'] = [ps.to_dict() for ps in playlist_songs]
        
        return jsonify(playlist_data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@playlists_bp.route('/playlists', methods=['POST'])
def create_playlist():
    """Create a new playlist"""
    try:
        data = request.get_json()
        
        playlist = Playlist(
            name=data['name'],
            description=data.get('description'),
            user_id=data['user_id'],
            is_public=data.get('is_public', False),
            cover_image_url=data.get('cover_image_url')
        )
        
        db.session.add(playlist)
        db.session.commit()
        
        return jsonify(playlist.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@playlists_bp.route('/playlists/<int:playlist_id>', methods=['PUT'])
def update_playlist(playlist_id):
    """Update a playlist"""
    try:
        playlist = Playlist.query.get_or_404(playlist_id)
        data = request.get_json()
        
        if 'name' in data:
            playlist.name = data['name']
        if 'description' in data:
            playlist.description = data['description']
        if 'is_public' in data:
            playlist.is_public = data['is_public']
        if 'cover_image_url' in data:
            playlist.cover_image_url = data['cover_image_url']
        
        db.session.commit()
        
        return jsonify(playlist.to_dict())
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@playlists_bp.route('/playlists/<int:playlist_id>', methods=['DELETE'])
def delete_playlist(playlist_id):
    """Delete a playlist"""
    try:
        playlist = Playlist.query.get_or_404(playlist_id)
        
        db.session.delete(playlist)
        db.session.commit()
        
        return jsonify({'message': 'Playlist deleted successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@playlists_bp.route('/playlists/<int:playlist_id>/songs', methods=['POST'])
def add_song_to_playlist(playlist_id):
    """Add a song to a playlist"""
    try:
        data = request.get_json()
        song_id = data['song_id']
        
        # Check if playlist exists
        playlist = Playlist.query.get_or_404(playlist_id)
        
        # Check if song exists
        song = Song.query.get_or_404(song_id)
        
        # Check if song is already in playlist
        existing = PlaylistSong.query.filter_by(
            playlist_id=playlist_id, 
            song_id=song_id
        ).first()
        
        if existing:
            return jsonify({'error': 'Song already in playlist'}), 400
        
        # Get the next position
        max_position = db.session.query(db.func.max(PlaylistSong.position))\
                                .filter_by(playlist_id=playlist_id)\
                                .scalar() or 0
        
        playlist_song = PlaylistSong(
            playlist_id=playlist_id,
            song_id=song_id,
            position=max_position + 1
        )
        
        db.session.add(playlist_song)
        db.session.commit()
        
        return jsonify(playlist_song.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@playlists_bp.route('/playlists/<int:playlist_id>/songs/<int:song_id>', methods=['DELETE'])
def remove_song_from_playlist(playlist_id, song_id):
    """Remove a song from a playlist"""
    try:
        playlist_song = PlaylistSong.query.filter_by(
            playlist_id=playlist_id,
            song_id=song_id
        ).first_or_404()
        
        db.session.delete(playlist_song)
        db.session.commit()
        
        return jsonify({'message': 'Song removed from playlist'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@playlists_bp.route('/playlists/<int:playlist_id>/reorder', methods=['PUT'])
def reorder_playlist_songs(playlist_id):
    """Reorder songs in a playlist"""
    try:
        data = request.get_json()
        song_orders = data['song_orders']  # List of {'song_id': int, 'position': int}
        
        for order in song_orders:
            playlist_song = PlaylistSong.query.filter_by(
                playlist_id=playlist_id,
                song_id=order['song_id']
            ).first()
            
            if playlist_song:
                playlist_song.position = order['position']
        
        db.session.commit()
        
        return jsonify({'message': 'Playlist reordered successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

