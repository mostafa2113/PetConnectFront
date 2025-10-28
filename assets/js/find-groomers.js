// Find Groomers JavaScript

// Sample groomers data
let groomers = [
    {
        id: 1,
        name: "Pawsome Grooming Studio",
        rating: 4.8,
        reviewCount: 156,
        distance: 2.3,
        address: "123 Main St, Downtown",
        phone: "(555) 123-4567",
        website: "www.pawsomestudio.com",
        image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=300",
        services: ["full-grooming", "bath-brush", "nail-trimming", "dental-care"],
        serviceDetails: {
            "full-grooming": { name: "Full Grooming Service", price: 75, duration: "2-3 hours" },
            "bath-brush": { name: "Bath & Brush", price: 45, duration: "1-1.5 hours" },
            "nail-trimming": { name: "Nail Trimming", price: 20, duration: "30 minutes" },
            "dental-care": { name: "Dental Care", price: 35, duration: "45 minutes" }
        },
        priceRange: "moderate",
        availableToday: true,
        weekendAvailable: true,
        openHours: "Mon-Sat: 8AM-6PM, Sun: 10AM-4PM",
        specialties: ["Show grooming", "Senior pets", "Anxious pets"],
        description: "Professional grooming with over 10 years of experience. We specialize in breed-specific cuts and gentle care for all pets."
    },
    {
        id: 2,
        name: "Happy Tails Grooming",
        rating: 4.6,
        reviewCount: 89,
        distance: 3.7,
        address: "456 Oak Avenue, Midtown",
        phone: "(555) 234-5678",
        website: "www.happytails.com",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300",
        services: ["full-grooming", "bath-brush", "nail-trimming"],
        serviceDetails: {
            "full-grooming": { name: "Complete Grooming", price: 65, duration: "2 hours" },
            "bath-brush": { name: "Wash & Dry", price: 40, duration: "1 hour" },
            "nail-trimming": { name: "Nail Clipping", price: 15, duration: "20 minutes" }
        },
        priceRange: "moderate",
        availableToday: false,
        weekendAvailable: true,
        openHours: "Tue-Sun: 9AM-5PM, Closed Mondays",
        specialties: ["Cat grooming", "Small dogs", "Mobile service"],
        description: "Friendly neighborhood groomer with a focus on creating a stress-free environment for your pets."
    },
    {
        id: 3,
        name: "Elite Pet Spa",
        rating: 4.9,
        reviewCount: 203,
        distance: 5.1,
        address: "789 Luxury Lane, Uptown",
        phone: "(555) 345-6789",
        website: "www.elitepetspa.com",
        image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=300",
        services: ["full-grooming", "bath-brush", "nail-trimming", "dental-care"],
        serviceDetails: {
            "full-grooming": { name: "Premium Grooming Experience", price: 120, duration: "3-4 hours" },
            "bath-brush": { name: "Luxury Bath & Style", price: 80, duration: "2 hours" },
            "nail-trimming": { name: "Professional Nail Care", price: 30, duration: "30 minutes" },
            "dental-care": { name: "Dental Hygiene Service", price: 50, duration: "1 hour" }
        },
        priceRange: "premium",
        availableToday: true,
        weekendAvailable: false,
        openHours: "Mon-Fri: 8AM-7PM, Sat: 9AM-5PM",
        specialties: ["Luxury grooming", "Competition styling", "VIP treatment"],
        description: "Premium pet spa offering luxury grooming services with organic products and personalized care."
    },
    {
        id: 4,
        name: "Budget Paw Care",
        rating: 4.2,
        reviewCount: 67,
        distance: 4.2,
        address: "321 Budget Blvd, Suburb",
        phone: "(555) 456-7890",
        website: "www.budgetpawcare.com",
        image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300",
        services: ["bath-brush", "nail-trimming"],
        serviceDetails: {
            "bath-brush": { name: "Basic Wash & Brush", price: 25, duration: "45 minutes" },
            "nail-trimming": { name: "Quick Nail Trim", price: 10, duration: "15 minutes" }
        },
        priceRange: "budget",
        availableToday: true,
        weekendAvailable: true,
        openHours: "Daily: 10AM-6PM",
        specialties: ["Affordable care", "Quick service", "Walk-ins welcome"],
        description: "Affordable grooming services without compromising on quality. Perfect for routine maintenance."
    },
    {
        id: 5,
        name: "Gentle Paws Grooming",
        rating: 4.7,
        reviewCount: 134,
        distance: 6.8,
        address: "654 Gentle Way, Eastside",
        phone: "(555) 567-8901",
        website: "www.gentlepaws.com",
        image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=300",
        services: ["full-grooming", "bath-brush", "nail-trimming", "dental-care"],
        serviceDetails: {
            "full-grooming": { name: "Gentle Full Service", price: 70, duration: "2.5 hours" },
            "bath-brush": { name: "Soothing Bath", price: 50, duration: "1.5 hours" },
            "nail-trimming": { name: "Gentle Nail Care", price: 25, duration: "30 minutes" },
            "dental-care": { name: "Oral Health Care", price: 40, duration: "45 minutes" }
        },
        priceRange: "moderate",
        availableToday: false,
        weekendAvailable: true,
        openHours: "Mon-Sat: 8:30AM-5:30PM",
        specialties: ["Senior pets", "Special needs", "Fearful animals"],
        description: "Specializing in gentle care for senior pets and animals with special needs or anxiety."
    }
];

