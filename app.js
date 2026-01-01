// Firebase Configuration

const firebaseConfig = {
  apiKey: "AIzaSyD8mtdQPovl5_56zraUYA2HjKVODiT1OOA",
  authDomain: "travel-planner-6c15a.firebaseapp.com",
  projectId: "travel-planner-6c15a",
  storageBucket: "travel-planner-6c15a.appspot.com",
  messagingSenderId: "1031800053917",
  appId: "1:1031800053917:web:0c8fb3f02e338c8b20f474",
  measurementId: "G-XJY26WKSGX"
};
// "travel-planner-6c15a.firebasestorage.app",
// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// DOM Elements
const appContainer = document.getElementById('app-container');

// State Management
let currentUser = null;
let trips = [];
let currentTrip = null;

// Initialize the app
function initApp() {
    auth.onAuthStateChanged(user => {
        if (user) {
            currentUser = user;
            renderDashboard();
            loadTrips();
        } else {
            renderLandingPage();
        }
    });
}

// Render Functions
function renderLandingPage() {
    appContainer.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-light bg-light">
            <div class="container">
                <a class="navbar-brand" href="#">
                    <i class="fas fa-plane"></i> Travel Planner
                </a>
                <div class="d-flex">
                    <button class="btn btn-outline-primary me-2" id="login-btn">Login</button>
                    <button class="btn btn-primary" id="signup-btn">Sign Up</button>
                </div>
            </div>
        </nav>

        <section class="hero-section text-center">
            <div class="container">
                <h1 class="display-4 mb-4">Plan Your Perfect Trip</h1>
                <p class="lead mb-5">Organize your travels with ease and collaborate with friends</p>
                <button class="btn btn-primary btn-lg me-2" id="hero-signup-btn">Get Started</button>
                <button class="btn btn-outline-light btn-lg" id="hero-login-btn">Login</button>
            </div>
        </section>

        <div class="container my-5">
            <div class="row">
                <div class="col-md-4">
                    <div class="card h-100">
                        <div class="card-body text-center">
                            <i class="fas fa-route fa-3x mb-3 text-primary"></i>
                            <h3>Plan Itineraries</h3>
                            <p>Create detailed day-by-day plans for your trips</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card h-100">
                        <div class="card-body text-center">
                            <i class="fas fa-list-check fa-3x mb-3 text-secondary"></i>
                            <h3>Manage Checklists</h3>
                            <p>Never forget important items with customizable checklists</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card h-100">
                        <div class="card-body text-center">
                            <i class="fas fa-users fa-3x mb-3 text-success"></i>
                            <h3>Collaborate</h3>
                            <p>Share your trips and plan together with friends</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('login-btn').addEventListener('click', renderLogin);
    document.getElementById('signup-btn').addEventListener('click', renderSignup);
    document.getElementById('hero-login-btn').addEventListener('click', renderLogin);
    document.getElementById('hero-signup-btn').addEventListener('click', renderSignup);
}

