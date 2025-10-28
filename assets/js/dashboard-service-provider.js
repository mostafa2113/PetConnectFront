// Service Provider Dashboard JavaScript

// Sample data
let services = [
    {
        id: 1,
        name: "Basic Pet Training",
        category: "training",
        price: 50.00,
        duration: 60,
        description: "Basic obedience training for puppies and young dogs",
        availableDays: ["monday", "tuesday", "wednesday", "thursday", "friday"],
        isActive: true
    },
    {
        id: 2,
        name: "Advanced Pet Training",
        category: "training",
        price: 75.00,
        duration: 90,
        description: "Advanced training for behavioral issues and specialized commands",
        availableDays: ["monday", "wednesday", "friday", "saturday"],
        isActive: true
    },
    {
        id: 3,
        name: "Full Pet Grooming",
        category: "grooming",
        price: 65.00,
        duration: 120,
        description: "Complete grooming service including bath, cut, and nail trimming",
        availableDays: ["tuesday", "thursday", "friday", "saturday"],
        isActive: true
    },
    {
        id: 4,
        name: "Bath & Brush",
        category: "grooming",
        price: 35.00,
        duration: 45,
        description: "Basic bath and brushing service",
        availableDays: ["monday", "tuesday", "wednesday", "thursday", "friday"],
        isActive: true
    },
    {
        id: 5,
        name: "Pet Boarding",
        category: "hosting",
        price: 40.00,
        duration: 1440, // 24 hours
        description: "Overnight pet boarding with loving care and attention",
        availableDays: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"],
        isActive: true
    }
];

let providerBookings = [
    {
        id: 1,
        ownerName: "Sarah Johnson",
        petName: "Buddy",
        petType: "Dog",
        serviceId: 1,
        serviceName: "Basic Pet Training",
        date: "2024-10-20",
        time: "10:00",
        status: "confirmed",
        notes: "First training session"
    },
    {
        id: 2,
        ownerName: "Mike Chen",
        petName: "Luna",
        petType: "Cat",
        serviceId: 3,
        serviceName: "Full Pet Grooming",
        date: "2024-10-21",
        time: "14:00",
        status: "pending",
        notes: "Nervous cat, please be gentle"
    },
    {
        id: 3,
        ownerName: "Emma Davis",
        petName: "Charlie",
        petType: "Bird",
        serviceId: 4,
        serviceName: "Bath & Brush",
        date: "2024-10-22",
        time: "11:30",
        status: "confirmed",
        notes: "Small bird, special care needed"
    }
];

let bookingRequests = [
    {
        id: 4,
        ownerName: "John Smith",
        petName: "Max",
        petType: "Dog",
        serviceId: 2,
        serviceName: "Advanced Pet Training",
        requestedDate: "2024-10-23",
        requestedTime: "15:00",
        status: "pending",
        notes: "Dog has aggression issues"
    }
];

let customers = [
    {
        id: 1,
        name: "Sarah Johnson",
        email: "sarah.johnson@email.com",
        phone: "(555) 123-4567",
        pets: ["Buddy (Dog)"],
        totalBookings: 8,
        lastService: "2024-09-15",
        rating: 5,
        notes: "Regular customer, very satisfied"
    },
    {
        id: 2,
        name: "Mike Chen",
        email: "mike.chen@email.com",
        phone: "(555) 234-5678",
        pets: ["Luna (Cat)", "Tiger (Cat)"],
        totalBookings: 5,
        lastService: "2024-08-20",
        rating: 4,
        notes: "Prefers weekend appointments"
    },
    {
        id: 3,
        name: "Emma Davis",
        email: "emma.davis@email.com",
        phone: "(555) 345-6789",
        pets: ["Charlie (Bird)"],
        totalBookings: 3,
        lastService: "2024-07-10",
        rating: 5,
        notes: "First-time bird owner, needs guidance"
    }
];

let reviews = [
    {
        id: 1,
        customerName: "Sarah Johnson",
        serviceName: "Basic Pet Training",
        rating: 5,
        comment: "Excellent service! Buddy learned so much in just a few sessions.",
        date: "2024-09-15"
    },
    {
        id: 2,
        customerName: "Mike Chen",
        serviceName: "Full Pet Grooming",
        rating: 4,
        comment: "Great grooming service, Luna looked beautiful afterwards.",
        date: "2024-08-20"
    }
];

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupTabNavigation();
    setTodayDate();
});

