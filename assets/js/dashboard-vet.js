// Vet Dashboard JavaScript

// Sample data
let medicines = [
    {
        id: 1,
        name: "Amoxicillin",
        category: "antibiotics",
        stock: 45,
        price: 12.50,
        expiry: "2025-03-15",
        description: "Broad-spectrum antibiotic for bacterial infections"
    },
    {
        id: 2,
        name: "Rabies Vaccine",
        category: "vaccines",
        stock: 8,
        price: 25.00,
        expiry: "2024-12-20",
        description: "Annual rabies vaccination"
    },
    {
        id: 3,
        name: "Pain Relief Tablets",
        category: "pain-relief",
        stock: 120,
        price: 8.75,
        expiry: "2025-06-10",
        description: "Pain management for post-surgery recovery"
    },
    {
        id: 4,
        name: "Vitamin B Complex",
        category: "vitamins",
        stock: 3,
        price: 15.00,
        expiry: "2024-11-30",
        description: "Essential vitamins for pet health"
    },
    {
        id: 5,
        name: "Surgical Sutures",
        category: "surgery",
        stock: 25,
        price: 5.50,
        expiry: "2026-01-15",
        description: "Sterile sutures for surgical procedures"
    }
];

let vetAppointments = [
    {
        id: 1,
        ownerName: "Sarah Johnson",
        petName: "Buddy",
        petType: "Dog",
        service: "consultation",
        date: "2024-10-20",
        time: "09:00",
        status: "confirmed",
        notes: "Annual checkup"
    },
    {
        id: 2,
        ownerName: "Mike Chen",
        petName: "Luna",
        petType: "Cat",
        service: "vaccination",
        date: "2024-10-20",
        time: "10:30",
        status: "confirmed",
        notes: "Rabies vaccine due"
    },
    {
        id: 3,
        ownerName: "Emma Davis",
        petName: "Charlie",
        petType: "Bird",
        service: "emergency",
        date: "2024-10-21",
        time: "14:00",
        status: "pending",
        notes: "Injury to wing"
    }
];

let appointmentRequests = [
    {
        id: 4,
        ownerName: "John Smith",
        petName: "Max",
        petType: "Dog",
        service: "consultation",
        requestedDate: "2024-10-22",
        requestedTime: "11:00",
        status: "pending",
        notes: "First visit"
    }
];

let patients = [
    {
        id: 1,
        name: "Buddy",
        owner: "Sarah Johnson",
        species: "Dog",
        breed: "Golden Retriever",
        age: 3,
        lastVisit: "2024-09-15",
        condition: "Healthy",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
        id: 2,
        name: "Luna",
        owner: "Mike Chen",
        species: "Cat",
        breed: "Persian",
        age: 2,
        lastVisit: "2024-08-20",
        condition: "Vaccination due",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    }
];

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupTabNavigation();
    setTodayDate();
});

function initializeDashboard() {
    displayAppointments();
    displayMedicines();
    displayAppointmentRequests();
    displayPatients();
    displayLowStockAlerts();
    displayExpiringMedicines();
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

function displayAppointments() {
    const container = document.getElementById('appointmentsContainer');
    if (!container) return;

    container.innerHTML = '';

    if (vetAppointments.length === 0) {
        container.innerHTML = '<p class="has-text-centered">No appointments scheduled.</p>';
        return;
    }

    vetAppointments.forEach(appointment => {
        const appointmentCard = createAppointmentCard(appointment);
        container.appendChild(appointmentCard);
    });
}

function createAppointmentCard(appointment) {
    const card = document.createElement('div');
    card.className = 'box';
    
    const statusClass = appointment.status === 'confirmed' ? 'is-success' : 
                       appointment.status === 'pending' ? 'is-warning' : 'is-danger';
    
    card.innerHTML = `
        <div class="level">
            <div class="level-left">
                <div>
                    <p class="title is-5">${appointment.petName} (${appointment.petType})</p>
                    <p class="subtitle is-6">Owner: ${appointment.ownerName}</p>
                    <p><strong>Service:</strong> ${capitalizeFirst(appointment.service)}</p>
                    <p><strong>Date:</strong> ${formatDate(appointment.date)} at ${appointment.time}</p>
                    ${appointment.notes ? `<p><strong>Notes:</strong> ${appointment.notes}</p>` : ''}
                </div>
            </div>
            <div class="level-right">
                <span class="tag ${statusClass}">${capitalizeFirst(appointment.status)}</span>
            </div>
        </div>
        <div class="buttons">
            <button class="button is-info is-small" onclick="editAppointment(${appointment.id})">
                <span class="icon">
                    <i class="fas fa-edit"></i>
                </span>
                <span>Edit</span>
            </button>
            <button class="button is-success is-small" onclick="completeAppointment(${appointment.id})">
                <span class="icon">
                    <i class="fas fa-check"></i>
                </span>
                <span>Complete</span>
            </button>
            <button class="button is-danger is-small" onclick="cancelAppointment(${appointment.id})">
                <span class="icon">
                    <i class="fas fa-times"></i>
                </span>
                <span>Cancel</span>
            </button>
        </div>
    `;
    return card;
}

function displayMedicines() {
    const tbody = document.getElementById('medicineTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    medicines.forEach(medicine => {
        const row = createMedicineRow(medicine);
        tbody.appendChild(row);
    });
}