let currentLocation = null;
let filteredGroomers = [...groomers];
let displayedGroomers = 6;
let selectedGroomer = null;

// Location suggestions for demo
const locationSuggestions = [
    "New York, NY",
    "Brooklyn, NY", 
    "Manhattan, NY",
    "Queens, NY",
    "Bronx, NY",
    "Long Island, NY",
    "Westchester, NY",
    "New Jersey",
    "Connecticut"
];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializeGroomersPage();
    setMinDate();
});

function initializeGroomersPage() {
    displayGroomers();
    setupAuthNavbar();
}

function setupAuthNavbar() {
    const authContainer = document.getElementById('navbar-auth');
    if (authContainer) {
        authContainer.innerHTML = `
            <a class="navbar-item" href="login.html">
                <span class="icon">
                    <i class="fas fa-sign-in-alt"></i>
                </span>
                <span>Login</span>
            </a>
            <a class="navbar-item" href="register.html">
                <span class="icon">
                    <i class="fas fa-user-plus"></i>
                </span>
                <span>Register</span>
            </a>
        `;
    }
}

function displayGroomers() {
    const container = document.getElementById('groomersList');
    const resultsCount = document.getElementById('resultsCount');
    
    if (!container) return;

    container.innerHTML = '';
    resultsCount.textContent = filteredGroomers.length;

    if (filteredGroomers.length === 0) {
        container.innerHTML = '<div class="notification is-light">No groomers found matching your criteria.</div>';
        return;
    }

    const groomersToShow = filteredGroomers.slice(0, displayedGroomers);
    
    groomersToShow.forEach(groomer => {
        const groomerElement = createGroomerCard(groomer);
        container.appendChild(groomerElement);
    });

    // Update load more button visibility
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = filteredGroomers.length > displayedGroomers ? 'block' : 'none';
    }
}

