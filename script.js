// Sample data for demonstration
const sampleProperties = [
    {
        id: 1,
        title: "Modern Apartment Near Campus",
        price: 1200,
        type: "apartment",
        bedrooms: 2,
        bathrooms: 1,
        squareFeet: 850,
        parking: "assigned",
        amenities: ["washer/dryer", "dishwasher", "AC", "balcony"],
        address: "123 University Ave, College Town",
        landlord: {
            name: "John Smith",
            rating: 4.8,
            verified: true,
            description: "John has been renting to students for over 5 years and is known for responsive maintenance and fair pricing."
        },
        images: [
            "https://via.placeholder.com/600x400/4a6fa5/ffffff?text=Main+Image",
            "https://via.placeholder.com/300x200/6fa54a/ffffff?text=Living+Room",
            "https://via.placeholder.com/300x200/a56f4a/ffffff?text=Kitchen"
        ]
    },
    {
        id: 2,
        title: "Cozy Studio with Great View",
        price: 850,
        type: "studio",
        bedrooms: 1,
        bathrooms: 1,
        squareFeet: 500,
        parking: "street",
        amenities: ["AC", "furnished", "great view"],
        address: "456 College Street, College Town",
        landlord: {
            name: "Sarah Johnson",
            rating: 4.5,
            verified: true,
            description: "Sarah specializes in affordable housing options for students on a budget."
        },
        images: [
            "https://via.placeholder.com/600x400/6fa54a/ffffff?text=Main+Image",
            "https://via.placeholder.com/300x200/4a6fa5/ffffff?text=Bedroom",
            "https://via.placeholder.com/300x200/a56f4a/ffffff?text=View"
        ]
    },
    {
        id: 3,
        title: "Spacious House with Yard",
        price: 1800,
        type: "house",
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 1200,
        parking: "garage",
        amenities: ["washer/dryer", "dishwasher", "yard", "garage"],
        address: "789 Oak Lane, College Town",
        landlord: {
            name: "Michael Brown",
            rating: 4.9,
            verified: true,
            description: "Michael owns several properties near campus and focuses on creating comfortable living spaces."
        },
        images: [
            "https://via.placeholder.com/600x400/a56f4a/ffffff?text=Main+Image",
            "https://via.placeholder.com/300x200/4a6fa5/ffffff?text=Exterior",
            "https://via.placeholder.com/300x200/6fa54a/ffffff?text=Backyard"
        ]
    }
];

// Application state
let currentUser = JSON.parse(localStorage.getItem('unihomes_current_user')) || null;
let properties = JSON.parse(localStorage.getItem('unihomes_properties')) || [...sampleProperties];
let bookmarks = JSON.parse(localStorage.getItem('unihomes_bookmarks')) || [];
let userProfile = JSON.parse(localStorage.getItem('unihomes_user_profile')) || {
    avatar: "https://via.placeholder.com/120/4a6fa5/ffffff?text=U",
    joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
};

// Initialize based on current page
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    // Load user profile data on all pages
    loadUserProfile();
    
    // Page-specific initializations
    switch(currentPage) {
        case 'home.html':
            initHomePage();
            break;
        case 'landlord-home.html':
            initLandlordHomePage();
            break;
        case 'property-details.html':
            initPropertyDetailsPage();
            break;
        case 'add-listing.html':
            initAddListingPage();
            break;
        case 'bookmarks.html':
            initBookmarksPage();
            break;
        case 'profile.html':
            initProfilePage();
            break;
        case 'login.html':
            initLoginPage();
            break;
    }
});

// Load user profile data
function loadUserProfile() {
    const userAvatar = document.getElementById('user-avatar');
    const profileAvatar = document.getElementById('profile-avatar');
    
    if (userAvatar) userAvatar.src = userProfile.avatar;
    if (profileAvatar) profileAvatar.src = userProfile.avatar;
}

// Save user profile data
function saveUserProfile() {
    localStorage.setItem('unihomes_user_profile', JSON.stringify(userProfile));
}