function createMedicineRow(medicine) {
    const row = document.createElement('tr');
    
    const stockStatus = medicine.stock < 10 ? 'has-text-danger' : 
                       medicine.stock < 25 ? 'has-text-warning' : 'has-text-success';
    
    const expiryDate = new Date(medicine.expiry);
    const today = new Date();
    const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
    const expiryStatus = daysUntilExpiry < 30 ? 'has-text-danger' : 
                        daysUntilExpiry < 90 ? 'has-text-warning' : 'has-text-success';
    
    row.innerHTML = `
        <td><strong>${medicine.name}</strong></td>
        <td>${capitalizeFirst(medicine.category.replace('-', ' '))}</td>
        <td class="${stockStatus}"><strong>${medicine.stock}</strong></td>
        <td class="${expiryStatus}">${formatDate(medicine.expiry)}</td>
        <td>
            <span class="tag ${medicine.stock < 10 ? 'is-danger' : medicine.stock < 25 ? 'is-warning' : 'is-success'}">
                ${medicine.stock < 10 ? 'Low Stock' : medicine.stock < 25 ? 'Medium' : 'In Stock'}
            </span>
        </td>
        <td>
            <div class="buttons">
                <button class="button is-small is-info" onclick="editMedicine(${medicine.id})">
                    <span class="icon">
                        <i class="fas fa-edit"></i>
                    </span>
                </button>
                <button class="button is-small is-primary" onclick="updateStock(${medicine.id})">
                    <span class="icon">
                        <i class="fas fa-plus"></i>
                    </span>
                </button>
                <button class="button is-small is-danger" onclick="deleteMedicine(${medicine.id})">
                    <span class="icon">
                        <i class="fas fa-trash"></i>
                    </span>
                </button>
            </div>
        </td>
    `;
    return row;
}

function displayAppointmentRequests() {
    const container = document.getElementById('appointmentRequests');
    if (!container) return;

    container.innerHTML = '';

    if (appointmentRequests.length === 0) {
        container.innerHTML = '<p class="has-text-centered">No pending requests.</p>';
        return;
    }

    appointmentRequests.forEach(request => {
        const requestCard = createRequestCard(request);
        container.appendChild(requestCard);
    });
}

function createRequestCard(request) {
    const card = document.createElement('div');
    card.className = 'notification is-light';
    card.innerHTML = `
        <div class="content">
            <p><strong>${request.petName} (${request.petType})</strong></p>
            <p>Owner: ${request.ownerName}</p>
            <p>Service: ${capitalizeFirst(request.service)}</p>
            <p>Requested: ${formatDate(request.requestedDate)} at ${request.requestedTime}</p>
            ${request.notes ? `<p>Notes: ${request.notes}</p>` : ''}
        </div>
        <div class="buttons">
            <button class="button is-success is-small" onclick="approveRequest(${request.id})">
                <span class="icon">
                    <i class="fas fa-check"></i>
                </span>
                <span>Approve</span>
            </button>
            <button class="button is-danger is-small" onclick="rejectRequest(${request.id})">
                <span class="icon">
                    <i class="fas fa-times"></i>
                </span>
                <span>Reject</span>
            </button>
        </div>
    `;
    return card;
}