function renderLogin() {
    appContainer.innerHTML = `
        <div class="container py-5">
            <div class="row justify-content-center">
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-body p-5">
                            <h2 class="text-center mb-4">Login</h2>
                            <form id="login-form">
                                <div class="mb-3">
                                    <label for="login-email" class="form-label">Email</label>
                                    <input type="email" class="form-control" id="login-email" required>
                                </div>
                                <div class="mb-3">
                                    <label for="login-password" class="form-label">Password</label>
                                    <input type="password" class="form-control" id="login-password" required>
                                </div>
                                <button type="submit" class="btn btn-primary w-100">Login</button>
                                <div class="text-center mt-3">
                                    <button type="button" class="btn btn-outline-secondary" id="google-login-btn">
                                        <i class="fab fa-google me-2"></i>Login with Google
                                    </button>
                                </div>
                                <div class="text-center mt-3">
                                    <a href="#" id="forgot-password-link">Forgot password?</a>
                                </div>
                                <div class="text-center mt-3">
                                    Don't have an account? <a href="#" id="signup-link">Sign up</a>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        auth.signInWithEmailAndPassword(email, password)
            .then(() => {
                renderDashboard();
                loadTrips();
            })
            .catch(error => {
                alert(error.message);
            });
    });

    document.getElementById('google-login-btn').addEventListener('click', () => {
        const provider = new firebase.auth.GoogleAuthProvider();
        auth.signInWithPopup(provider)
            .then(() => {
                renderDashboard();
                loadTrips();
            })
            .catch(error => {
                alert(error.message);
            });
    });

    document.getElementById('forgot-password-link').addEventListener('click', () => {
        const email = prompt("Please enter your email address:");
        if (email) {
            auth.sendPasswordResetEmail(email)
                .then(() => {
                    alert("Password reset email sent. Please check your inbox.");
                })
                .catch(error => {
                    alert(error.message);
                });
        }
    });

    document.getElementById('signup-link').addEventListener('click', renderSignup);
}

function renderSignup() {
    appContainer.innerHTML = `
        <div class="container py-5">
            <div class="row justify-content-center">
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-body p-5">
                            <h2 class="text-center mb-4">Sign Up</h2>
                            <form id="signup-form">
                                <div class="mb-3">
                                    <label for="signup-name" class="form-label">Full Name</label>
                                    <input type="text" class="form-control" id="signup-name" required>
                                </div>
                                <div class="mb-3">
                                    <label for="signup-email" class="form-label">Email</label>
                                    <input type="email" class="form-control" id="signup-email" required>
                                </div>
                                <div class="mb-3">
                                    <label for="signup-password" class="form-label">Password</label>
                                    <input type="password" class="form-control" id="signup-password" required minlength="6">
                                </div>
                                <button type="submit" class="btn btn-primary w-100">Sign Up</button>
                                <div class="text-center mt-3">
                                    <button type="button" class="btn btn-outline-secondary" id="google-signup-btn">
                                        <i class="fab fa-google me-2"></i>Sign up with Google
                                    </button>
                                </div>
                                <div class="text-center mt-3">
                                    Already have an account? <a href="#" id="login-link">Login</a>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('signup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        
        auth.createUserWithEmailAndPassword(email, password)
            .then((userCredential) => {
                // Add user to Firestore
                return db.collection('users').doc(userCredential.user.uid).set({
                    name: name,
                    email: email,
                    createdAt: firebase.firestore.FieldValue.serverTimestamp()
                });
            })
            .then(() => {
                renderDashboard();
                loadTrips();
            })
            .catch(error => {
                alert(error.message);
            });
    });

    document.getElementById('google-signup-btn').addEventListener('click', () => {
        const provider = new firebase.auth.GoogleAuthProvider();
        auth.signInWithPopup(provider)
            .then((result) => {
                // Add user to Firestore
                return db.collection('users').doc(result.user.uid).set({
                    name: result.user.displayName,
                    email: result.user.email,
                    createdAt: firebase.firestore.FieldValue.serverTimestamp()
                });
            })
            .then(() => {
                renderDashboard();
                loadTrips();
            })
            .catch(error => {
                alert(error.message);
            });
    });

    document.getElementById('login-link').addEventListener('click', renderLogin);
}

function renderDashboard() {
    appContainer.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-light bg-light">
            <div class="container">
                <a class="navbar-brand" href="#">
                    <i class="fas fa-plane"></i> Travel Planner
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav me-auto">
                        <li class="nav-item">
                            <a class="nav-link active" href="#" id="dashboard-link">Dashboard</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#" id="new-trip-link">New Trip</a>
                        </li>
                    </ul>
                    <div class="d-flex align-items-center">
                        <span class="me-3">Hello, ${currentUser.displayName || currentUser.email.split('@')[0]}!</span>
                        <button class="btn btn-outline-danger" id="logout-btn">Logout</button>
                    </div>
                </div>
            </div>
        </nav>

        <div class="container my-5">
            <div class="row mb-4">
                <div class="col-md-6">
                    <h2>My Trips</h2>
                </div>
                <div class="col-md-6 text-end">
                    <button class="btn btn-primary" id="create-trip-btn">
                        <i class="fas fa-plus me-2"></i>Create New Trip
                    </button>
                </div>
            </div>

            <div class="row" id="trips-container">
                <!-- Trips will be loaded here -->
                <div class="col-12 text-center my-5">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('logout-btn').addEventListener('click', () => {
        auth.signOut().then(() => {
            renderLandingPage();
        });
    });

    document.getElementById('create-trip-btn').addEventListener('click', renderNewTripForm);
    document.getElementById('new-trip-link').addEventListener('click', renderNewTripForm);
    document.getElementById('dashboard-link').addEventListener('click', () => {
        renderDashboard();
        loadTrips();
    });
}

