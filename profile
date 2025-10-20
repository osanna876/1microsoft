<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Profile - UniHomes</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>
        <div class="container">
            <div class="navbar">
<div class="logo">
                <a href="home" style="text-decoration: none; color: inherit;">UniHomes</a>
              </div>
                <div class="nav-links">
                    <a href="home" id="nav-browse">Browse</a>
                    <a href="bookmarks" id="nav-bookmarks">My Bookmarks</a>
                    <a href="landlord-home" id="nav-listings" class="hidden">My Listings</a>
                    <a href="add-listing" id="nav-add-listing" class="hidden">Add Listing</a>
                    <a href="profile">
                        <div class="user-profile">
                            <img id="user-avatar" src="https://via.placeholder.com/32/4a6fa5/ffffff?text=U" alt="User" class="user-avatar">
                        </div>
                    </a>
                    <a href="index">Logout</a>
                </div>
            </div>
        </div>
    </header>

    <div class="container">
        <div class="user-profile-container">
            <h1 class="page-title">My Profile</h1>
            <div class="profile-card">
                <div class="avatar-section">
                    <div class="avatar-container">
                        <img id="profile-avatar" src="https://via.placeholder.com/120/4a6fa5/ffffff?text=U" alt="Profile" class="profile-avatar">
                        <button id="change-avatar-btn" class="btn btn-secondary btn-small">Change Avatar</button>
                        <input type="file" id="avatar-upload" accept="image/*" class="hidden">
                    </div>
                </div>
                <div class="profile-info">
                    <div class="info-group">
                        <label>Email</label>
                        <p id="profile-email">user@example.com</p>
                    </div>
                    <div class="info-group">
                        <label>Account Type</label>
                        <p id="profile-type">Student</p>
                    </div>
                    <div class="info-group">
                        <label>Member Since</label>
                        <p id="profile-join-date">January 2024</p>
                    </div>
                    <div class="info-group" id="student-stats">
                        <label>Bookmarked Properties</label>
                        <p id="bookmark-count">0 properties</p>
                    </div>
                    <div class="info-group hidden" id="landlord-stats">
                        <label>Listed Properties</label>
                        <p id="listing-count">0 properties</p>
                    </div>
                </div>
            </div>
            <div class="profile-actions">
                <button id="edit-profile-btn" class="btn">Edit Profile</button>
                <a href="home" id="back-to-home" class="btn btn-secondary">Back to Home</a>
                <a href="landlord-home" id="back-to-landlord-home" class="btn btn-secondary hidden">Back to Dashboard</a>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>