function displayPatients() {
    const container = document.getElementById('patientsContainer');
    if (!container) return;

    container.innerHTML = '';

    patients.forEach(patient => {
        const patientCard = createPatientCard(patient);
        container.appendChild(patientCard);
    });
}

function createPatientCard(patient) {
    const card = document.createElement('div');
    card.className = 'column is-4';
    card.innerHTML = `
        <div class="card">
            <div class="card-image">
                <figure class="image is-4by3">
                    <img src="${patient.image}" alt="${patient.name}">
                </figure>
            </div>
            <div class="card-content">
                <div class="media">
                    <div class="media-content">
                        <p class="title is-4">${patient.name}</p>
                        <p class="subtitle is-6">${patient.breed}</p>
                    </div>
                </div>
                <div class="content">
                    <p><strong>Owner:</strong> ${patient.owner}</p>
                    <p><strong>Species:</strong> ${patient.species}</p>
                    <p><strong>Age:</strong> ${patient.age} years</p>
                    <p><strong>Last Visit:</strong> ${formatDate(patient.lastVisit)}</p>
                    <p><strong>Condition:</strong> ${patient.condition}</p>
                </div>
                <div class="buttons">
                    <button class="button is-primary is-small" onclick="viewPatientHistory(${patient.id})">
                        <span class="icon">
                            <i class="fas fa-history"></i>
                        </span>
                        <span>History</span>
                    </button>
                    <button class="button is-info is-small" onclick="addPatientNote(${patient.id})">
                        <span class="icon">
                            <i class="fas fa-notes-medical"></i>
                        </span>
                        <span>Add Note</span>
                    </button>
                </div>
            </div>
        </div>
    `;
    return card;
}

function displayLowStockAlerts() {
    const container = document.getElementById('lowStockAlerts');
    if (!container) return;

    const lowStockItems = medicines.filter(medicine => medicine.stock < 10);
    container.innerHTML = '';

    if (lowStockItems.length === 0) {
        container.innerHTML = '<p class="has-text-centered">No low stock items.</p>';
        return;
    }

    lowStockItems.forEach(item => {
        const alert = document.createElement('div');
        alert.className = 'notification is-warning is-light';
        alert.innerHTML = `
            <p><strong>${item.name}</strong></p>
            <p>Stock: ${item.stock} units</p>
            <button class="button is-small is-primary" onclick="updateStock(${item.id})">
                Restock
            </button>
        `;
        container.appendChild(alert);
    });
}

function displayExpiringMedicines() {
    const container = document.getElementById('expiringMedicines');
    if (!container) return;

    const today = new Date();
    const expiringSoon = medicines.filter(medicine => {
        const expiryDate = new Date(medicine.expiry);
        const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
        return daysUntilExpiry < 90 && daysUntilExpiry > 0;
    });

    container.innerHTML = '';

    if (expiringSoon.length === 0) {
        container.innerHTML = '<p class="has-text-centered">No medicines expiring soon.</p>';
        return;
    }

    expiringSoon.forEach(item => {
        const expiryDate = new Date(item.expiry);
        const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
        const alert = document.createElement('div');
        alert.className = `notification ${daysUntilExpiry < 30 ? 'is-danger' : 'is-warning'} is-light`;
        alert.innerHTML = `
            <p><strong>${item.name}</strong></p>
            <p>Expires in ${daysUntilExpiry} days</p>
            <p>${formatDate(item.expiry)}</p>
        `;
        container.appendChild(alert);
    });
}

// Modal functions
function showAddMedicineModal() {
    const modal = document.getElementById('addMedicineModal');
    modal.classList.add('is-active');
    setMinExpiryDate();
}

function showAppointmentModal() {
    const modal = document.getElementById('scheduleAppointmentModal');
    modal.classList.add('is-active');
    setMinAppointmentDate();
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('is-active');
    
    const form = modal.querySelector('form');
    if (form) {
        form.reset();
    }
}