function loadTrips() {
    const tripsContainer = document.getElementById('trips-container');
    if (!tripsContainer) return;

    tripsContainer.innerHTML = `
        <div class="col-12 text-center my-5">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>
    `;

    db.collection('trips')
        .where('userId', '==', currentUser.uid)
        .orderBy('startDate', 'desc')
        .get()
        .then(querySnapshot => {
            trips = [];
            querySnapshot.forEach(doc => {
                trips.push({ id: doc.id, ...doc.data() });
            });

            renderTripsList();
        })
        .catch(error => {
            console.error("Error loading trips: ", error);
            tripsContainer.innerHTML = `
                <div class="col-12 text-center my-5">
                    <div class="alert alert-danger">Failed to load trips. Please try again.</div>
                </div>
            `;
        });
}

function renderTripsList() {
    const tripsContainer = document.getElementById('trips-container');
    if (!tripsContainer) return;

    if (trips.length === 0) {
        tripsContainer.innerHTML = `
            <div class="col-12">
                <div class="card">
                    <div class="card-body text-center py-5">
                        <i class="fas fa-suitcase-rolling fa-4x mb-4 text-muted"></i>
                        <h3>No Trips Yet</h3>
                        <p class="text-muted">Start by creating your first trip!</p>
                        <button class="btn btn-primary" id="empty-create-trip-btn">
                            <i class="fas fa-plus me-2"></i>Create Trip
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('empty-create-trip-btn').addEventListener('click', renderNewTripForm);
        return;
    }

    let html = '';
    
    trips.forEach(trip => {
       // const startDate = trip.startDate.toDate().toLocaleDateString();
       // const endDate = trip.endDate.toDate().toLocaleDateString();
       const startDate = new Date();
       const endDate = new Date();
       if (trip.startDate && trip.startDate.toDate) {
           startDate.setTime(trip.startDate.toDate().getTime());
       }        
        html += `
            <div class="col-md-4">
                <div class="card trip-card h-100">
                    <div class="dates">${startDate} - ${endDate}</div>
                    <div class="card-body">
                        <h5 class="card-title">${trip.destination}</h5>
                        <p class="card-text text-muted">${trip.description || 'No description'}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                ${trip.collaborators && trip.collaborators.length > 0 ? 
                                    `<small class="text-muted">With ${trip.collaborators.length} collaborator${trip.collaborators.length > 1 ? 's' : ''}</small>` : 
                                    '<small class="text-muted">Solo trip</small>'}
                            </div>
                            <div>
                                <button class="btn btn-sm btn-outline-secondary view-trip-btn" data-id="${trip.id}">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <button class="btn btn-sm btn-outline-primary edit-trip-btn" data-id="${trip.id}">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="btn btn-sm btn-outline-danger delete-trip-btn" data-id="${trip.id}">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    tripsContainer.innerHTML = html;

    // Add event listeners to all buttons
    document.querySelectorAll('.view-trip-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tripId = e.target.closest('button').getAttribute('data-id');
            viewTrip(tripId);
        });
    });

    document.querySelectorAll('.edit-trip-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tripId = e.target.closest('button').getAttribute('data-id');
            editTrip(tripId);
        });
    });

    document.querySelectorAll('.delete-trip-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tripId = e.target.closest('button').getAttribute('data-id');
            deleteTrip(tripId);
        });
    });
}