function createGroomerCard(groomer) {
    const card = document.createElement('div');
    card.className = 'card groomer-card mb-4';
    
    const priceSymbol = getPriceSymbol(groomer.priceRange);
    const availabilityBadge = groomer.availableToday ? 
        '<span class="tag is-success">Available Today</span>' : 
        '<span class="tag is-light">Book Ahead</span>';
    
    card.innerHTML = `
        <div class="card-content">
            <div class="columns">
                <div class="column is-3">
                    <figure class="image is-square">
                        <img src="${groomer.image}" alt="${groomer.name}" style="border-radius: 8px; object-fit: cover;">
                    </figure>
                </div>
                <div class="column is-6">
                    <div class="content">
                        <div class="level">
                            <div class="level-left">
                                <div>
                                    <h3 class="title is-4">${groomer.name}</h3>
                                    <div class="rating-stars mb-2">
                                        ${generateStarRating(groomer.rating)}
                                        <span class="ml-2">${groomer.rating} (${groomer.reviewCount} reviews)</span>
                                    </div>
                                </div>
                            </div>
                            <div class="level-right">
                                <span class="tag distance-badge">${groomer.distance} mi</span>
                            </div>
                        </div>
                        
                        <p class="mb-3">${groomer.description}</p>
                        
                        <div class="mb-3">
                            <strong>Address:</strong> ${groomer.address}<br>
                            <strong>Phone:</strong> ${groomer.phone}<br>
                            <strong>Hours:</strong> ${groomer.openHours}
                        </div>
                        
                        <div class="mb-3">
                            <strong>Services:</strong><br>
                            ${groomer.services.map(service => 
                                `<span class="tag is-info service-tag">${groomer.serviceDetails[service].name}</span>`
                            ).join('')}
                        </div>
                        
                        <div class="mb-3">
                            <strong>Specialties:</strong> ${groomer.specialties.join(', ')}
                        </div>
                    </div>
                </div>
                <div class="column is-3">
                    <div class="box has-text-centered">
                        <p class="title is-5">${priceSymbol}</p>
                        <p class="subtitle is-6">Price Range</p>
                        ${availabilityBadge}
                        
                        <div class="buttons mt-4">
                            <button class="button is-primary is-fullwidth" onclick="bookGroomer(${groomer.id})">
                                <span class="icon">
                                    <i class="fas fa-calendar-plus"></i>
                                </span>
                                <span>Book Now</span>
                            </button>
                            <button class="button is-outlined is-fullwidth" onclick="viewGroomerDetails(${groomer.id})">
                                <span class="icon">
                                    <i class="fas fa-info-circle"></i>
                                </span>
                                <span>Details</span>
                            </button>
                            <button class="button is-link is-outlined is-fullwidth" onclick="callGroomer('${groomer.phone}')">
                                <span class="icon">
                                    <i class="fas fa-phone"></i>
                                </span>
                                <span>Call</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

function bookGroomer(groomerId) {
    const groomer = groomers.find(g => g.id === groomerId);
    if (!groomer) return;
    
    selectedGroomer = groomer;
    
    // Populate groomer info in modal
    const groomerInfo = document.getElementById('selectedGroomerInfo');
    groomerInfo.innerHTML = `
        <div class="notification is-info is-light mb-4">
            <div class="columns is-vcentered">
                <div class="column is-narrow">
                    <figure class="image is-64x64">
                        <img src="${groomer.image}" alt="${groomer.name}" style="border-radius: 8px;">
                    </figure>
                </div>
                <div class="column">
                    <h4 class="title is-5 mb-2">${groomer.name}</h4>
                    <p><strong>Address:</strong> ${groomer.address}</p>
                    <p><strong>Phone:</strong> ${groomer.phone}</p>
                </div>
            </div>
        </div>
    `;
    
    // Populate services
    const serviceSelect = document.getElementById('serviceSelect');
    serviceSelect.innerHTML = '<option value="">Choose service</option>';
    
    groomer.services.forEach(serviceKey => {
        const service = groomer.serviceDetails[serviceKey];
        serviceSelect.innerHTML += `
            <option value="${serviceKey}" data-price="${service.price}" data-duration="${service.duration}">
                ${service.name} - $${service.price} (${service.duration})
            </option>
        `;
    });
    
    // Show modal
    document.getElementById('bookingModal').classList.add('is-active');
}

function confirmBooking() {
    const form = document.getElementById('bookingForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const petSelect = document.getElementById('petSelect');
    const serviceSelect = document.getElementById('serviceSelect');
    const appointmentDate = document.getElementById('appointmentDate').value;
    const appointmentTime = document.getElementById('appointmentTime').value;
    const specialInstructions = document.getElementById('specialInstructions').value;
    
    const petName = petSelect.options[petSelect.selectedIndex].text;
    const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text;
    
    // Here you would normally send this data to your backend
    console.log('Booking confirmed:', {
        groomer: selectedGroomer.name,
        pet: petName,
        service: serviceName,
        date: appointmentDate,
        time: appointmentTime,
        instructions: specialInstructions
    });
    
    closeModal('bookingModal');
    showNotification('Appointment booked successfully!', 'success');
    
    // Reset form
    form.reset();
}

function viewGroomerDetails(groomerId) {
    const groomer = groomers.find(g => g.id === groomerId);
    if (!groomer) return;
    
    showNotification(`Viewing details for ${groomer.name}`, 'info');
    // Here you could show a detailed modal or navigate to a details page
}

function callGroomer(phone) {
    if (navigator.userAgent.match(/(iPhone|iPod|Android|BlackBerry|IEMobile)/)) {
        window.location.href = `tel:${phone}`;
    } else {
        showNotification(`Call ${phone}`, 'info');
    }
}

function getCurrentLocation() {
    if (navigator.geolocation) {
        showNotification('Getting your location...', 'info');
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                // Simulate reverse geocoding
                const locationInput = document.getElementById('locationInput');
                locationInput.value = `Current Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
                
                currentLocation = { lat, lng };
                searchGroomers();
                showNotification('Location updated successfully!', 'success');
            },
            function(error) {
                showNotification('Unable to get your location. Please enter it manually.', 'warning');
            }
        );
    } else {
        showNotification('Geolocation is not supported by this browser.', 'warning');
    }
}