function addMedicine() {
    const form = document.getElementById('addMedicineForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const newMedicine = {
        id: medicines.length + 1,
        name: document.getElementById('medicineName').value,
        category: document.getElementById('medicineCategory').value,
        stock: parseInt(document.getElementById('medicineStock').value),
        price: parseFloat(document.getElementById('medicinePrice').value),
        expiry: document.getElementById('medicineExpiry').value,
        description: document.getElementById('medicineDescription').value
    };

    medicines.push(newMedicine);
    displayMedicines();
    displayLowStockAlerts();
    displayExpiringMedicines();
    closeModal('addMedicineModal');
    showNotification('Medicine added successfully!', 'success');
}

function scheduleAppointment() {
    const form = document.getElementById('scheduleAppointmentForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const newAppointment = {
        id: vetAppointments.length + 1,
        ownerName: document.getElementById('ownerName').value,
        petName: document.getElementById('petNameAppt').value,
        petType: 'Pet', // Default
        service: document.getElementById('serviceTypeAppt').value,
        date: document.getElementById('appointmentDateSchedule').value,
        time: document.getElementById('appointmentTimeSchedule').value,
        status: 'confirmed',
        notes: document.getElementById('appointmentNotesSchedule').value
    };

    vetAppointments.push(newAppointment);
    displayAppointments();
    closeModal('scheduleAppointmentModal');
    showNotification('Appointment scheduled successfully!', 'success');
}

function editMedicine(medicineId) {
    const medicine = medicines.find(m => m.id === medicineId);
    if (!medicine) return;

    showEditMedicineModal(medicine);
}

function showEditMedicineModal(medicine) {
    // Create edit modal if it doesn't exist
    let modal = document.getElementById('editMedicineModal');
    if (!modal) {
        modal = createEditMedicineModal();
        document.body.appendChild(modal);
    }

    // Populate form with medicine data
    document.getElementById('editMedicineName').value = medicine.name;
    document.getElementById('editMedicineCategory').value = medicine.category;
    document.getElementById('editMedicineStock').value = medicine.stock;
    document.getElementById('editMedicinePrice').value = medicine.price;
    document.getElementById('editMedicineExpiry').value = medicine.expiry;
    document.getElementById('editMedicineDescription').value = medicine.description;
    document.getElementById('editMedicineId').value = medicine.id;

    modal.classList.add('is-active');
}

function updateStock(medicineId) {
    const medicine = medicines.find(m => m.id === medicineId);
    if (!medicine) return;

    showUpdateStockModal(medicine);
}

function showUpdateStockModal(medicine) {
    // Create update stock modal if it doesn't exist
    let modal = document.getElementById('updateStockModal');
    if (!modal) {
        modal = createUpdateStockModal();
        document.body.appendChild(modal);
    }

    document.getElementById('stockMedicineName').textContent = medicine.name;
    document.getElementById('currentStock').textContent = medicine.stock;
    document.getElementById('stockMedicineId').value = medicine.id;
    document.getElementById('additionalStock').value = '';

    modal.classList.add('is-active');
}

function deleteMedicine(medicineId) {
    if (confirm('Are you sure you want to delete this medicine?')) {
        medicines = medicines.filter(m => m.id !== medicineId);
        displayMedicines();
        displayLowStockAlerts();
        displayExpiringMedicines();
        showNotification('Medicine deleted successfully!', 'success');
    }
}

// Search and filter functions
function searchMedicines() {
    const searchTerm = document.getElementById('medicineSearch').value.toLowerCase();
    const filteredMedicines = medicines.filter(medicine => 
        medicine.name.toLowerCase().includes(searchTerm) ||
        medicine.category.toLowerCase().includes(searchTerm)
    );
    
    displayFilteredMedicines(filteredMedicines);
}

function searchPatients() {
    const searchTerm = document.getElementById('patientSearch').value.toLowerCase();
    const filteredPatients = patients.filter(patient => 
        patient.name.toLowerCase().includes(searchTerm) ||
        patient.owner.toLowerCase().includes(searchTerm) ||
        patient.species.toLowerCase().includes(searchTerm)
    );
    
    displayFilteredPatients(filteredPatients);
}