function initializeDashboard() {
    displayServices();
    displayBookings();
    displayBookingRequests();
    displayCustomers();
    displayRecentReviews();
    updateServiceCategories();
}

function setupTabNavigation() {
    const tabs = document.querySelectorAll('.tabs li');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all tabs and panes
            tabs.forEach(t => t.classList.remove('is-active'));
            tabPanes.forEach(pane => {
                pane.classList.remove('is-active');
                pane.style.display = 'none';
            });

            // Add active class to clicked tab and corresponding pane
            this.classList.add('is-active');
            const targetPane = document.getElementById(targetTab + '-tab');
            if (targetPane) {
                targetPane.classList.add('is-active');
                targetPane.style.display = 'block';
            }
        });
    });
}

function displayServices() {
    const container = document.getElementById('servicesContainer');
    if (!container) return;

    container.innerHTML = '';

    if (services.length === 0) {
        container.innerHTML = '<div class="column is-12"><p class="has-text-centered">No services available.</p></div>';
        return;
    }

    services.forEach(service => {
        const serviceCard = createServiceCard(service);
        container.appendChild(serviceCard);
    });
}

function createServiceCard(service) {
    const card = document.createElement('div');
    card.className = 'column is-6';
    
    const categoryIcon = getCategoryIcon(service.category);
    const categoryColor = getCategoryColor(service.category);
    
    card.innerHTML = `
        <div class="card">
            <div class="card-content">
                <div class="media">
                    <div class="media-left">
                        <span class="icon is-large ${categoryColor}">
                            <i class="${categoryIcon} fa-2x"></i>
                        </span>
                    </div>
                    <div class="media-content">
                        <p class="title is-4">${service.name}</p>
                        <p class="subtitle is-6">${capitalizeFirst(service.category.replace('-', ' '))}</p>
                    </div>
                </div>
                <div class="content">
                    <p><strong>Price:</strong> $${service.price.toFixed(2)}</p>
                    <p><strong>Duration:</strong> ${formatDuration(service.duration)}</p>
                    <p><strong>Description:</strong> ${service.description}</p>
                    <p><strong>Available:</strong> ${formatAvailableDays(service.availableDays)}</p>
                    <p><strong>Status:</strong> 
                        <span class="tag ${service.isActive ? 'is-success' : 'is-danger'}">
                            ${service.isActive ? 'Active' : 'Inactive'}
                        </span>
                    </p>
                </div>
                <div class="buttons">
                    <button class="button is-info is-small" onclick="editService(${service.id})">
                        <span class="icon">
                            <i class="fas fa-edit"></i>
                        </span>
                        <span>Edit</span>
                    </button>
                    <button class="button ${service.isActive ? 'is-warning' : 'is-success'} is-small" 
                            onclick="toggleServiceStatus(${service.id})">
                        <span class="icon">
                            <i class="fas fa-${service.isActive ? 'pause' : 'play'}"></i>
                        </span>
                        <span>${service.isActive ? 'Deactivate' : 'Activate'}</span>
                    </button>
                    <button class="button is-danger is-small" onclick="deleteService(${service.id})">
                        <span class="icon">
                            <i class="fas fa-trash"></i>
                        </span>
                        <span>Delete</span>
                    </button>
                </div>
            </div>
        </div>
    `;
    return card;
}

function displayBookings() {
    const tbody = document.getElementById('bookingsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (providerBookings.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="has-text-centered">No bookings scheduled.</td></tr>';
        return;
    }

    providerBookings.forEach(booking => {
        const row = createBookingRow(booking);
        tbody.appendChild(row);
    });
}

function createBookingRow(booking) {
    const row = document.createElement('tr');
    
    const statusClass = booking.status === 'confirmed' ? 'is-success' : 
                       booking.status === 'pending' ? 'is-warning' : 
                       booking.status === 'completed' ? 'is-info' : 'is-danger';
    
    row.innerHTML = `
        <td><strong>${booking.ownerName}</strong></td>
        <td>${booking.petName} (${booking.petType})</td>
        <td>${booking.serviceName}</td>
        <td>${formatDate(booking.date)} ${booking.time}</td>
        <td>
            <span class="tag ${statusClass}">${capitalizeFirst(booking.status)}</span>
        </td>
        <td>
            <div class="buttons">
                <button class="button is-info is-small" onclick="editBooking(${booking.id})">
                    <span class="icon">
                        <i class="fas fa-edit"></i>
                    </span>
                </button>
                <button class="button is-success is-small" onclick="completeBooking(${booking.id})">
                    <span class="icon">
                        <i class="fas fa-check"></i>
                    </span>
                </button>
                <button class="button is-danger is-small" onclick="cancelBooking(${booking.id})">
                    <span class="icon">
                        <i class="fas fa-times"></i>
                    </span>
                </button>
            </div>
        </td>
    `;
    return row;
}

