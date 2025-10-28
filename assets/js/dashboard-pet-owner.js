// Pet Owner Dashboard JavaScript

// Sample data
let pets = [
  {
    id: 1,
    name: "Buddy",
    species: "dog",
    breed: "Golden Retriever",
    age: 3,
    gender: "male",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 2,
    name: "Luna",
    species: "cat",
    breed: "Persian",
    age: 2,
    gender: "female",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 3,
    name: "Charlie",
    species: "bird",
    breed: "Parrot",
    age: 1,
    gender: "male",
    image:
      "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
  },
];

let appointments = [
  {
    id: 1,
    petId: 1,
    petName: "Buddy",
    service: "Veterinary Checkup",
    provider: "Dr. Smith Animal Clinic",
    date: "2024-10-20",
    time: "10:00",
    status: "confirmed",
  },
  {
    id: 2,
    petId: 2,
    petName: "Luna",
    service: "Grooming",
    provider: "Paws & Claws Grooming",
    date: "2024-10-22",
    time: "14:30",
    status: "pending",
  },
];

let communityPosts = [
  {
    id: 1,
    author: "Sarah Johnson",
    content: "Just took Buddy for his first swimming lesson! He's a natural 🐕‍🦺",
    timestamp: "2 hours ago",
    likes: 15,
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
  },
  {
    id: 2,
    author: "Mike Chen",
    content:
      "Looking for recommendations for a good pet trainer in the downtown area. Any suggestions?",
    timestamp: "5 hours ago",
    likes: 8,
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
  },
];

// Initialize dashboard
document.addEventListener("DOMContentLoaded", function () {
  initializeDashboard();
  setupTabNavigation();
  populatePetSelect();
  setTodayAsMinDate();
});

function initializeDashboard() {
  displayPets();
  displayAppointments();
  displayCommunityFeed();
  updatePetCount();
}

function setupTabNavigation() {
  const tabs = document.querySelectorAll(".tabs li");
  const tabPanes = document.querySelectorAll(".tab-pane");

  tabs.forEach((tab) => {
    tab.addEventListener("click", function (e) {
      e.preventDefault();
      const targetTab = this.getAttribute("data-tab");

      // Remove active class from all tabs and panes
      tabs.forEach((t) => t.classList.remove("is-active"));
      tabPanes.forEach((pane) => {
        pane.classList.remove("is-active");
        pane.style.display = "none";
      });

      // Add active class to clicked tab and corresponding pane
      this.classList.add("is-active");
      const targetPane = document.getElementById(targetTab + "-tab");
      if (targetPane) {
        targetPane.classList.add("is-active");
        targetPane.style.display = "block";
      }
    });
  });
}

function displayPets() {
  const container = document.getElementById("petsContainer");
  if (!container) return;

  container.innerHTML = "";

  pets.forEach((pet) => {
    const petCard = createPetCard(pet);
    container.appendChild(petCard);
  });
}