function renderNewTripForm(trip = null) {
    const isEdit = trip !== null;
    currentTrip = trip;
    
    const startDate = isEdit && trip.startDate && typeof trip.startDate.toDate === 'function'
        ? formatDateForInput(trip.startDate.toDate())
        : '';
    const endDate = isEdit && trip.endDate && typeof trip.endDate.toDate === 'function'
        ? formatDateForInput(trip.endDate.toDate())
        : '';
    
    appContainer.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-light bg-light">
            <div class="container">
                <a class="navbar-brand" href="#">
                    <i class="fas fa-plane"></i> Travel Planner
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav me-auto">
                        <li class="nav-item">
                            <a class="nav-link" href="#" id="dashboard-link">Dashboard</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link active" href="#" id="new-trip-link">${isEdit ? 'Edit Trip' : 'New Trip'}</a>
                        </li>
                    </ul>
                    <div class="d-flex align-items-center">
                        <span class="me-3">Hello, ${currentUser.displayName || currentUser.email.split('@')[0]}!</span>
                        <button class="btn btn-outline-danger" id="logout-btn">Logout</button>
                    </div>
                </div>
            </div>
        </nav>

        <div class="container my-5">
            <div class="row justify-content-center">
                <div class="col-lg-8">
                    <div class="card">
                        <div class="card-body p-4">
                            <h2 class="mb-4">${isEdit ? 'Edit Trip' : 'Create New Trip'}</h2>
                            <form id="trip-form">
                                <div class="mb-3">
                                    <label for="trip-destination" class="form-label">Destination</label>
                                    <input type="text" class="form-control" id="trip-destination" required 
                                        value="${isEdit ? trip.destination : ''}">
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-6">
                                        <label for="trip-start-date" class="form-label">Start Date</label>
                                        <input type="date" class="form-control" id="trip-start-date" required 
                                            value="${startDate}">
                                    </div>
                                    <div class="col-md-6">
                                        <label for="trip-end-date" class="form-label">End Date</label>
                                        <input type="date" class="form-control" id="trip-end-date" required 
                                            value="${endDate}">
                                    </div>
                                </div>
                                <div class="mb-3">
                                    <label for="trip-description" class="form-label">Description</label>
                                    <textarea class="form-control" id="trip-description" rows="3">${isEdit ? trip.description || '' : ''}</textarea>
                                </div>
                                <div class="mb-3">
                                    <label for="trip-accommodation" class="form-label">Accommodation Details</label>
                                    <textarea class="form-control" id="trip-accommodation" rows="2">${isEdit ? trip.accommodation || '' : ''}</textarea>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Collaborators</label>
                                    <div class="input-group mb-2">
                                        <input type="email" class="form-control" id="collaborator-email" placeholder="Enter collaborator's email">
                                        <button class="btn btn-outline-secondary" type="button" id="add-collaborator-btn">
                                            <i class="fas fa-plus"></i> Add
                                        </button>
                                    </div>
                                    <div id="collaborators-list" class="d-flex flex-wrap gap-2">
                                        ${isEdit && trip.collaborators ? trip.collaborators.map(email => `
                                            <span class="badge bg-primary d-flex align-items-center">
                                                ${email}
                                                <button type="button" class="btn-close btn-close-white ms-2" aria-label="Remove" 
                                                    data-email="${email}" style="font-size: 0.5rem;"></button>
                                            </span>
                                        `).join('') : ''}
                                    </div>
                                </div>
                                <div class="d-grid gap-2 d-md-flex justify-content-md-end mt-4">
                                    <button type="button" class="btn btn-outline-secondary me-md-2" id="cancel-trip-btn">
                                        Cancel
                                    </button>
                                    <button type="submit" class="btn btn-primary">
                                        ${isEdit ? 'Update Trip' : 'Create Trip'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Event listeners
    document.getElementById('logout-btn').addEventListener('click', () => {
        auth.signOut().then(() => {
            renderLandingPage();
        });
    });

    document.getElementById('dashboard-link').addEventListener('click', () => {
        renderDashboard();
        loadTrips();
    });

    document.getElementById('cancel-trip-btn').addEventListener('click', () => {
        renderDashboard();
        loadTrips();
    });

    document.getElementById('add-collaborator-btn').addEventListener('click', addCollaborator);
    
    document.getElementById('trip-form').addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('saveTrip started from the event listener');
        saveTrip(isEdit);
    });

    // Add event listeners to remove collaborator buttons
    document.querySelectorAll('#collaborators-list .btn-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const email = e.target.getAttribute('data-email');
            e.target.closest('span').remove();
        });
    });
}

