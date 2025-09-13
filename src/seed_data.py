import os
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from src.main import app
from src.models import db, User, Song, Playlist, PlaylistSong, UserLike, ListeningHistory
from datetime import datetime, date

def seed_database():
    with app.app_context():
        # Clear existing data
        db.drop_all()
        db.create_all()
        
        # Create sample users
        user1 = User(
            username='ahmed_music',
            email='ahmed@example.com',
            display_name='أحمد محمد'
        )
        user1.set_password('password123')
        
        user2 = User(
            username='sara_beats',
            email='sara@example.com',
            display_name='سارة أحمد',
            is_premium=True
        )
        user2.set_password('password123')
        
        db.session.add_all([user1, user2])
        db.session.commit()
        
        # Create sample songs
        songs_data = [
            {
                'title': 'ROCKSTAR',
                'artist': 'leal, reddy ricch',
                'album': 'Please Excuse Me For Being Antisocial',
                'duration': 212,
                'genre': 'Hip-Hop',
                'release_date': date(2019, 12, 6),
                'play_count': 15420
            },
            {
                'title': 'Desires',
                'artist': 'Drake',
                'album': 'Dark Lane Demo Tapes',
                'duration': 248,
                'genre': 'Hip-Hop',
                'release_date': date(2020, 5, 1),
                'play_count': 12350
            },
            {
                'title': 'Time',
                'artist': 'Tetline',
                'album': 'Midnight Vibes',
                'duration': 195,
                'genre': 'Electronic',
                'release_date': date(2021, 3, 15),
                'play_count': 8920
            },
            {
                'title': 'How Do You Sleep?',
                'artist': 'Sam Smith',
                'album': 'Love Goes',
                'duration': 231,
                'genre': 'Pop',
                'release_date': date(2019, 7, 19),
                'play_count': 18750
            },
            {
                'title': 'Future Nostalgia',
                'artist': 'Dua Lipa',
                'album': 'Future Nostalgia',
                'duration': 183,
                'genre': 'Pop',
                'release_date': date(2020, 3, 27),
                'play_count': 22100
            },
            {
                'title': 'After Hours',
                'artist': 'The Weeknd',
                'album': 'After Hours',
                'duration': 361,
                'genre': 'R&B',
                'release_date': date(2020, 3, 20),
                'play_count': 19800
            },
            {
                'title': 'Positions',
                'artist': 'Ariana Grande',
                'album': 'Positions',
                'duration': 172,
                'genre': 'Pop',
                'release_date': date(2020, 10, 30),
                'play_count': 16500
            },
            {
                'title': 'Blinding Lights',
                'artist': 'The Weeknd',
                'album': 'After Hours',
                'duration': 200,
                'genre': 'Synthpop',
                'release_date': date(2019, 11, 29),
                'play_count': 35600
            },
            {
                'title': 'Watermelon Sugar',
                'artist': 'Harry Styles',
                'album': 'Fine Line',
                'duration': 174,
                'genre': 'Pop',
                'release_date': date(2019, 12, 13),
                'play_count': 28900
            },
            {
                'title': 'The Box',
                'artist': 'Roddy Ricch',
                'album': 'Please Excuse Me For Being Antisocial',
                'duration': 196,
                'genre': 'Hip-Hop',
                'release_date': date(2019, 12, 6),
                'play_count': 31200
            }
        ]
        
        songs = []
        for song_data in songs_data:
            song = Song(**song_data)
            songs.append(song)
        
        db.session.add_all(songs)
        db.session.commit()
        
        # Create sample playlists
        playlist1 = Playlist(
            name='قائمة التشغيل المفضلة',
            description='أفضل الأغاني التي أحبها',
            user_id=user1.id,
            is_public=True
        )
        
        playlist2 = Playlist(
            name='أغاني الصباح',
            description='موسيقى لبداية يوم جميل',
            user_id=user1.id,
            is_public=False
        )
        
        playlist3 = Playlist(
            name='موسيقى التركيز',
            description='أغاني تساعد على التركيز والإنتاجية',
            user_id=user2.id,
            is_public=True
        )
        
        db.session.add_all([playlist1, playlist2, playlist3])
        db.session.commit()
        
        # Add songs to playlists
        playlist_songs = [
            PlaylistSong(playlist_id=playlist1.id, song_id=songs[0].id, position=1),
            PlaylistSong(playlist_id=playlist1.id, song_id=songs[3].id, position=2),
            PlaylistSong(playlist_id=playlist1.id, song_id=songs[7].id, position=3),
            PlaylistSong(playlist_id=playlist2.id, song_id=songs[4].id, position=1),
            PlaylistSong(playlist_id=playlist2.id, song_id=songs[8].id, position=2),
            PlaylistSong(playlist_id=playlist3.id, song_id=songs[2].id, position=1),
            PlaylistSong(playlist_id=playlist3.id, song_id=songs[5].id, position=2),
        ]
        
        db.session.add_all(playlist_songs)
        
        # Add some user likes
        likes = [
            UserLike(user_id=user1.id, song_id=songs[0].id),
            UserLike(user_id=user1.id, song_id=songs[3].id),
            UserLike(user_id=user1.id, song_id=songs[7].id),
            UserLike(user_id=user2.id, song_id=songs[4].id),
            UserLike(user_id=user2.id, song_id=songs[8].id),
        ]
        
        db.session.add_all(likes)
        
        # Add listening history
        history = [
            ListeningHistory(user_id=user1.id, song_id=songs[0].id, duration_played=212),
            ListeningHistory(user_id=user1.id, song_id=songs[3].id, duration_played=180),
            ListeningHistory(user_id=user2.id, song_id=songs[4].id, duration_played=183),
            ListeningHistory(user_id=user2.id, song_id=songs[7].id, duration_played=200),
        ]
        
        db.session.add_all(history)
        db.session.commit()
        
        print("Database seeded successfully!")
        print(f"Created {len(songs)} songs")
        print(f"Created {User.query.count()} users")
        print(f"Created {Playlist.query.count()} playlists")

if __name__ == '__main__':
    seed_database()