function displayBookingRequests() {
    const container = document.getElementById('bookingRequests');
    if (!container) return;

    container.innerHTML = '';

    if (bookingRequests.length === 0) {
        container.innerHTML = '<p class="has-text-centered">No pending requests.</p>';
        return;
    }

    bookingRequests.forEach(request => {
        const requestCard = createBookingRequestCard(request);
        container.appendChild(requestCard);
    });
}

function createBookingRequestCard(request) {
    const card = document.createElement('div');
    card.className = 'notification is-light';
    card.innerHTML = `
        <div class="content">
            <p><strong>${request.petName} (${request.petType})</strong></p>
            <p>Owner: ${request.ownerName}</p>
            <p>Service: ${request.serviceName}</p>
            <p>Requested: ${formatDate(request.requestedDate)} at ${request.requestedTime}</p>
            ${request.notes ? `<p>Notes: ${request.notes}</p>` : ''}
        </div>
        <div class="buttons">
            <button class="button is-success is-small" onclick="approveBookingRequest(${request.id})">
                <span class="icon">
                    <i class="fas fa-check"></i>
                </span>
                <span>Approve</span>
            </button>
            <button class="button is-danger is-small" onclick="rejectBookingRequest(${request.id})">
                <span class="icon">
                    <i class="fas fa-times"></i>
                </span>
                <span>Reject</span>
            </button>
        </div>
    `;
    return card;
}

function displayCustomers() {
    const container = document.getElementById('customersContainer');
    if (!container) return;

    container.innerHTML = '';

    customers.forEach(customer => {
        const customerCard = createCustomerCard(customer);
        container.appendChild(customerCard);
    });
}

function createCustomerCard(customer) {
    const card = document.createElement('div');
    card.className = 'column is-4';
    card.innerHTML = `
        <div class="card">
            <div class="card-content">
                <div class="media">
                    <div class="media-left">
                        <span class="icon is-large has-text-primary">
                            <i class="fas fa-user-circle fa-3x"></i>
                        </span>
                    </div>
                    <div class="media-content">
                        <p class="title is-4">${customer.name}</p>
                        <p class="subtitle is-6">${customer.pets.join(', ')}</p>
                    </div>
                </div>
                <div class="content">
                    <p><strong>Email:</strong> ${customer.email}</p>
                    <p><strong>Phone:</strong> ${customer.phone}</p>
                    <p><strong>Total Bookings:</strong> ${customer.totalBookings}</p>
                    <p><strong>Last Service:</strong> ${formatDate(customer.lastService)}</p>
                    <p><strong>Rating:</strong> 
                        ${generateStarRating(customer.rating)}
                    </p>
                    ${customer.notes ? `<p><strong>Notes:</strong> ${customer.notes}</p>` : ''}
                </div>
                <div class="buttons">
                    <button class="button is-primary is-small" onclick="viewCustomerHistory(${customer.id})">
                        <span class="icon">
                            <i class="fas fa-history"></i>
                        </span>
                        <span>History</span>
                    </button>
                    <button class="button is-info is-small" onclick="contactCustomer(${customer.id})">
                        <span class="icon">
                            <i class="fas fa-phone"></i>
                        </span>
                        <span>Contact</span>
                    </button>
                </div>
            </div>
        </div>
    `;
    return card;
}

function displayRecentReviews() {
    const container = document.getElementById('recentReviews');
    if (!container) return;

    container.innerHTML = '';

    if (reviews.length === 0) {
        container.innerHTML = '<p class="has-text-centered">No recent reviews.</p>';
        return;
    }

    reviews.slice(0, 3).forEach(review => {
        const reviewCard = createReviewCard(review);
        container.appendChild(reviewCard);
    });
}

function createReviewCard(review) {
    const card = document.createElement('div');
    card.className = 'notification is-light';
    card.innerHTML = `
        <div class="content">
            <p><strong>${review.customerName}</strong></p>
            <p>Service: ${review.serviceName}</p>
            <p>Rating: ${generateStarRating(review.rating)}</p>
            <p><em>"${review.comment}"</em></p>
            <small>${formatDate(review.date)}</small>
        </div>
    `;
    return card;
}