function addCollaborator() {
    const emailInput = document.getElementById('collaborator-email');
    const email = emailInput.value.trim();
    
    if (!email) {
        alert('Please enter an email address');
        return;
    }
    
    if (!validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Check if already added
    const existing = document.querySelector(`#collaborators-list span[data-email="${email}"]`);
    if (existing) {
        alert('This collaborator is already added');
        return;
    }
    
    const collaboratorBadge = document.createElement('span');
    collaboratorBadge.className = 'badge bg-primary d-flex align-items-center';
    collaboratorBadge.innerHTML = `
        ${email}
        <button type="button" class="btn-close btn-close-white ms-2" aria-label="Remove" 
            data-email="${email}" style="font-size: 0.5rem;"></button>
    `;
    
    document.getElementById('collaborators-list').appendChild(collaboratorBadge);
    emailInput.value = '';
    
    // Add event listener to the new remove button
    collaboratorBadge.querySelector('button').addEventListener('click', (e) => {
        e.target.closest('span').remove();
    });
}

function saveTrip(isEdit) {
    console.log('saveTrip started');
    const destination = document.getElementById('trip-destination').value;
    const startDateStr = document.getElementById('trip-start-date').value;
    const endDateStr = document.getElementById('trip-end-date').value;
    const description = document.getElementById('trip-description').value;
    const accommodation = document.getElementById('trip-accommodation').value;

    console.log('Form values:', { destination, startDateStr, endDateStr, description, accommodation });


    // Validate date inputs
    if (!startDateStr || isNaN(Date.parse(startDateStr))) {
        alert('Please enter a valid start date.');
        return;
    }
    if (!endDateStr || isNaN(Date.parse(endDateStr))) {
        alert('Please enter a valid end date.');
        return;
    }
    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);
    if (endDate < startDate) {
        alert('End date cannot be before start date.');
        return;
    }

    // Get collaborators
    const collaboratorElements = document.querySelectorAll('#collaborators-list span');
    const collaborators = Array.from(collaboratorElements).map(el => {
        return el.querySelector('button').getAttribute('data-email');
    });

    // Firestore expects Timestamp, not JS Date
    let tripData = {
        destination,
        startDate: firebase.firestore.Timestamp.fromDate(startDate),
        endDate: firebase.firestore.Timestamp.fromDate(endDate),
        description,
        accommodation,
        collaborators,
        userId: currentUser.uid,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    // Remove undefined or null fields (Firestore 400 error if any field is undefined)
    Object.keys(tripData).forEach(key => {
        if (tripData[key] === undefined || tripData[key] === null) {
            delete tripData[key];
        }
    });

    console.log('tripData:', tripData);

    if (isEdit) {
        // Update existing trip
        db.collection('trips').doc(currentTrip.id).set(tripData, { merge: true })
            .then(() => {
                alert('Trip updated successfully!');
                renderDashboard();
                loadTrips();
            })
            .catch(error => {
                console.error("Error updating trip: ", error);
                alert('Failed to update trip. Please try again.');
            });
    } else {
        // Create new trip
        tripData.createdAt = firebase.firestore.FieldValue.serverTimestamp();

        db.collection('trips').add(tripData)
            .then(() => {
                alert('Trip created successfully!');
                renderDashboard();
                loadTrips();
            })
            .catch(error => {
                console.error("Error creating trip: ", error);
                alert('Failed to create trip. Please try again.');
            });
    }

    console.log('saveTrip ended');
}

function viewTrip(tripId) {
    const trip = trips.find(t => t.id === tripId);
    if (!trip) return;
    
    currentTrip = trip;
    
    const startDate = trip.startDate.toDate().toLocaleDateString();
    const endDate = trip.endDate.toDate().toLocaleDateString();
    
    // Load checklist items
    db.collection('checklists')
        .where('tripId', '==', tripId)
        .orderBy('createdAt')
        .get()
        .then(querySnapshot => {
            const checklistItems = [];
            querySnapshot.forEach(doc => {
                checklistItems.push({ id: doc.id, ...doc.data() });
            });
            
            renderTripView(trip, checklistItems);
        })
        .catch(error => {
            console.error("Error loading checklist: ", error);
            renderTripView(trip, []);
        });
}

function renderTripView(trip, checklistItems) {
    const startDate = trip.startDate.toDate().toLocaleDateString();
    const endDate = trip.endDate.toDate().toLocaleDateString();
    
    appContainer.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-light bg-light">
            <div class="container">
                <a class="navbar-brand" href="#">
                    <i class="fas fa-plane"></i> Travel Planner
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav me-auto">
                        <li class="nav-item">
                            <a class="nav-link" href="#" id="dashboard-link">Dashboard</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link active" href="#">Trip Details</a>
                        </li>
                    </ul>
                    <div class="d-flex align-items-center">
                        <span class="me-3">Hello, ${currentUser.displayName || currentUser.email.split('@')[0]}!</span>
                        <button class="btn btn-outline-danger" id="logout-btn">Logout</button>
                    </div>
                </div>
            </div>
        </nav>

        <div class="container my-5">
            <div class="row mb-4">
                <div class="col-md-6">
                    <h2>${trip.destination}</h2>
                    <p class="text-muted">${startDate} - ${endDate}</p>
                </div>
                <div class="col-md-6 text-end">
                    <button class="btn btn-outline-secondary me-2" id="back-to-dashboard-btn">
                        <i class="fas fa-arrow-left me-2"></i>Back to Dashboard
                    </button>
                    <button class="btn btn-primary" id="edit-trip-btn">
                        <i class="fas fa-edit me-2"></i>Edit Trip
                    </button>
                </div>
            </div>

            <div class="row">
                <div class="col-md-4">
                    <div class="card mb-4">
                        <div class="card-body">
                            <h5 class="card-title">
                                <i class="fas fa-info-circle me-2"></i>Trip Details
                            </h5>
                            <p class="card-text">${trip.description || 'No description provided.'}</p>
                            <hr>
                            <h6><i class="fas fa-hotel me-2"></i>Accommodation</h6>
                            <p>${trip.accommodation || 'Not specified'}</p>
                        </div>
                    </div>

                    <div class="card mb-4">
                        <div class="card-body">
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <h5 class="card-title mb-0">
                                    <i class="fas fa-users me-2"></i>Collaborators
                                </h5>
                                <button class="btn btn-sm btn-outline-primary" id="add-collaborator-view-btn">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                            <div id="collaborators-view-list">
                                ${trip.collaborators && trip.collaborators.length > 0 ? 
                                    trip.collaborators.map(email => `
                                        <div class="d-flex align-items-center mb-2">
                                            <div class="collaborator-avatar bg-primary text-white d-flex align-items-center justify-content-center">
                                                ${email.charAt(0).toUpperCase()}
                                            </div>
                                            <div class="ms-2">
                                                <div class="fw-bold">${email}</div>
                                                <small class="text-muted">Collaborator</small>
                                            </div>
                                        </div>
                                    `).join('') : 
                                    '<p class="text-muted">No collaborators added yet.</p>'}
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-md-8">
                    <div class="card mb-4">
                        <div class="card-body">
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <h5 class="card-title mb-0">
                                    <i class="fas fa-list-check me-2"></i>Checklist
                                </h5>
                                <button class="btn btn-sm btn-primary" id="add-checklist-item-btn">
                                    <i class="fas fa-plus me-1"></i>Add Item
                                </button>
                            </div>
                            <div id="checklist-items">
                                ${checklistItems.length > 0 ? 
                                    checklistItems.map(item => `
                                        <div class="form-check checklist-item ${item.completed ? 'completed' : ''} mb-2">
                                            <input class="form-check-input" type="checkbox" id="item-${item.id}" 
                                                ${item.completed ? 'checked' : ''} data-id="${item.id}">
                                            <label class="form-check-label" for="item-${item.id}">
                                                ${item.text}
                                            </label>
                                            <button class="btn btn-sm btn-outline-danger float-end delete-checklist-item" data-id="${item.id}">
                                                <i class="fas fa-trash"></i>
                                            </button>
                                        </div>
                                    `).join('') : 
                                    '<p class="text-muted">No checklist items yet. Add your first item!</p>'}
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title">
                                <i class="fas fa-route me-2"></i>Itinerary
                            </h5>
                            <div id="itinerary-days">
                                <!-- Itinerary days will be added here -->
                                <div class="alert alert-info">
                                    Itinerary feature coming soon! You'll be able to plan your day-by-day activities here.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Event listeners
    document.getElementById('logout-btn').addEventListener('click', () => {
        auth.signOut().then(() => {
            renderLandingPage();
        });
    });

    document.getElementById('dashboard-link').addEventListener('click', () => {
        renderDashboard();
        loadTrips();
    });

    document.getElementById('back-to-dashboard-btn').addEventListener('click', () => {
        renderDashboard();
        loadTrips();
    });

    document.getElementById('edit-trip-btn').addEventListener('click', () => {
        editTrip(trip.id);
    });

    document.getElementById('add-checklist-item-btn').addEventListener('click', () => {
        const itemText = prompt('Enter checklist item:');
        if (itemText) {
            addChecklistItem(trip.id, itemText);
        }
    });

    document.getElementById('add-collaborator-view-btn').addEventListener('click', () => {
        const email = prompt("Enter collaborator's email:");
        if (email && validateEmail(email)) {
            addCollaboratorToTrip(trip.id, email);
        } else if (email) {
            alert('Please enter a valid email address');
        }
    });

    // Checklist item event listeners
    document.querySelectorAll('.form-check-input').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const itemId = e.target.getAttribute('data-id');
            toggleChecklistItem(itemId, e.target.checked);
        });
    });

    document.querySelectorAll('.delete-checklist-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemId = e.target.closest('button').getAttribute('data-id');
            deleteChecklistItem(itemId);
        });
    });
}

