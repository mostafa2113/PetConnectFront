// Find Veterinarians JavaScript

// Sample veterinarians data
let veterinarians = [
    {
        id: 1,
        name: "Dr. Sarah Johnson",
        clinic: "Downtown Animal Hospital",
        rating: 4.9,
        reviewCount: 234,
        distance: 1.8,
        address: "123 Main St, Downtown",
        phone: "(555) 123-4567",
        website: "www.downtownanimal.com",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300",
        specialties: ["general", "surgery", "emergency"],
        specialtyDetails: {
            "general": { name: "General Practice", description: "Routine checkups and preventive care" },
            "surgery": { name: "Surgery", description: "Soft tissue and orthopedic surgery" },
            "emergency": { name: "Emergency Care", description: "24/7 emergency services" }
        },
        services: ["checkup", "vaccination", "surgery", "emergency", "dental"],
        serviceDetails: {
            "checkup": { name: "General Checkup", price: 85, duration: "45 minutes" },
            "vaccination": { name: "Vaccination", price: 45, duration: "30 minutes" },
            "surgery": { name: "Surgical Consultation", price: 150, duration: "1 hour" },
            "emergency": { name: "Emergency Visit", price: 200, duration: "1-2 hours" },
            "dental": { name: "Dental Cleaning", price: 300, duration: "2 hours" }
        },
        availableToday: true,
        weekendAvailable: true,
        emergencyServices: true,
        acceptsInsurance: true,
        openHours: "Mon-Fri: 7AM-8PM, Sat-Sun: 8AM-6PM",
        description: "Experienced veterinarian with over 15 years of practice. Specializes in general medicine and emergency care.",
        education: "DVM from Cornell University",
        experience: "15 years",
        languages: ["English", "Spanish"]
    },
    {
        id: 2,
        name: "Dr. Michael Chen",
        clinic: "Midtown Veterinary Clinic",
        rating: 4.7,
        reviewCount: 189,
        distance: 3.2,
        address: "456 Oak Avenue, Midtown",
        phone: "(555) 234-5678",
        website: "www.midtownvet.com",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300",
        specialties: ["cardiology", "internal-medicine"],
        specialtyDetails: {
            "cardiology": { name: "Cardiology", description: "Heart disease diagnosis and treatment" },
            "internal-medicine": { name: "Internal Medicine", description: "Complex medical conditions" }
        },
        services: ["checkup", "vaccination", "cardiology", "internal-medicine"],
        serviceDetails: {
            "checkup": { name: "Comprehensive Exam", price: 95, duration: "1 hour" },
            "vaccination": { name: "Vaccination", price: 50, duration: "30 minutes" },
            "cardiology": { name: "Cardiology Consultation", price: 200, duration: "1.5 hours" },
            "internal-medicine": { name: "Internal Medicine", price: 180, duration: "1.5 hours" }
        },
        availableToday: false,
        weekendAvailable: false,
        emergencyServices: false,
        acceptsInsurance: true,
        openHours: "Mon-Fri: 8AM-6PM, Closed Weekends",
        description: "Board-certified internal medicine specialist with expertise in cardiology and complex medical cases.",
        education: "DVM from UC Davis, Board Certified Internal Medicine",
        experience: "12 years",
        languages: ["English", "Mandarin"]
    },
    {
        id: 3,
        name: "Dr. Emily Rodriguez",
        clinic: "Uptown Animal Care Center",
        rating: 4.8,
        reviewCount: 156,
        distance: 4.5,
        address: "789 Luxury Lane, Uptown",
        phone: "(555) 345-6789",
        website: "www.uptownanimalcare.com",
        image: "https://images.unsplash.com/photo-1594824388852-95b8b308c1af?w=300",
        specialties: ["exotic", "dermatology"],
        specialtyDetails: {
            "exotic": { name: "Exotic Animals", description: "Specialized care for birds, reptiles, and small mammals" },
            "dermatology": { name: "Dermatology", description: "Skin conditions and allergies" }
        },
        services: ["checkup", "vaccination", "exotic", "dermatology"],
        serviceDetails: {
            "checkup": { name: "Wellness Exam", price: 75, duration: "45 minutes" },
            "vaccination": { name: "Vaccination", price: 40, duration: "30 minutes" },
            "exotic": { name: "Exotic Animal Care", price: 120, duration: "1 hour" },
            "dermatology": { name: "Dermatology Consultation", price: 160, duration: "1 hour" }
        },
        availableToday: true,
        weekendAvailable: true,
        emergencyServices: false,
        acceptsInsurance: true,
        openHours: "Mon-Sat: 9AM-7PM, Sun: 10AM-5PM",
        description: "Specialized in exotic animal care and dermatology. Passionate about providing comprehensive care for all pets.",
        education: "DVM from Texas A&M University",
        experience: "8 years",
        languages: ["English", "Spanish"]
    },
    {
        id: 4,
        name: "Dr. James Wilson",
        clinic: "Suburb Pet Hospital",
        rating: 4.5,
        reviewCount: 98,
        distance: 5.8,
        address: "321 Suburb Street, Suburb",
        phone: "(555) 456-7890",
        website: "www.suburbpethospital.com",
        image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300",
        specialties: ["general", "surgery"],
        specialtyDetails: {
            "general": { name: "General Practice", description: "Comprehensive pet care" },
            "surgery": { name: "Surgery", description: "General and orthopedic surgery" }
        },
        services: ["checkup", "vaccination", "surgery"],
        serviceDetails: {
            "checkup": { name: "General Checkup", price: 70, duration: "30 minutes" },
            "vaccination": { name: "Vaccination", price: 35, duration: "20 minutes" },
            "surgery": { name: "Surgical Services", price: 120, duration: "1-3 hours" }
        },
        availableToday: true,
        weekendAvailable: false,
        emergencyServices: false,
        acceptsInsurance: false,
        openHours: "Mon-Fri: 8AM-5PM, Sat: 9AM-2PM",
        description: "Family-oriented veterinary practice providing quality care at affordable prices.",
        education: "DVM from University of Georgia",
        experience: "6 years",
        languages: ["English"]
    },
    {
        id: 5,
        name: "Dr. Lisa Thompson",
        clinic: "Eastside Emergency Vet",
        rating: 4.6,
        reviewCount: 167,
        distance: 7.2,
        address: "654 Emergency Way, Eastside",
        phone: "(555) 567-8901",
        website: "www.eastsideemergency.com",
        image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=300",
        specialties: ["emergency", "critical-care"],
        specialtyDetails: {
            "emergency": { name: "Emergency Medicine", description: "24/7 emergency veterinary care" },
            "critical-care": { name: "Critical Care", description: "Intensive care for critically ill pets" }
        },
        services: ["emergency", "critical-care", "checkup"],
        serviceDetails: {
            "emergency": { name: "Emergency Visit", price: 250, duration: "2-4 hours" },
            "critical-care": { name: "Critical Care", price: 400, duration: "4-8 hours" },
            "checkup": { name: "Emergency Checkup", price: 100, duration: "30 minutes" }
        },
        availableToday: true,
        weekendAvailable: true,
        emergencyServices: true,
        acceptsInsurance: true,
        openHours: "24/7 Emergency Services",
        description: "Emergency and critical care specialist providing round-the-clock care for pets in crisis.",
        education: "DVM from University of Pennsylvania, Emergency Medicine Residency",
        experience: "10 years",
        languages: ["English", "French"]
    },
    {
        id: 6,
        name: "Dr. Robert Kim",
        clinic: "Westside Animal Wellness",
        rating: 4.9,
        reviewCount: 201,
        distance: 6.1,
        address: "987 Wellness Blvd, Westside",
        phone: "(555) 678-9012",
        website: "www.westsidewellness.com",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300",
        specialties: ["general", "preventive-care"],
        specialtyDetails: {
            "general": { name: "General Practice", description: "Comprehensive veterinary care" },
            "preventive-care": { name: "Preventive Care", description: "Wellness and prevention programs" }
        },
        services: ["checkup", "vaccination", "preventive-care", "dental"],
        serviceDetails: {
            "checkup": { name: "Wellness Exam", price: 80, duration: "45 minutes" },
            "vaccination": { name: "Vaccination", price: 45, duration: "30 minutes" },
            "preventive-care": { name: "Preventive Care Package", price: 200, duration: "1 hour" },
            "dental": { name: "Dental Care", price: 250, duration: "1.5 hours" }
        },
        availableToday: false,
        weekendAvailable: true,
        emergencyServices: false,
        acceptsInsurance: true,
        openHours: "Mon-Fri: 7AM-6PM, Sat: 8AM-4PM",
        description: "Focus on preventive care and wellness programs to keep pets healthy throughout their lives.",
        education: "DVM from Colorado State University",
        experience: "14 years",
        languages: ["English", "Korean"]
    }
];