function updateServiceCategories() {
    const trainingCount = services.filter(s => s.category === 'training').length;
    const groomingCount = services.filter(s => s.category === 'grooming').length;
    const hostingCount = services.filter(s => s.category === 'hosting').length;
    
    // Update the counts in the UI if elements exist
    const trainingTag = document.querySelector('.level-right .tag:nth-of-type(1)');
    const groomingTag = document.querySelector('.level-right .tag:nth-of-type(2)');
    const hostingTag = document.querySelector('.level-right .tag:nth-of-type(3)');
    
    if (trainingTag) trainingTag.textContent = trainingCount;
    if (groomingTag) groomingTag.textContent = groomingCount;
    if (hostingTag) hostingTag.textContent = hostingCount;
}

// Modal functions
function showAddServiceModal() {
    const modal = document.getElementById('addServiceModal');
    modal.classList.add('is-active');
}

function showManageBookingsModal() {
    // Switch to bookings tab
    const bookingsTab = document.querySelector('[data-tab="bookings"]');
    if (bookingsTab) {
        bookingsTab.click();
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('is-active');
    
    const form = modal.querySelector('form');
    if (form) {
        form.reset();
    }
}

function addService() {
    const form = document.getElementById('addServiceForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const availableDays = Array.from(document.querySelectorAll('input[name="availableDays"]:checked'))
                              .map(checkbox => checkbox.value);

    if (availableDays.length === 0) {
        showNotification('Please select at least one available day', 'warning');
        return;
    }

    const newService = {
        id: services.length + 1,
        name: document.getElementById('serviceName').value,
        category: document.getElementById('serviceCategory').value,
        price: parseFloat(document.getElementById('servicePrice').value),
        duration: parseInt(document.getElementById('serviceDuration').value),
        description: document.getElementById('serviceDescription').value,
        availableDays: availableDays,
        isActive: true
    };

    services.push(newService);
    displayServices();
    updateServiceCategories();
    closeModal('addServiceModal');
    showNotification('Service added successfully!', 'success');
}

function editService(serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (!service) return;

    showEditServiceModal(service);
}

function showEditServiceModal(service) {
    let modal = document.getElementById('editServiceModal');
    if (!modal) {
        modal = createEditServiceModal();
        document.body.appendChild(modal);
    }

    // Populate form with service data
    document.getElementById('editServiceName').value = service.name;
    document.getElementById('editServiceCategory').value = service.category;
    document.getElementById('editServicePrice').value = service.price;
    document.getElementById('editServiceDuration').value = service.duration;
    document.getElementById('editServiceDescription').value = service.description;
    document.getElementById('editServiceId').value = service.id;

    // Set available days checkboxes
    const checkboxes = document.querySelectorAll('input[name="editAvailableDays"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = service.availableDays.includes(checkbox.value);
    });

    modal.classList.add('is-active');
}

function toggleServiceStatus(serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (service) {
        service.isActive = !service.isActive;
        displayServices();
        showNotification(`Service ${service.isActive ? 'activated' : 'deactivated'} successfully!`, 'success');
    }
}

function deleteService(serviceId) {
    if (confirm('Are you sure you want to delete this service?')) {
        services = services.filter(s => s.id !== serviceId);
        displayServices();
        updateServiceCategories();
        showNotification('Service deleted successfully!', 'success');
    }
}

// Booking management functions
function editBooking(bookingId) {
    showNotification(`Edit booking ${bookingId} - Feature coming soon!`, 'info');
}

function completeBooking(bookingId) {
    const booking = providerBookings.find(b => b.id === bookingId);
    if (booking) {
        booking.status = 'completed';
        displayBookings();
        showNotification('Booking marked as completed!', 'success');
    }
}

function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        providerBookings = providerBookings.filter(b => b.id !== bookingId);
        displayBookings();
        showNotification('Booking cancelled successfully!', 'success');
    }
}

function approveBookingRequest(requestId) {
    const request = bookingRequests.find(r => r.id === requestId);
    if (!request) return;

    // Move to bookings
    const newBooking = {
        id: providerBookings.length + 1,
        ownerName: request.ownerName,
        petName: request.petName,
        petType: request.petType,
        serviceId: request.serviceId,
        serviceName: request.serviceName,
        date: request.requestedDate,
        time: request.requestedTime,
        status: 'confirmed',
        notes: request.notes
    };

    providerBookings.push(newBooking);
    bookingRequests = bookingRequests.filter(r => r.id !== requestId);
    
    displayBookings();
    displayBookingRequests();
    showNotification('Booking request approved!', 'success');
}