function editTrip(tripId) {
    const trip = trips.find(t => t.id === tripId);
    if (trip) {
        renderNewTripForm(trip);
    }
}

function deleteTrip(tripId) {
    if (confirm('Are you sure you want to delete this trip? This action cannot be undone.')) {
        // Delete trip and its checklist items
        const batch = db.batch();
        
        // Delete trip
        const tripRef = db.collection('trips').doc(tripId);
        batch.delete(tripRef);
        
        // Delete associated checklist items
        db.collection('checklists')
            .where('tripId', '==', tripId)
            .get()
            .then(querySnapshot => {
                querySnapshot.forEach(doc => {
                    batch.delete(doc.ref);
                });
                
                return batch.commit();
            })
            .then(() => {
                alert('Trip deleted successfully!');
                renderDashboard();
                loadTrips();
            })
            .catch(error => {
                console.error("Error deleting trip: ", error);
                alert('Failed to delete trip. Please try again.');
            });
    }
}

function addChecklistItem(tripId, text) {
    db.collection('checklists').add({
        tripId,
        text,
        completed: false,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => {
        viewTrip(tripId); // Refresh the view
    })
    .catch(error => {
        console.error("Error adding checklist item: ", error);
        alert('Failed to add checklist item. Please try again.');
    });
}

function toggleChecklistItem(itemId, completed) {
    db.collection('checklists').doc(itemId).update({
        completed,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    })
    .catch(error => {
        console.error("Error updating checklist item: ", error);
        alert('Failed to update checklist item. Please try again.');
    });
}

function deleteChecklistItem(itemId) {
    if (confirm('Are you sure you want to delete this checklist item?')) {
        db.collection('checklists').doc(itemId).delete()
            .then(() => {
                viewTrip(currentTrip.id); // Refresh the view
            })
            .catch(error => {
                console.error("Error deleting checklist item: ", error);
                alert('Failed to delete checklist item. Please try again.');
            });
    }
}

function addCollaboratorToTrip(tripId, email) {
    const tripRef = db.collection('trips').doc(tripId);
    
    db.runTransaction(transaction => {
        return transaction.get(tripRef).then(doc => {
            if (!doc.exists) {
                throw "Document does not exist!";
            }
            
            const tripData = doc.data();
            const collaborators = tripData.collaborators || [];
            
            if (collaborators.includes(email)) {
                throw "This collaborator is already added";
            }
            
            collaborators.push(email);
            transaction.update(tripRef, { collaborators });
        });
    })
    .then(() => {
        viewTrip(tripId); // Refresh the view
    })
    .catch(error => {
        console.error("Error adding collaborator: ", error);
        alert(typeof error === 'string' ? error : 'Failed to add collaborator. Please try again.');
    });
}

// Helper functions
function formatDateForInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Initialize the app
initApp();