function createPetCard(pet) {
  const card = document.createElement("div");
  card.className = "column is-4";
  card.innerHTML = `
        <div class="card">
            <div class="card-image">
                <figure class="image is-4by3">
                    <img src="${pet.image}" alt="${pet.name}">
                </figure>
            </div>
            <div class="card-content">
                <div class="media">
                    <div class="media-content">
                        <p class="title is-4">${pet.name}</p>
                        <p class="subtitle is-6">${capitalizeFirst(
                          pet.breed
                        )}</p>
                    </div>
                </div>
                <div class="content">
                    <p><strong>Species:</strong> ${capitalizeFirst(
                      pet.species
                    )}</p>
                    <p><strong>Age:</strong> ${pet.age} years</p>
                    <p><strong>Gender:</strong> ${capitalizeFirst(
                      pet.gender
                    )}</p>
                    <div class="buttons is-centered mt-4">
                        <button class="button is-primary is-small" onclick="editPet(${
                          pet.id
                        })">
                            <span class="icon">
                                <i class="fas fa-edit"></i>
                            </span>
                            <span>Edit</span>
                        </button>
                        <button class="button is-info is-small" onclick="viewPetHistory(${
                          pet.id
                        })">
                            <span class="icon">
                                <i class="fas fa-history"></i>
                            </span>
                            <span>History</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
  return card;
}

function displayAppointments() {
  const container = document.getElementById("appointmentsContainer");
  if (!container) return;

  container.innerHTML = "";

  if (appointments.length === 0) {
    container.innerHTML =
      '<p class="has-text-centered">No upcoming appointments.</p>';
    return;
  }

  appointments.forEach((appointment) => {
    const appointmentCard = createAppointmentCard(appointment);
    container.appendChild(appointmentCard);
  });
}

function createAppointmentCard(appointment) {
  const card = document.createElement("div");
  card.className = "box";

  const statusClass =
    appointment.status === "confirmed"
      ? "is-success"
      : appointment.status === "pending"
      ? "is-warning"
      : "is-danger";

  card.innerHTML = `
        <div class="level">
            <div class="level-left">
                <div>
                    <p class="title is-5">${appointment.service}</p>
                    <p class="subtitle is-6">${appointment.provider}</p>
                    <p><strong>Pet:</strong> ${appointment.petName}</p>
                    <p><strong>Date:</strong> ${formatDate(
                      appointment.date
                    )} at ${appointment.time}</p>
                </div>
            </div>
            <div class="level-right">
                <span class="tag ${statusClass}">${capitalizeFirst(
    appointment.status
  )}</span>
            </div>
        </div>
        <div class="buttons">
            <button class="button is-info is-small" onclick="rescheduleAppointment(${
              appointment.id
            })">
                <span class="icon">
                    <i class="fas fa-calendar-alt"></i>
                </span>
                <span>Reschedule</span>
            </button>
            <button class="button is-danger is-small" onclick="cancelAppointment(${
              appointment.id
            })">
                <span class="icon">
                    <i class="fas fa-times"></i>
                </span>
                <span>Cancel</span>
            </button>
        </div>
    `;
  return card;
}

function displayCommunityFeed() {
  const container = document.getElementById("communityFeed");
  if (!container) return;

  container.innerHTML = "";

  communityPosts.forEach((post) => {
    const postElement = createCommunityPost(post);
    container.appendChild(postElement);
  });
}

function createCommunityPost(post) {
  const postDiv = document.createElement("div");
  postDiv.className = "box";
  postDiv.innerHTML = `
        <div class="media">
            <div class="media-left">
                <figure class="image is-48x48">
                    <img class="is-rounded" src="${post.avatar}" alt="${post.author}">
                </figure>
            </div>
            <div class="media-content">
                <div class="content">
                    <p>
                        <strong>${post.author}</strong>
                        <br>
                        ${post.content}
                        <br>
                        <small class="has-text-grey">${post.timestamp}</small>
                    </p>
                </div>
                <nav class="level is-mobile">
                    <div class="level-left">
                        <a class="level-item" onclick="likePost(${post.id})">
                            <span class="icon is-small">
                                <i class="fas fa-heart"></i>
                            </span>
                            <span>${post.likes}</span>
                        </a>
                        <a class="level-item">
                            <span class="icon is-small">
                                <i class="fas fa-reply"></i>
                            </span>
                            <span>Reply</span>
                        </a>
                    </div>
                </nav>
            </div>
        </div>
    `;
  return postDiv;
}

// Modal functions
function showAddPetModal() {
  const modal = document.getElementById("addPetModal");
  modal.classList.add("is-active");
}

function showBookAppointmentModal() {
  const modal = document.getElementById("bookAppointmentModal");
  modal.classList.add("is-active");
  populatePetSelect();
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove("is-active");

  // Reset form if exists
  const form = modal.querySelector("form");
  if (form) {
    form.reset();
  }
}

function populatePetSelect() {
  const select = document.getElementById("appointmentPet");
  if (!select) return;

  select.innerHTML = '<option value="">Select a pet</option>';
  pets.forEach((pet) => {
    const option = document.createElement("option");
    option.value = pet.id;
    option.textContent = `${pet.name} (${capitalizeFirst(pet.species)})`;
    select.appendChild(option);
  });
}

function addPet() {
  const form = document.getElementById("addPetForm");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const newPet = {
    id: pets.length + 1,
    name: formData.get("petName") || document.getElementById("petName").value,
    species:
      formData.get("petSpecies") || document.getElementById("petSpecies").value,
    breed:
      formData.get("petBreed") || document.getElementById("petBreed").value,
    age:
      parseInt(
        formData.get("petAge") || document.getElementById("petAge").value
      ) || 0,
    gender:
      formData.get("petGender") || document.getElementById("petGender").value,
    image: getDefaultPetImage(document.getElementById("petSpecies").value),
  };

  pets.push(newPet);
  displayPets();
  updatePetCount();
  populatePetSelect();
  closeModal("addPetModal");
  showNotification("Pet added successfully!", "success");
}

function bookAppointment() {
  const form = document.getElementById("bookAppointmentForm");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const petId = parseInt(document.getElementById("appointmentPet").value);
  const pet = pets.find((p) => p.id === petId);

  const newAppointment = {
    id: appointments.length + 1,
    petId: petId,
    petName: pet ? pet.name : "Unknown Pet",
    service: getServiceDisplayName(
      document.getElementById("serviceType").value
    ),
    provider: "PetConnect Provider",
    date: document.getElementById("appointmentDate").value,
    time: document.getElementById("appointmentTime").value,
    status: "pending",
    notes: document.getElementById("appointmentNotes").value,
  };

  appointments.push(newAppointment);
  displayAppointments();
  closeModal("bookAppointmentModal");
  showNotification("Appointment booked successfully!", "success");
}

function createPost() {
  const textArea = document.getElementById("newPostText");
  const content = textArea.value.trim();

  if (!content) {
    showNotification("Please enter some content for your post", "warning");
    return;
  }

  const newPost = {
    id: communityPosts.length + 1,
    author: AppState.currentUser || "You",
    content: content,
    timestamp: "Just now",
    likes: 0,
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
  };

  communityPosts.unshift(newPost);
  displayCommunityFeed();
  textArea.value = "";
  showNotification("Post shared successfully!", "success");
}

// Service functions
function findVets() {
  showNotification("Finding veterinarians in your area...", "info");
  // In a real app, this would redirect to a vet search page
}

function findGroomers() {
  showNotification("Finding grooming services in your area...", "info");
  // In a real app, this would redirect to a groomer search page
}

function findTrainers() {
  showNotification("Finding pet trainers in your area...", "info");
  // In a real app, this would redirect to a trainer search page
}

function showSocialPlatform() {
  // Switch to community tab
  const communityTab = document.querySelector('[data-tab="community"]');
  if (communityTab) {
    communityTab.click();
  }
}

// Utility functions
function updatePetCount() {
  const countElement = document.getElementById("totalPets");
  if (countElement) {
    countElement.textContent = pets.length;
  }
}

function capitalizeFirst(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getDefaultPetImage(species) {
  const images = {
    dog: "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    cat: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    bird: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    rabbit:
      "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    hamster:
      "https://images.unsplash.com/photo-1548767797-d8c844163c4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    other:
      "https://images.unsplash.com/photo-1516467508483-a7212febe31a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
  };
  return images[species] || images.other;
}

function getServiceDisplayName(serviceType) {
  const services = {
    vet: "Veterinary Care",
    grooming: "Pet Grooming",
    training: "Pet Training",
  };
  return services[serviceType] || "Pet Service";
}

function setTodayAsMinDate() {
  const today = new Date().toISOString().split("T")[0];
  const dateInput = document.getElementById("appointmentDate");
  if (dateInput) {
    dateInput.min = today;
    dateInput.value = today;
  }
}

function editPet(petId) {
  showNotification(
    `Edit functionality for pet ID ${petId} coming soon!`,
    "info"
  );
}

function viewPetHistory(petId) {
  showNotification(`Pet history for ID ${petId} coming soon!`, "info");
}

function rescheduleAppointment(appointmentId) {
  showNotification(
    `Reschedule functionality for appointment ID ${appointmentId} coming soon!`,
    "info"
  );
}

function cancelAppointment(appointmentId) {
  if (confirm("Are you sure you want to cancel this appointment?")) {
    appointments = appointments.filter((apt) => apt.id !== appointmentId);
    displayAppointments();
    showNotification("Appointment cancelled successfully!", "success");
  }
}

function likePost(postId) {
  const post = communityPosts.find((p) => p.id === postId);
  if (post) {
    post.likes++;
    displayCommunityFeed();
  }
}

// Notification function (if not already defined in main app.js)
if (typeof showNotification !== "function") {
  function showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.className = `notification is-${type}`;
    notification.innerHTML = `
            <button class="delete" onclick="this.parentElement.remove()"></button>
            ${message}
        `;

    const firstSection = document.querySelector("section");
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