function rejectBookingRequest(requestId) {
    if (confirm('Are you sure you want to reject this request?')) {
        bookingRequests = bookingRequests.filter(r => r.id !== requestId);
        displayBookingRequests();
        showNotification('Booking request rejected.', 'info');
    }
}

// Customer management functions
function viewCustomerHistory(customerId) {
    showNotification(`View history for customer ${customerId} - Feature coming soon!`, 'info');
}

function contactCustomer(customerId) {
    const customer = customers.find(c => c.id === customerId);
    if (customer) {
        showNotification(`Contact ${customer.name} at ${customer.email} or ${customer.phone}`, 'info');
    }
}

// Search and filter functions
function filterServices() {
    const filterValue = document.getElementById('serviceFilter').value;
    
    if (filterValue === 'all') {
        displayServices();
        return;
    }
    
    const filteredServices = services.filter(service => service.category === filterValue);
    displayFilteredServices(filteredServices);
}

function searchCustomers() {
    const searchTerm = document.getElementById('customerSearch').value.toLowerCase();
    const filteredCustomers = customers.filter(customer => 
        customer.name.toLowerCase().includes(searchTerm) ||
        customer.email.toLowerCase().includes(searchTerm) ||
        customer.pets.some(pet => pet.toLowerCase().includes(searchTerm))
    );
    
    displayFilteredCustomers(filteredCustomers);
}

function filterBookings() {
    const selectedDate = document.getElementById('bookingDate').value;
    if (!selectedDate) {
        displayBookings();
        return;
    }
    
    const filteredBookings = providerBookings.filter(booking => 
        booking.date === selectedDate
    );
    
    displayFilteredBookings(filteredBookings);
}

// Report generation
function generateEarningsReport() {
    showNotification('Generating earnings report...', 'info');
    setTimeout(() => {
        showNotification('Earnings report generated successfully!', 'success');
    }, 2000);
}

// Utility functions
function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
        dateInput.value = today;
    }
}

function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

function formatDuration(minutes) {
    if (minutes >= 1440) {
        const days = Math.floor(minutes / 1440);
        return `${days} day${days > 1 ? 's' : ''}`;
    } else if (minutes >= 60) {
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
    } else {
        return `${minutes}m`;
    }
}

function formatAvailableDays(days) {
    const dayNames = {
        'monday': 'Mon',
        'tuesday': 'Tue',
        'wednesday': 'Wed',
        'thursday': 'Thu',
        'friday': 'Fri',
        'saturday': 'Sat',
        'sunday': 'Sun'
    };
    
    return days.map(day => dayNames[day] || day).join(', ');
}

function getCategoryIcon(category) {
    const icons = {
        'training': 'fas fa-graduation-cap',
        'grooming': 'fas fa-cut',
        'hosting': 'fas fa-home',
        'walking': 'fas fa-running',
        'sitting': 'fas fa-couch',
        'other': 'fas fa-briefcase'
    };
    return icons[category] || icons.other;
}

function getCategoryColor(category) {
    const colors = {
        'training': 'has-text-info',
        'grooming': 'has-text-success',
        'hosting': 'has-text-warning',
        'walking': 'has-text-primary',
        'sitting': 'has-text-danger',
        'other': 'has-text-grey'
    };
    return colors[category] || colors.other;
}

function generateStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<span class="has-text-warning"><i class="fas fa-star"></i></span>';
        } else {
            stars += '<span class="has-text-grey-light"><i class="fas fa-star"></i></span>';
        }
    }
    return stars;
}

function displayFilteredServices(filteredServices) {
    const container = document.getElementById('servicesContainer');
    if (!container) return;

    container.innerHTML = '';

    if (filteredServices.length === 0) {
        container.innerHTML = '<div class="column is-12"><p class="has-text-centered">No services found.</p></div>';
        return;
    }

    filteredServices.forEach(service => {
        const serviceCard = createServiceCard(service);
        container.appendChild(serviceCard);
    });
}

function displayFilteredCustomers(filteredCustomers) {
    const container = document.getElementById('customersContainer');
    if (!container) return;

    container.innerHTML = '';

    if (filteredCustomers.length === 0) {
        container.innerHTML = '<div class="column is-12"><p class="has-text-centered">No customers found.</p></div>';
        return;
    }

    filteredCustomers.forEach(customer => {
        const customerCard = createCustomerCard(customer);
        container.appendChild(customerCard);
    });
}