// Login Page
function initLoginPage() {
    const userTypeBtns = document.querySelectorAll('.user-type-btn');
    const loginBtn = document.getElementById('login-btn');
    const signupLink = document.getElementById('signup-link');

    userTypeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            userTypeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    loginBtn.addEventListener('click', function() {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const userType = document.querySelector('.user-type-btn.active').getAttribute('data-type');
        
        if (!email || !password) {
            alert('Please enter both email and password');
            return;
        }

        // Set current user
        currentUser = { email, type: userType };
        localStorage.setItem('unihomes_current_user', JSON.stringify(currentUser));

        // Initialize user profile if first time
        if (!userProfile.joinDate) {
            userProfile.joinDate = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
            saveUserProfile();
        }

        // Redirect based on user type
        if (userType === 'student') {
            window.location.href = 'home.html';
        } else {
            window.location.href = 'landlord-home.html';
        }
    });

    signupLink.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Sign up functionality would be implemented here');
    });
}

// Home Page (Student)
function initHomePage() {
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    const housingGrid = document.getElementById('housing-grid');

    renderHousingGrid();

    searchBtn.addEventListener('click', searchProperties);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') searchProperties();
    });

    function searchProperties() {
        const query = searchInput.value.toLowerCase();
        
        if (!query) {
            renderHousingGrid();
            return;
        }
        
        const filteredProperties = properties.filter(property => 
            property.title.toLowerCase().includes(query) ||
            property.address.toLowerCase().includes(query) ||
            property.type.toLowerCase().includes(query) ||
            property.amenities.some(amenity => amenity.toLowerCase().includes(query)) ||
            property.price.toString().includes(query)
        );
        
        renderFilteredProperties(filteredProperties);
    }

    function renderFilteredProperties(filteredProperties) {
        housingGrid.innerHTML = '';
        filteredProperties.forEach(property => {
            createPropertyCard(property, housingGrid);
        });
    }
}

// Landlord Home Page
function initLandlordHomePage() {
    const landlordListings = document.getElementById('landlord-listings');
    
    // For demo, show all properties. In real app, filter by landlord
    const userListings = properties; 
    
    userListings.forEach(property => {
        createPropertyCard(property, landlordListings, false); // No bookmarks for landlord view
    });
}

// Property Details Page
function initPropertyDetailsPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = parseInt(urlParams.get('id'));
    
    if (propertyId) {
        loadPropertyDetails(propertyId);
    } else {
        // Redirect if no property ID
        window.location.href = 'home.html';
    }

    const bookmarkBtn = document.getElementById('bookmark-profile-btn');
    bookmarkBtn.addEventListener('click', togglePropertyBookmark);
}

// Add Listing Page
function initAddListingPage() {
    const submitBtn = document.getElementById('submit-listing');
    
    submitBtn.addEventListener('click', function() {
        const title = document.getElementById('property-title').value;
        const price = document.getElementById('property-price').value;
        const address = document.getElementById('property-address').value;
        const type = document.getElementById('property-type').value;
        const bedrooms = document.getElementById('bedrooms').value;
        const bathrooms = document.getElementById('bathrooms').value;
        const squareFeet = document.getElementById('square-feet').value;
        const parking = document.getElementById('parking').value;
        const amenities = document.getElementById('amenities').value.split(',').map(a => a.trim());
        const landlordName = document.getElementById('landlord-name-input').value;
        const landlordPhone = document.getElementById('landlord-phone').value;
        const landlordDescription = document.getElementById('landlord-description-input').value;
        
        if (!title || !price || !address) {
            alert('Please fill in all required fields');
            return;
        }

        const newProperty = {
            id: properties.length + 1,
            title,
            price: parseInt(price),
            type,
            bedrooms: parseInt(bedrooms),
            bathrooms: parseInt(bathrooms),
            squareFeet: parseInt(squareFeet),
            parking,
            amenities,
            address,
            landlord: {
                name: landlordName || currentUser.email.split('@')[0],
                rating: 5.0,
                verified: true,
                description: landlordDescription
            },
            images: [
                "https://via.placeholder.com/600x400/4a6fa5/ffffff?text=New+Listing",
                "https://via.placeholder.com/300x200/6fa54a/ffffff?text=Image+2",
                "https://via.placeholder.com/300x200/a56f4a/ffffff?text=Image+3"
            ]
        };

        properties.push(newProperty);
        localStorage.setItem('unihomes_properties', JSON.stringify(properties));
        
        alert('Property listing submitted successfully!');
        window.location.href = 'landlord-home.html';
    });
}

