<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - UniHomes</title>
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
                    <a href="index">Home</a>
                    <a href="about">About</a>
                </div>
            </div>
        </div>
    </header>

    <div class="container">
        <div class="login-container">
            <h2>Login to UniHomes</h2>
            <div class="user-type-selector">
                <div class="user-type-btn active" data-type="student">Student</div>
                <div class="user-type-btn" data-type="landlord">Landlord</div>
            </div>
            <div class="form-group">
                <label for="login-email">Email</label>
                <input type="email" id="login-email" placeholder="Enter your email">
            </div>
            <div class="form-group">
                <label for="login-password">Password</label>
                <input type="password" id="login-password" placeholder="Enter your password">
            </div>
            <button id="login-btn" class="btn">Login</button>
            <p style="text-align: center; margin-top: 20px;">Don't have an account? <a href="#" id="signup-link">Sign up</a></p>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>