function displayFilteredBookings(filteredBookings) {
    const tbody = document.getElementById('bookingsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (filteredBookings.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="has-text-centered">No bookings for selected date.</td></tr>';
        return;
    }

    filteredBookings.forEach(booking => {
        const row = createBookingRow(booking);
        tbody.appendChild(row);
    });
}

// Create additional modals
function createEditServiceModal() {
    const modal = document.createElement('div');
    modal.id = 'editServiceModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-background" onclick="closeModal('editServiceModal')"></div>
        <div class="modal-card">
            <header class="modal-card-head">
                <p class="modal-card-title">Edit Service</p>
                <button class="delete" onclick="closeModal('editServiceModal')"></button>
            </header>
            <section class="modal-card-body">
                <form id="editServiceForm">
                    <input type="hidden" id="editServiceId">
                    <div class="field">
                        <label class="label">Service Name</label>
                        <div class="control">
                            <input class="input" type="text" id="editServiceName" required>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label">Category</label>
                        <div class="control">
                            <div class="select is-fullwidth">
                                <select id="editServiceCategory" required>
                                    <option value="training">Pet Training</option>
                                    <option value="grooming">Pet Grooming</option>
                                    <option value="hosting">Pet Hosting</option>
                                    <option value="walking">Dog Walking</option>
                                    <option value="sitting">Pet Sitting</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label">Price ($)</label>
                        <div class="control">
                            <input class="input" type="number" id="editServicePrice" min="0" step="0.01" required>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label">Duration (minutes)</label>
                        <div class="control">
                            <input class="input" type="number" id="editServiceDuration" min="15" step="15" required>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label">Description</label>
                        <div class="control">
                            <textarea class="textarea" id="editServiceDescription" required></textarea>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label">Available Days</label>
                        <div class="control">
                            <label class="checkbox">
                                <input type="checkbox" value="monday" name="editAvailableDays"> Monday
                            </label><br>
                            <label class="checkbox">
                                <input type="checkbox" value="tuesday" name="editAvailableDays"> Tuesday
                            </label><br>
                            <label class="checkbox">
                                <input type="checkbox" value="wednesday" name="editAvailableDays"> Wednesday
                            </label><br>
                            <label class="checkbox">
                                <input type="checkbox" value="thursday" name="editAvailableDays"> Thursday
                            </label><br>
                            <label class="checkbox">
                                <input type="checkbox" value="friday" name="editAvailableDays"> Friday
                            </label><br>
                            <label class="checkbox">
                                <input type="checkbox" value="saturday" name="editAvailableDays"> Saturday
                            </label><br>
                            <label class="checkbox">
                                <input type="checkbox" value="sunday" name="editAvailableDays"> Sunday
                            </label>
                        </div>
                    </div>
                </form>
            </section>
            <footer class="modal-card-foot">
                <button class="button is-success" onclick="saveEditedService()">Save Changes</button>
                <button class="button" onclick="closeModal('editServiceModal')">Cancel</button>
            </footer>
        </div>
    `;
    return modal;
}

function saveEditedService() {
    const serviceId = parseInt(document.getElementById('editServiceId').value);
    const service = services.find(s => s.id === serviceId);
    
    if (service) {
        const availableDays = Array.from(document.querySelectorAll('input[name="editAvailableDays"]:checked'))
                                  .map(checkbox => checkbox.value);

        if (availableDays.length === 0) {
            showNotification('Please select at least one available day', 'warning');
            return;
        }

        service.name = document.getElementById('editServiceName').value;
        service.category = document.getElementById('editServiceCategory').value;
        service.price = parseFloat(document.getElementById('editServicePrice').value);
        service.duration = parseInt(document.getElementById('editServiceDuration').value);
        service.description = document.getElementById('editServiceDescription').value;
        service.availableDays = availableDays;
        
        displayServices();
        updateServiceCategories();
        closeModal('editServiceModal');
        showNotification('Service updated successfully!', 'success');
    }
}

// Notification function (if not already defined)
if (typeof showNotification !== 'function') {
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification is-${type}`;
        notification.innerHTML = `
            <button class="delete" onclick="this.parentElement.remove()"></button>
            ${message}
        `;
        
        const firstSection = document.querySelector('section');
        if (firstSection) {
            document.body.insertBefore(notification, firstSection);
        }
        
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }
}