// Bookmarks Page
function initBookmarksPage() {
    renderBookmarks();
}

// Profile Page
function initProfilePage() {
    const changeAvatarBtn = document.getElementById('change-avatar-btn');
    const avatarUpload = document.getElementById('avatar-upload');
    const profileEmail = document.getElementById('profile-email');
    const profileType = document.getElementById('profile-type');
    const profileJoinDate = document.getElementById('profile-join-date');
    const bookmarkCount = document.getElementById('bookmark-count');
    const listingCount = document.getElementById('listing-count');
    const studentStats = document.getElementById('student-stats');
    const landlordStats = document.getElementById('landlord-stats');
    const backToHome = document.getElementById('back-to-home');
    const backToLandlordHome = document.getElementById('back-to-landlord-home');
    const navBrowse = document.getElementById('nav-browse');
    const navBookmarks = document.getElementById('nav-bookmarks');
    const navListings = document.getElementById('nav-listings');
    const navAddListing = document.getElementById('nav-add-listing');

    // Set profile data
    if (currentUser) {
        profileEmail.textContent = currentUser.email;
        profileType.textContent = currentUser.type.charAt(0).toUpperCase() + currentUser.type.slice(1);
        profileJoinDate.textContent = userProfile.joinDate;

        if (currentUser.type === 'student') {
            studentStats.classList.remove('hidden');
            landlordStats.classList.add('hidden');
            bookmarkCount.textContent = `${bookmarks.length} ${bookmarks.length === 1 ? 'property' : 'properties'}`;
            backToHome.classList.remove('hidden');
            backToLandlordHome.classList.add('hidden');
            navBrowse.classList.remove('hidden');
            navBookmarks.classList.remove('hidden');
            navListings.classList.add('hidden');
            navAddListing.classList.add('hidden');
        } else {
            studentStats.classList.add('hidden');
            landlordStats.classList.remove('hidden');
            const userListings = properties.filter(p => p.landlord.name === currentUser.email.split('@')[0]);
            listingCount.textContent = `${userListings.length} ${userListings.length === 1 ? 'property' : 'properties'}`;
            backToHome.classList.add('hidden');
            backToLandlordHome.classList.remove('hidden');
            navBrowse.classList.add('hidden');
            navBookmarks.classList.add('hidden');
            navListings.classList.remove('hidden');
            navAddListing.classList.remove('hidden');
        }
    }

    changeAvatarBtn.addEventListener('click', () => avatarUpload.click());
    avatarUpload.addEventListener('change', handleAvatarUpload);
}

// Handle avatar upload
function handleAvatarUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const newAvatar = e.target.result;
            userProfile.avatar = newAvatar;
            saveUserProfile();
            loadUserProfile(); // Update all avatars on the page
        };
        reader.readAsDataURL(file);
    }
}

// Render housing grid
function renderHousingGrid() {
    const housingGrid = document.getElementById('housing-grid');
    if (housingGrid) {
        housingGrid.innerHTML = '';
        properties.forEach(property => {
            createPropertyCard(property, housingGrid);
        });
    }
}

// Create property card
function createPropertyCard(property, container, showBookmark = true) {
    const isBookmarked = bookmarks.some(b => b.id === property.id);
    const card = document.createElement('div');
    card.className = 'housing-card';
    
    card.innerHTML = `
        <div class="card-image" style="background-image: url('${property.images[0]}')">
            ${showBookmark ? `
            <button class="card-bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" data-id="${property.id}">
                ${isBookmarked ? '★' : '☆'}
            </button>
            ` : ''}
        </div>
        <div class="card-content">
            <div class="card-price">$${property.price}/month</div>
            <h3 class="card-title">${property.title}</h3>
            <div class="card-features">
                <span>${property.bedrooms} bed</span>
                <span>${property.bathrooms} bath</span>
                <span>${property.squareFeet} sq ft</span>
            </div>
            <div class="card-rating">
                <span>★</span>
                <span>${property.landlord.rating}/5</span>
            </div>
        </div>
    `;
    
    // Add click event to the card
    card.addEventListener('click', () => {
        window.location.href = `property-details.html?id=${property.id}`;
    });
    
    // Add click event to bookmark button
    if (showBookmark) {
        const bookmarkBtn = card.querySelector('.card-bookmark-btn');
        bookmarkBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBookmark(property.id);
            if (window.location.pathname.includes('bookmarks.html')) {
                initBookmarksPage(); // Re-render bookmarks page
            } else {
                renderHousingGrid(); // Re-render current page
            }
        });
    }
    
    container.appendChild(card);
}

