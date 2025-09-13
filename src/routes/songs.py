from flask import Blueprint, request, jsonify
from src.models import db, Song, Playlist, PlaylistSong, UserLike
from datetime import datetime, date

songs_bp = Blueprint('songs', __name__)

@songs_bp.route('/songs', methods=['GET'])
def get_songs():
    """Get all songs with optional filtering"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        genre = request.args.get('genre')
        artist = request.args.get('artist')
        search = request.args.get('search')
        
        query = Song.query
        
        if genre:
            query = query.filter(Song.genre.ilike(f'%{genre}%'))
        if artist:
            query = query.filter(Song.artist.ilike(f'%{artist}%'))
        if search:
            query = query.filter(
                db.or_(
                    Song.title.ilike(f'%{search}%'),
                    Song.artist.ilike(f'%{search}%'),
                    Song.album.ilike(f'%{search}%')
                )
            )
        
        songs = query.paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'songs': [song.to_dict() for song in songs.items],
            'total': songs.total,
            'pages': songs.pages,
            'current_page': page
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@songs_bp.route('/songs/<int:song_id>', methods=['GET'])
def get_song(song_id):
    """Get a specific song by ID"""
    try:
        song = Song.query.get_or_404(song_id)
        return jsonify(song.to_dict())
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@songs_bp.route('/songs', methods=['POST'])
def create_song():
    """Create a new song"""
    try:
        data = request.get_json()
        
        song = Song(
            title=data['title'],
            artist=data['artist'],
            album=data.get('album'),
            duration=data.get('duration'),
            genre=data.get('genre'),
            release_date=datetime.strptime(data['release_date'], '%Y-%m-%d').date() if data.get('release_date') else None,
            file_url=data.get('file_url'),
            cover_image_url=data.get('cover_image_url')
        )
        
        db.session.add(song)
        db.session.commit()
        
        return jsonify(song.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@songs_bp.route('/songs/trending', methods=['GET'])
def get_trending_songs():
    """Get trending songs based on play count"""
    try:
        limit = request.args.get('limit', 10, type=int)
        
        songs = Song.query.order_by(Song.play_count.desc()).limit(limit).all()
        
        return jsonify([song.to_dict() for song in songs])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@songs_bp.route('/songs/recent', methods=['GET'])
def get_recent_songs():
    """Get recently added songs"""
    try:
        limit = request.args.get('limit', 10, type=int)
        
        songs = Song.query.order_by(Song.created_at.desc()).limit(limit).all()
        
        return jsonify([song.to_dict() for song in songs])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@songs_bp.route('/songs/<int:song_id>/play', methods=['POST'])
def play_song(song_id):
    """Increment play count for a song"""
    try:
        song = Song.query.get_or_404(song_id)
        song.play_count += 1
        db.session.commit()
        
        return jsonify({'message': 'Play count updated', 'play_count': song.play_count})
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@songs_bp.route('/songs/<int:song_id>/like', methods=['POST'])
def like_song(song_id):
    """Like a song (requires user_id in request)"""
    try:
        data = request.get_json()
        user_id = data.get('user_id')
        
        if not user_id:
            return jsonify({'error': 'user_id is required'}), 400
        
        # Check if already liked
        existing_like = UserLike.query.filter_by(user_id=user_id, song_id=song_id).first()
        if existing_like:
            return jsonify({'error': 'Song already liked'}), 400
        
        like = UserLike(user_id=user_id, song_id=song_id)
        db.session.add(like)
        db.session.commit()
        
        return jsonify({'message': 'Song liked successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@songs_bp.route('/songs/<int:song_id>/unlike', methods=['DELETE'])
def unlike_song(song_id):
    """Unlike a song (requires user_id in request)"""
    try:
        data = request.get_json()
        user_id = data.get('user_id')
        
        if not user_id:
            return jsonify({'error': 'user_id is required'}), 400
        
        like = UserLike.query.filter_by(user_id=user_id, song_id=song_id).first()
        if not like:
            return jsonify({'error': 'Song not liked'}), 404
        
        db.session.delete(like)
        db.session.commit()
        
        return jsonify({'message': 'Song unliked successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