function filterAppointments() {
    const selectedDate = document.getElementById('appointmentDate').value;
    if (!selectedDate) {
        displayAppointments();
        return;
    }
    
    const filteredAppointments = vetAppointments.filter(appointment => 
        appointment.date === selectedDate
    );
    
    displayFilteredAppointments(filteredAppointments);
}

// Request management functions
function approveRequest(requestId) {
    const request = appointmentRequests.find(r => r.id === requestId);
    if (!request) return;

    // Move to appointments
    const newAppointment = {
        id: vetAppointments.length + 1,
        ownerName: request.ownerName,
        petName: request.petName,
        petType: request.petType,
        service: request.service,
        date: request.requestedDate,
        time: request.requestedTime,
        status: 'confirmed',
        notes: request.notes
    };

    vetAppointments.push(newAppointment);
    appointmentRequests = appointmentRequests.filter(r => r.id !== requestId);
    
    displayAppointments();
    displayAppointmentRequests();
    showNotification('Appointment request approved!', 'success');
}

function rejectRequest(requestId) {
    if (confirm('Are you sure you want to reject this request?')) {
        appointmentRequests = appointmentRequests.filter(r => r.id !== requestId);
        displayAppointmentRequests();
        showNotification('Appointment request rejected.', 'info');
    }
}

// Appointment management functions
function editAppointment(appointmentId) {
    showNotification(`Edit appointment ${appointmentId} - Feature coming soon!`, 'info');
}

function completeAppointment(appointmentId) {
    const appointment = vetAppointments.find(a => a.id === appointmentId);
    if (appointment) {
        appointment.status = 'completed';
        displayAppointments();
        showNotification('Appointment marked as completed!', 'success');
    }
}

function cancelAppointment(appointmentId) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        vetAppointments = vetAppointments.filter(a => a.id !== appointmentId);
        displayAppointments();
        showNotification('Appointment cancelled successfully!', 'success');
    }
}

// Patient management functions
function viewPatientHistory(patientId) {
    showNotification(`View history for patient ${patientId} - Feature coming soon!`, 'info');
}

function addPatientNote(patientId) {
    showNotification(`Add note for patient ${patientId} - Feature coming soon!`, 'info');
}

// Report generation
function generateReport() {
    showNotification('Generating monthly report...', 'info');
    setTimeout(() => {
        showNotification('Report generated successfully!', 'success');
    }, 2000);
}

// Utility functions
function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        dateInput.value = today;
    }
}

function setMinExpiryDate() {
    const today = new Date().toISOString().split('T')[0];
    const expiryInput = document.getElementById('medicineExpiry');
    if (expiryInput) {
        expiryInput.min = today;
    }
}

