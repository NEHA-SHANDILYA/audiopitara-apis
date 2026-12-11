# AudioPitara_node
Audio Poadcast App

### AudioPitara Architecture

Start
├─ User Authentication
│  ├─ Register New User
│  ├─ Login
│  └─ Logout
│
├─ Browse Music
│  ├─ View Featured Music
│  ├─ Search Music
│  └─ Filter Music by Genre/Artist
│
├─ Music Playback
│  ├─ Play/Pause Music
│  ├─ Adjust Volume
│  ├─ Skip to Next/Previous Track
│  ├─ Repeat Track/Playlist
│  ├─ Shuffle Tracks
│  └─ Display Current Playback Status
│
├─ Create/Manage Playlists
│  ├─ Create New Playlist
│  ├─ Add/Remove Songs from Playlist
│  └─ Delete Playlist
│
├─ User Profile
│  ├─ View Profile Information
│  ├─ Update Profile Information
│  ├─ Change Profile Picture
│  └─ Change Password
│
├─ Social Features
│  ├─ Follow/Unfollow Users
│  ├─ Like/Unlike Songs
│  ├─ Comment on Songs
│  └─ Share Songs/Playlists
│
├─ Admin Panel (optional)
│  ├─ Manage Users
│  ├─ Manage Music Catalog
│  ├─ Manage Featured Music
│  └─ Analytics and Reports
│
└─ End

### Content Management System

Admin Panel
Login User Management
# done│  ├─ User Registration 
# done │  ├─ User Registartion using Email OTP .
# done│  ├─ User Registartion using Mobile OTP .
# done│  ├─ User Verification using Email OTP .
# done│  ├─ User Verification using Mobile OTP .
# In progress │  └─ Manage User Roles/Permissions

├─ Manage Users 
# done│  ├─ View User List 
# done │  ├─ Edit User Information
# done│  ├─ Delete User
│
├─ Manage Music Catalog
# done │  ├─ View Music Catalog
# done │  ├─ Add New Song
# done │  ├─ Edit Song Information
# done │  ├─ Delete Song
# done│  └─ Manage Song Metadata (Title, Artist, Genre, etc.)
│
├─ Manage Featured Artist
# done│  ├─ View Featured Artist List
# done│  ├─ Add Artist to Featured List
# done│  ├─ Remove Artist from Featured List
# done│  └─ Reorder Featured Artist
│
├─ Manage Featured Genre
# done│  ├─ View Featured Genre List
# done│  ├─ Add Genre to Featured List
# done│  ├─ Remove Genre from Featured List
# done│  └─ Reorder Featured Genre
│
│
├─ Manage Featured Music
# done│  ├─ View Featured Music List
# done│  ├─ Add Song to Featured List
# done│  ├─ Remove Song from Featured List
# done│  └─ Reorder Featured Music
│
└─ Analytics and Reports
   ├─ View User Analytics (Activity, Listening Habits, etc.)
   ├─ View Music Analytics (Popular Songs, Play Count, etc.)
   ├─ Generate Reports (User Activity, Revenue, etc.)
   └─ Export Analytics/Reports as CSV or PDF


Sign Up

Endpoint: POST /api/users/signup
Payload:
json
Copy code
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "johndoe@example.com",
  "phoneNumber": "+91XXXXXXXXXX",
  "password": "password123",
  "dateOfBirth": "1990-01-01",
  "gender": "Male",
  "receiveMarketingMessages": true,
  "shareRegistrationData": true
}
Sign In

Endpoint: POST /api/users/signin
Payload:
json
Copy code
{
  "email": "priyaranjan.naxtre@gmail.com",
  "password": "password123"
}
password123
priyaranjan.naxtre@gmail.com



# React components Flowchart 

# ├─ User Authentication
│  ├─ LoginPage: Handles admin login functionality.
│  ├─ LogoutButton: Allows admin users to log out.
# │  ├─ User Management
│  │  ├─ UserList: Displays the list of users in the CMS.
│  │  ├─ UserEditForm: Provides a form to edit user information.
│  │  ├─ UserDeleteButton: Allows deleting a user.
│  │  └─ UserRegistrationForm: Allows registering new users.
│  │  └─ ManageRoles: Provides a UI for managing user roles and permissions.
# │  ├─ Music Catalog Management
│  │  ├─ MusicCatalog: Displays the list of songs in the music catalog.
│  │  ├─ SongEditForm: Provides a form to edit song information.
│  │  ├─ SongDeleteButton: Allows deleting a song.
│  │  ├─ AddNewSongForm: Allows adding a new song to the catalog.
│  │  └─ ManageSongMetadata: Provides a UI for managing song metadata (title, artist, genre, etc.).
# │  ├─ Featured Artist Management
│  │  ├─ FeaturedArtistList: Displays the list of featured artists.
│  │  ├─ AddFeaturedArtistForm: Allows adding an artist to the featured list.
│  │  ├─ RemoveFeaturedArtistButton: Allows removing an artist from the featured list.
│  │  └─ ReorderFeaturedArtists: Provides drag-and-drop functionality to reorder featured artists.
# │  ├─ Featured Genre Management
│  │  ├─ FeaturedGenreList: Displays the list of featured genres.
│  │  ├─ AddFeaturedGenreForm: Allows adding a genre to the featured list.
│  │  ├─ RemoveFeaturedGenreButton: Allows removing a genre from the featured list.
│  │  └─ ReorderFeaturedGenres: Provides drag-and-drop functionality to reorder featured genres.
# │  └─ Featured Music Management
│     ├─ FeaturedMusicList: Displays the list of featured music.
│     ├─ AddFeaturedMusicForm: Allows adding a song to the featured list.
│     ├─ RemoveFeaturedMusicButton: Allows removing a song from the featured list.
│     └─ ReorderFeaturedMusic: Provides drag-and-drop functionality to reorder featured music.





