let currentLocation = null;
let filteredVets = [...veterinarians];
let displayedVets = 6;
let selectedVet = null;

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
    initializeVetsPage();
    setMinDate();
});

function initializeVetsPage() {
    displayVets();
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

function displayVets() {
    const container = document.getElementById('vetsList');
    const resultsCount = document.getElementById('resultsCount');
    
    if (!container) return;

    container.innerHTML = '';
    resultsCount.textContent = filteredVets.length;

    if (filteredVets.length === 0) {
        container.innerHTML = '<div class="notification is-light">No veterinarians found matching your criteria.</div>';
        return;
    }

    const vetsToShow = filteredVets.slice(0, displayedVets);
    
    vetsToShow.forEach(vet => {
        const vetElement = createVetCard(vet);
        container.appendChild(vetElement);
    });

    // Update load more button visibility
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = filteredVets.length > displayedVets ? 'block' : 'none';
    }
}

function createVetCard(vet) {
    const card = document.createElement('div');
    card.className = 'card vet-card mb-4';
    
    const availabilityBadge = vet.availableToday ? 
        '<span class="tag is-success">Available Today</span>' : 
        '<span class="tag is-light">Book Ahead</span>';
    
    const emergencyBadge = vet.emergencyServices ? 
        '<span class="tag emergency-badge">24/7 Emergency</span>' : '';
    
    const insuranceBadge = vet.acceptsInsurance ? 
        '<span class="tag is-info">Accepts Insurance</span>' : '';

    card.innerHTML = `
        <div class="card-content">
            <div class="columns">
                <div class="column is-3">
                    <figure class="image is-square">
                        <img src="${vet.image}" alt="${vet.name}" style="border-radius: 8px; object-fit: cover;">
                    </figure>
                </div>
                <div class="column is-6">
                    <div class="content">
                        <div class="level">
                            <div class="level-left">
                                <div>
                                    <h3 class="title is-4">${vet.name}</h3>
                                    <p class="subtitle is-6">${vet.clinic}</p>
                                    <div class="rating-stars mb-2">
                                        ${generateStarRating(vet.rating)}
                                        <span class="ml-2">${vet.rating} (${vet.reviewCount} reviews)</span>
                                    </div>
                                </div>
                            </div>
                            <div class="level-right">
                                <span class="tag distance-badge">${vet.distance} mi</span>
                            </div>
                        </div>
                        
                        <p class="mb-3">${vet.description}</p>
                        
                        <div class="mb-3">
                            <strong>Address:</strong> ${vet.address}<br>
                            <strong>Phone:</strong> ${vet.phone}<br>
                            <strong>Hours:</strong> ${vet.openHours}<br>
                            <strong>Education:</strong> ${vet.education}<br>
                            <strong>Experience:</strong> ${vet.experience}
                        </div>
                        
                        <div class="mb-3">
                            <strong>Specialties:</strong><br>
                            ${vet.specialties.map(specialty => 
                                `<span class="tag specialty-tag is-primary">${vet.specialtyDetails[specialty].name}</span>`
                            ).join('')}
                        </div>
                        
                        <div class="mb-3">
                            <strong>Services:</strong><br>
                            ${vet.services.map(service => 
                                `<span class="tag is-info service-tag">${vet.serviceDetails[service].name}</span>`
                            ).join('')}
                        </div>
                        
                        <div class="mb-3">
                            <strong>Languages:</strong> ${vet.languages.join(', ')}
                        </div>
                    </div>
                </div>
                <div class="column is-3">
                    <div class="box has-text-centered">
                        ${availabilityBadge}
                        ${emergencyBadge}
                        ${insuranceBadge}
                        
                        <div class="buttons mt-4">
                            <button class="button is-primary is-full" onclick="bookVet(${vet.id})">
                                <span class="icon">
                                    <i class="fas fa-calendar-plus"></i>
                                </span>
                                <span>Book Appointment</span>
                            </button>
                            <button class="button is-outlined is-full is-warning" onclick="viewVetDetails(${vet.id})">
                                <span class="icon">
                                    <i class="fas fa-info-circle"></i>
                                </span>
                                <span>Details</span>
                            </button>
                            <button class="button is-link is-outlined is-full" onclick="callVet('${vet.phone}')">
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

function bookVet(vetId) {
    const vet = veterinarians.find(v => v.id === vetId);
    if (!vet) return;
    
    selectedVet = vet;
    
    // Populate vet info in modal
    const vetInfo = document.getElementById('selectedVetInfo');
    vetInfo.innerHTML = `
        <div class="notification is-info is-light mb-4">
            <div class="columns is-vcentered">
                <div class="column is-narrow">
                    <figure class="image is-64x64">
                        <img src="${vet.image}" alt="${vet.name}" style="border-radius: 8px;">
                    </figure>
                </div>
                <div class="column">
                    <h4 class="title is-5 mb-2">${vet.name}</h4>
                    <p><strong>Clinic:</strong> ${vet.clinic}</p>
                    <p><strong>Address:</strong> ${vet.address}</p>
                    <p><strong>Phone:</strong> ${vet.phone}</p>
                </div>
            </div>
        </div>
    `;
    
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
    const appointmentType = document.getElementById('appointmentType');
    const appointmentDate = document.getElementById('appointmentDate').value;
    const appointmentTime = document.getElementById('appointmentTime').value;
    const visitReason = document.getElementById('visitReason').value;
    const insuranceInfo = document.getElementById('insuranceInfo').value;
    
    const petName = petSelect.options[petSelect.selectedIndex].text;
    const appointmentTypeName = appointmentType.options[appointmentType.selectedIndex].text;
    
    // Here you would normally send this data to your backend
    console.log('Booking confirmed:', {
        vet: selectedVet.name,
        clinic: selectedVet.clinic,
        pet: petName,
        appointmentType: appointmentTypeName,
        date: appointmentDate,
        time: appointmentTime,
        reason: visitReason,
        insurance: insuranceInfo
    });
    
    closeModal('bookingModal');
    showNotification('Appointment booked successfully!', 'success');
    
    // Reset form
    form.reset();
}

function viewVetDetails(vetId) {
    const vet = veterinarians.find(v => v.id === vetId);
    if (!vet) return;
    
    showNotification(`Viewing details for ${vet.name}`, 'info');
    // Here you could show a detailed modal or navigate to a details page
}

function callVet(phone) {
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
                searchVets();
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
    searchVets();
}

function searchVets() {
    const location = document.getElementById('locationInput').value;
    if (!location) {
        showNotification('Please enter your location first.', 'warning');
        return;
    }
    
    // Simulate search by updating distances based on location
    updateDistancesBasedOnLocation(location);
    filterVets();
    showNotification(`Found ${filteredVets.length} veterinarians near ${location}`, 'success');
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
    
    veterinarians.forEach(vet => {
        vet.distance = Math.round((vet.distance * multiplier) * 10) / 10;
    });
}

function filterVets() {
    const distanceFilter = parseInt(document.getElementById('distanceFilter').value);
    const specialtyFilter = document.getElementById('specialtyFilter').value;
    const ratingFilter = parseFloat(document.getElementById('ratingFilter').value);
    const availableToday = document.getElementById('availableToday').checked;
    const weekendAvailable = document.getElementById('weekendAvailable').checked;
    const emergencyOnly = document.getElementById('emergencyOnly').checked;
    const acceptsInsurance = document.getElementById('acceptsInsurance').checked;
    
    filteredVets = veterinarians.filter(vet => {
        // Distance filter
        if (vet.distance > distanceFilter) return false;
        
        // Specialty filter
        if (specialtyFilter !== 'all' && !vet.specialties.includes(specialtyFilter)) return false;
        
        // Rating filter
        if (ratingFilter > 0 && vet.rating < ratingFilter) return false;
        
        // Availability filters
        if (availableToday && !vet.availableToday) return false;
        if (weekendAvailable && !vet.weekendAvailable) return false;
        if (emergencyOnly && !vet.emergencyServices) return false;
        if (acceptsInsurance && !vet.acceptsInsurance) return false;
        
        return true;
    });
    
    displayedVets = 6;
    displayVets();
}

function sortVets() {
    const sortBy = document.getElementById('sortBy').value;
    
    filteredVets.sort((a, b) => {
        switch (sortBy) {
            case 'distance':
                return a.distance - b.distance;
            case 'rating':
                return b.rating - a.rating;
            case 'availability':
                if (a.availableToday && !b.availableToday) return -1;
                if (!a.availableToday && b.availableToday) return 1;
                return 0;
            case 'emergency':
                if (a.emergencyServices && !b.emergencyServices) return -1;
                if (!a.emergencyServices && b.emergencyServices) return 1;
                return 0;
            default:
                return 0;
        }
    });
    
    displayVets();
}

function loadMoreVets() {
    displayedVets += 6;
    displayVets();
}

function findEmergencyVets() {
    // Filter for emergency services only
    document.getElementById('emergencyOnly').checked = true;
    filterVets();
    showNotification('Showing emergency veterinarians only', 'warning');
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