function setMinAppointmentDate() {
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('appointmentDateSchedule');
    if (dateInput) {
        dateInput.min = today;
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

function displayFilteredMedicines(filteredMedicines) {
    const tbody = document.getElementById('medicineTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';
    filteredMedicines.forEach(medicine => {
        const row = createMedicineRow(medicine);
        tbody.appendChild(row);
    });
}

function displayFilteredPatients(filteredPatients) {
    const container = document.getElementById('patientsContainer');
    if (!container) return;

    container.innerHTML = '';
    filteredPatients.forEach(patient => {
        const patientCard = createPatientCard(patient);
        container.appendChild(patientCard);
    });
}

function displayFilteredAppointments(filteredAppointments) {
    const container = document.getElementById('appointmentsContainer');
    if (!container) return;

    container.innerHTML = '';
    
    if (filteredAppointments.length === 0) {
        container.innerHTML = '<p class="has-text-centered">No appointments for selected date.</p>';
        return;
    }

    filteredAppointments.forEach(appointment => {
        const appointmentCard = createAppointmentCard(appointment);
        container.appendChild(appointmentCard);
    });
}

// Create additional modals
function createEditMedicineModal() {
    const modal = document.createElement('div');
    modal.id = 'editMedicineModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-background" onclick="closeModal('editMedicineModal')"></div>
        <div class="modal-card">
            <header class="modal-card-head">
                <p class="modal-card-title">Edit Medicine</p>
                <button class="delete" onclick="closeModal('editMedicineModal')"></button>
            </header>
            <section class="modal-card-body">
                <form id="editMedicineForm">
                    <input type="hidden" id="editMedicineId">
                    <div class="field">
                        <label class="label">Medicine Name</label>
                        <div class="control">
                            <input class="input" type="text" id="editMedicineName" required>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label">Category</label>
                        <div class="control">
                            <div class="select is-fullwidth">
                                <select id="editMedicineCategory" required>
                                    <option value="antibiotics">Antibiotics</option>
                                    <option value="vaccines">Vaccines</option>
                                    <option value="pain-relief">Pain Relief</option>
                                    <option value="vitamins">Vitamins</option>
                                    <option value="surgery">Surgery Supplies</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label">Stock Quantity</label>
                        <div class="control">
                            <input class="input" type="number" id="editMedicineStock" min="0" required>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label">Unit Price ($)</label>
                        <div class="control">
                            <input class="input" type="number" id="editMedicinePrice" min="0" step="0.01" required>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label">Expiry Date</label>
                        <div class="control">
                            <input class="input" type="date" id="editMedicineExpiry" required>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label">Description</label>
                        <div class="control">
                            <textarea class="textarea" id="editMedicineDescription"></textarea>
                        </div>
                    </div>
                </form>
            </section>
            <footer class="modal-card-foot">
                <button class="button is-success" onclick="saveEditedMedicine()">Save Changes</button>
                <button class="button" onclick="closeModal('editMedicineModal')">Cancel</button>
            </footer>
        </div>
    `;
    return modal;
}

function createUpdateStockModal() {
    const modal = document.createElement('div');
    modal.id = 'updateStockModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-background" onclick="closeModal('updateStockModal')"></div>
        <div class="modal-card">
            <header class="modal-card-head">
                <p class="modal-card-title">Update Stock</p>
                <button class="delete" onclick="closeModal('updateStockModal')"></button>
            </header>
            <section class="modal-card-body">
                <input type="hidden" id="stockMedicineId">
                <div class="field">
                    <label class="label">Medicine</label>
                    <p class="title is-5" id="stockMedicineName"></p>
                </div>
                <div class="field">
                    <label class="label">Current Stock</label>
                    <p class="subtitle is-6" id="currentStock"></p>
                </div>
                <div class="field">
                    <label class="label">Additional Stock</label>
                    <div class="control">
                        <input class="input" type="number" id="additionalStock" min="1" placeholder="Enter amount to add" required>
                    </div>
                </div>
            </section>
            <footer class="modal-card-foot">
                <button class="button is-success" onclick="saveStockUpdate()">Update Stock</button>
                <button class="button" onclick="closeModal('updateStockModal')">Cancel</button>
            </footer>
        </div>
    `;
    return modal;
}

function saveEditedMedicine() {
    const medicineId = parseInt(document.getElementById('editMedicineId').value);
    const medicine = medicines.find(m => m.id === medicineId);
    
    if (medicine) {
        medicine.name = document.getElementById('editMedicineName').value;
        medicine.category = document.getElementById('editMedicineCategory').value;
        medicine.stock = parseInt(document.getElementById('editMedicineStock').value);
        medicine.price = parseFloat(document.getElementById('editMedicinePrice').value);
        medicine.expiry = document.getElementById('editMedicineExpiry').value;
        medicine.description = document.getElementById('editMedicineDescription').value;
        
        displayMedicines();
        displayLowStockAlerts();
        displayExpiringMedicines();
        closeModal('editMedicineModal');
        showNotification('Medicine updated successfully!', 'success');
    }
}

function saveStockUpdate() {
    const medicineId = parseInt(document.getElementById('stockMedicineId').value);
    const additionalStock = parseInt(document.getElementById('additionalStock').value);
    const medicine = medicines.find(m => m.id === medicineId);
    
    if (medicine && additionalStock > 0) {
        medicine.stock += additionalStock;
        
        displayMedicines();
        displayLowStockAlerts();
        closeModal('updateStockModal');
        showNotification(`Stock updated! Added ${additionalStock} units.`, 'success');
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