// Load property details
function loadPropertyDetails(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) {
        window.location.href = 'home.html';
        return;
    }

    document.getElementById('profile-title').textContent = property.title;
    document.getElementById('profile-price').textContent = `$${property.price}/month`;
    document.getElementById('profile-main-image').style.backgroundImage = `url('${property.images[0]}')`;
    document.getElementById('profile-image-1').style.backgroundImage = `url('${property.images[1]}')`;
    document.getElementById('profile-image-2').style.backgroundImage = `url('${property.images[2]}')`;
    
    const featuresList = document.getElementById('property-features');
    featuresList.innerHTML = '';
    
    const features = [
        `Type: ${property.type}`,
        `Bedrooms: ${property.bedrooms}`,
        `Bathrooms: ${property.bathrooms}`,
        `Square Feet: ${property.squareFeet}`,
        `Parking: ${property.parking}`,
        `Address: ${property.address}`,
        `Amenities: ${property.amenities.join(', ')}`
    ];
    
    features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });
    
    document.getElementById('landlord-name').textContent = property.landlord.name;
    document.getElementById('landlord-rating').textContent = `Rating: ${property.landlord.rating}/5`;
    document.getElementById('landlord-verified').textContent = property.landlord.verified ? 'Verified Landlord' : 'Unverified Landlord';
    document.getElementById('landlord-description').textContent = property.landlord.description;
    
    updatePropertyBookmarkButton(property.id);
}

// Toggle bookmark
function toggleBookmark(propertyId) {
    if (!currentUser || currentUser.type !== 'student') {
        alert('Please login as a student to bookmark properties');
        return;
    }
    
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    const bookmarkIndex = bookmarks.findIndex(b => b.id === propertyId);
    
    if (bookmarkIndex > -1) {
        bookmarks.splice(bookmarkIndex, 1);
    } else {
        bookmarks.push(property);
    }
    
    localStorage.setItem('unihomes_bookmarks', JSON.stringify(bookmarks));
    
    // Update bookmark button on property details page
    if (window.location.pathname.includes('property-details.html')) {
        updatePropertyBookmarkButton(propertyId);
    }
}

// Toggle bookmark from property details page
function togglePropertyBookmark() {
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = parseInt(urlParams.get('id'));
    
    if (propertyId) {
        toggleBookmark(propertyId);
        updatePropertyBookmarkButton(propertyId);
    }
}

// Update property bookmark button
function updatePropertyBookmarkButton(propertyId) {
    const isBookmarked = bookmarks.some(b => b.id === propertyId);
    const bookmarkBtn = document.getElementById('bookmark-profile-btn');
    const bookmarkIcon = bookmarkBtn.querySelector('.bookmark-icon');
    const bookmarkText = bookmarkBtn.querySelector('.bookmark-text');
    
    if (isBookmarked) {
        bookmarkBtn.classList.add('bookmarked');
        bookmarkIcon.textContent = '★';
        bookmarkText.textContent = 'Bookmarked';
    } else {
        bookmarkBtn.classList.remove('bookmarked');
        bookmarkIcon.textContent = '☆';
        bookmarkText.textContent = 'Bookmark';
    }
}

// Render bookmarks
function renderBookmarks() {
    const bookmarksGrid = document.getElementById('bookmarks-grid');
    const bookmarksMessage = document.getElementById('bookmarks-message');
    
    if (!bookmarksGrid) return;
    
    bookmarksGrid.innerHTML = '';
    
    if (bookmarks.length === 0) {
        bookmarksMessage.classList.remove('hidden');
        bookmarksGrid.classList.add('hidden');
        return;
    }
    
    bookmarksMessage.classList.add('hidden');
    bookmarksGrid.classList.remove('hidden');
    
    bookmarks.forEach(property => {
        createPropertyCard(property, bookmarksGrid);
    });
}