function handleLocationInput() {
    const input = document.getElementById('locationInput');
    const suggestions = document.getElementById('locationSuggestions');
    const value = input.value.toLowerCase();
    
    if (value.length < 2) {
        suggestions.style.display = 'none';
        return;
    }
    
    const matches = locationSuggestions.filter(location => 
        location.toLowerCase().includes(value)
    );
    
    if (matches.length > 0) {
        suggestions.innerHTML = matches.map(location => 
            `<div class="suggestion-item" onclick="selectLocation('${location}')">${location}</div>`
        ).join('');
        suggestions.style.display = 'block';
    } else {
        suggestions.style.display = 'none';
    }
}

function selectLocation(location) {
    document.getElementById('locationInput').value = location;
    document.getElementById('locationSuggestions').style.display = 'none';
    searchGroomers();
}

function searchGroomers() {
    const location = document.getElementById('locationInput').value;
    if (!location) {
        showNotification('Please enter your location first.', 'warning');
        return;
    }
    
    // Simulate search by updating distances based on location
    updateDistancesBasedOnLocation(location);
    filterGroomers();
    showNotification(`Found ${filteredGroomers.length} groomers near ${location}`, 'success');
}

function updateDistancesBasedOnLocation(location) {
    // Simulate different distances based on location
    const locationMultipliers = {
        'new york': 1,
        'brooklyn': 1.2,
        'manhattan': 0.8,
        'queens': 1.5,
        'bronx': 1.8,
        'long island': 2.5,
        'westchester': 2.2,
        'new jersey': 1.7,
        'connecticut': 3.0
    };
    
    const locationKey = Object.keys(locationMultipliers).find(key => 
        location.toLowerCase().includes(key)
    ) || 'new york';
    
    const multiplier = locationMultipliers[locationKey];
    
    groomers.forEach(groomer => {
        groomer.distance = Math.round((groomer.distance * multiplier) * 10) / 10;
    });
}

function filterGroomers() {
    const distanceFilter = parseInt(document.getElementById('distanceFilter').value);
    const serviceFilter = document.getElementById('serviceFilter').value;
    const ratingFilter = parseFloat(document.getElementById('ratingFilter').value);
    const priceFilter = document.getElementById('priceFilter').value;
    const availableToday = document.getElementById('availableToday').checked;
    const weekendAvailable = document.getElementById('weekendAvailable').checked;
    
    filteredGroomers = groomers.filter(groomer => {
        // Distance filter
        if (groomer.distance > distanceFilter) return false;
        
        // Service filter
        if (serviceFilter !== 'all' && !groomer.services.includes(serviceFilter)) return false;
        
        // Rating filter
        if (ratingFilter > 0 && groomer.rating < ratingFilter) return false;
        
        // Price filter
        if (priceFilter !== 'all' && groomer.priceRange !== priceFilter) return false;
        
        // Availability filters
        if (availableToday && !groomer.availableToday) return false;
        if (weekendAvailable && !groomer.weekendAvailable) return false;
        
        return true;
    });
    
    displayedGroomers = 6;
    displayGroomers();
}

function sortGroomers() {
    const sortBy = document.getElementById('sortBy').value;
    
    filteredGroomers.sort((a, b) => {
        switch (sortBy) {
            case 'distance':
                return a.distance - b.distance;
            case 'rating':
                return b.rating - a.rating;
            case 'price':
                const priceOrder = { budget: 1, moderate: 2, premium: 3 };
                return priceOrder[a.priceRange] - priceOrder[b.priceRange];
            case 'availability':
                if (a.availableToday && !b.availableToday) return -1;
                if (!a.availableToday && b.availableToday) return 1;
                return 0;
            default:
                return 0;
        }
    });
    
    displayGroomers();
}

function loadMoreGroomers() {
    displayedGroomers += 6;
    displayGroomers();
}

function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('appointmentDate').setAttribute('min', today);
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('is-active');
}

// Utility functions
function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

function getPriceSymbol(priceRange) {
    const symbols = {
        budget: '$',
        moderate: '$$',
        premium: '$$$'
    };
    return symbols[priceRange] || '$';
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification is-${type}`;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '1000';
    notification.innerHTML = `
        <button class="delete" onclick="this.parentElement.remove()"></button>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 4000);
}

// Hide location suggestions when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.location-input')) {
        document.getElementById('locationSuggestions').style.display = 'none';
    }
});
