// Global variables for booking data
let bookingData = {
    searchCriteria: {},
    selectedFlights: {},
    passengers: [],
    totalPrice: 0,
    bookingReference: ''
};

// DOM elements
const sections = {
    home: document.getElementById('home'),
    booking: document.getElementById('booking'),
    flights: document.getElementById('flights'),
    passenger: document.getElementById('passenger'),
    summary: document.getElementById('summary'),
    confirmation: document.getElementById('confirmation')
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('departDate').min = today;
    document.getElementById('returnDate').min = today;
    
    // Show home section by default
    showSection('home');
}

function setupEventListeners() {
    // Navigation
    document.getElementById('bookFlightBtn').addEventListener('click', () => {
        showSection('booking');
        updateProgress(1);
    });

    // Flight type change
    const flightTypeRadios = document.querySelectorAll('input[name="flightType"]');
    flightTypeRadios.forEach(radio => {
        radio.addEventListener('change', handleFlightTypeChange);
    });

    // Booking form submission
    document.getElementById('bookingForm').addEventListener('submit', handleBookingSubmission);

    // Flight selection buttons
    document.getElementById('backToBooking').addEventListener('click', () => {
        showSection('booking');
        updateProgress(1);
    });
    
    document.getElementById('continueToPassenger').addEventListener('click', () => {
        showSection('passenger');
        updateProgress(3);
        generatePassengerForms();
    });

    // Passenger form submission
    document.getElementById('passengerForm').addEventListener('submit', handlePassengerSubmission);

    // Passenger navigation
    document.getElementById('backToFlights').addEventListener('click', () => {
        showSection('flights');
        updateProgress(2);
    });

    // Summary navigation
    document.getElementById('backToPassenger').addEventListener('click', () => {
        showSection('passenger');
        updateProgress(3);
    });

    document.getElementById('bookNow').addEventListener('click', handleBookNow);

    // Confirmation
    document.getElementById('newBooking').addEventListener('click', () => {
        resetBooking();
        showSection('home');
        updateProgress(1);
    });

    // Date validation
    document.getElementById('departDate').addEventListener('change', validateDates);
    document.getElementById('returnDate').addEventListener('change', validateDates);
}

function showSection(sectionName) {
    // Hide all sections
    Object.values(sections).forEach(section => {
        section.style.display = 'none';
    });

    // Show target section
    sections[sectionName].style.display = 'block';

    // Show/hide progress bar
    const progressContainer = document.getElementById('progressContainer');
    if (sectionName === 'home') {
        progressContainer.style.display = 'none';
    } else {
        progressContainer.style.display = 'block';
    }
}

function updateProgress(step) {
    const steps = document.querySelectorAll('.progress-step');
    
    steps.forEach((stepElement, index) => {
        const stepNumber = index + 1;
        stepElement.classList.remove('active', 'completed');
        
        if (stepNumber < step) {
            stepElement.classList.add('completed');
        } else if (stepNumber === step) {
            stepElement.classList.add('active');
        }
    });
}

function handleFlightTypeChange(event) {
    const returnDateGroup = document.getElementById('returnDateGroup');
    const returnDateInput = document.getElementById('returnDate');
    
    if (event.target.value === 'oneway') {
        returnDateGroup.style.display = 'none';
        returnDateInput.required = false;
        returnDateInput.value = '';
    } else {
        returnDateGroup.style.display = 'block';
        returnDateInput.required = true;
    }
}

function validateDates() {
    const departDate = document.getElementById('departDate').value;
    const returnDate = document.getElementById('returnDate').value;
    const flightType = document.querySelector('input[name="flightType"]:checked').value;

    if (flightType === 'roundtrip' && departDate && returnDate) {
        if (new Date(returnDate) <= new Date(departDate)) {
            alert('Return date must be after departure date');
            document.getElementById('returnDate').value = '';
        }
    }
}

function handleBookingSubmission(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const searchCriteria = {
        from: formData.get('from'),
        to: formData.get('to'),
        flightType: formData.get('flightType'),
        departDate: formData.get('departDate'),
        returnDate: formData.get('returnDate'),
        passengers: parseInt(formData.get('passengers'))
    };

    // Validate form
    if (!searchCriteria.from || !searchCriteria.to) {
        alert('Please select both departure and destination cities');
        return;
    }

    if (searchCriteria.from === searchCriteria.to) {
        alert('Departure and destination cities cannot be the same');
        return;
    }

    if (!searchCriteria.departDate) {
        alert('Please select a departure date');
        return;
    }

    if (searchCriteria.flightType === 'roundtrip' && !searchCriteria.returnDate) {
        alert('Please select a return date for round trip');
        return;
    }

    // Store search criteria
    bookingData.searchCriteria = searchCriteria;
    
    // Load and display flights
    loadAvailableFlights();
    showSection('flights');
    updateProgress(2);
}

function loadAvailableFlights() {
    const { from, to, flightType, departDate, returnDate } = bookingData.searchCriteria;
    
    // Update flight search summary
    const fromCity = airports[from].city;
    const toCity = airports[to].city;
    document.getElementById('flightSearchSummary').textContent = 
        `${fromCity} to ${toCity} - ${formatDate(departDate)}${flightType === 'roundtrip' ? ` to ${formatDate(returnDate)}` : ''}`;

    // Load outbound flights
    const outboundFlights = getAvailableFlights(from, to, departDate);
    if (outboundFlights.length === 0) {
        document.getElementById('outboundFlightList').innerHTML = '<p>No flights available for this route. Please try a different route or date.</p>';
    } else {
        displayFlights(outboundFlights, 'outboundFlightList', 'outbound');
    }

    // Load return flights for round trip
    if (flightType === 'roundtrip') {
        const returnFlights = getAvailableFlights(to, from, returnDate);
        if (returnFlights.length === 0) {
            document.getElementById('returnFlightList').innerHTML = '<p>No flights available for this return route. Please try a different date.</p>';
        } else {
            displayFlights(returnFlights, 'returnFlightList', 'return');
        }
        document.getElementById('returnFlights').style.display = 'block';
    } else {
        document.getElementById('returnFlights').style.display = 'none';
    }

    // Reset flight selections
    bookingData.selectedFlights = {};
    updateContinueButton();
}

function displayFlights(flights, containerId, direction) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    if (flights.length === 0) {
        container.innerHTML = '<p>No flights available for this route.</p>';
        return;
    }

    flights.forEach(flight => {
        const flightCard = createFlightCard(flight, direction);
        container.appendChild(flightCard);
    });
}

function createFlightCard(flight, direction) {
    const card = document.createElement('div');
    card.className = 'flight-card';
    card.dataset.flightId = flight.id;
    card.dataset.direction = direction;

    card.innerHTML = `
        <div class="flight-header">
            <span class="flight-number">${flight.flightNumber}</span>
            <span class="flight-price">${formatCurrency(flight.price)}</span>
        </div>
        <div class="flight-route">
            <div class="flight-time">
                <div class="time">${flight.departure.time}</div>
                <div class="city">${flight.departure.city}</div>
            </div>
            <div class="flight-duration">
                <i class="fas fa-plane"></i>
                <br>${flight.duration}
            </div>
            <div class="flight-time">
                <div class="time">${flight.arrival.time}</div>
                <div class="city">${flight.arrival.city}</div>
            </div>
        </div>
        <div class="flight-details">
            <span><i class="fas fa-users"></i> ${flight.availableSeats} seats</span>
            <span><i class="fas fa-tag"></i> ${flight.fareType}</span>
            <span><i class="fas fa-plane"></i> ${flight.aircraft}</span>
        </div>
    `;

    // Add click handler for flight selection
    card.addEventListener('click', () => selectFlight(flight, direction, card));

    return card;
}

function selectFlight(flight, direction, cardElement) {
    const directionCards = document.querySelectorAll(`[data-direction="${direction}"]`);
    directionCards.forEach(card => card.classList.remove('selected'));

    // Select this card
    cardElement.classList.add('selected');

    // Store selected flight
    bookingData.selectedFlights[direction] = flight;

    // Update continue button
    updateContinueButton();
}

function updateContinueButton() {
    const continueBtn = document.getElementById('continueToPassenger');
    const { flightType } = bookingData.searchCriteria;
    
    let canContinue = bookingData.selectedFlights.outbound;
    if (flightType === 'roundtrip') {
        canContinue = canContinue && bookingData.selectedFlights.return;
    }

    continueBtn.disabled = !canContinue;
}

function generatePassengerForms() {
    const container = document.getElementById('passengerForms');
    const passengerCount = bookingData.searchCriteria.passengers;
    
    container.innerHTML = '';

    for (let i = 0; i < passengerCount; i++) {
        const passengerCard = document.createElement('div');
        passengerCard.className = 'passenger-card';
        
        passengerCard.innerHTML = `
            <div class="passenger-header">
                <h3><i class="fas fa-user"></i> Passenger ${i + 1}</h3>
            </div>
            <div class="passenger-grid">
                <div class="form-group">
                    <label for="firstName${i}">First Name *</label>
                    <input type="text" id="firstName${i}" name="firstName${i}" required>
                </div>
                <div class="form-group">
                    <label for="lastName${i}">Last Name *</label>
                    <input type="text" id="lastName${i}" name="lastName${i}" required>
                </div>
                <div class="form-group">
                    <label for="birthDate${i}">Date of Birth *</label>
                    <input type="date" id="birthDate${i}" name="birthDate${i}" required>
                </div>
                <div class="form-group">
                    <label for="gender${i}">Gender *</label>
                    <select id="gender${i}" name="gender${i}" required>
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="email${i}">Email *</label>
                    <input type="email" id="email${i}" name="email${i}" required>
                </div>
                <div class="form-group">
                    <label for="phone${i}">Phone Number *</label>
                    <input type="tel" id="phone${i}" name="phone${i}" required>
                </div>
            </div>
        `;

        container.appendChild(passengerCard);
    }
}

function handlePassengerSubmission(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const passengerCount = bookingData.searchCriteria.passengers;
    const passengers = [];

    // Validate and collect passenger data
    for (let i = 0; i < passengerCount; i++) {
        const passenger = {
            firstName: formData.get(`firstName${i}`),
            lastName: formData.get(`lastName${i}`),
            birthDate: formData.get(`birthDate${i}`),
            gender: formData.get(`gender${i}`),
            email: formData.get(`email${i}`),
            phone: formData.get(`phone${i}`)
        };

        // Validate required fields
        if (!passenger.firstName || !passenger.lastName || !passenger.birthDate || 
            !passenger.gender || !passenger.email || !passenger.phone) {
            alert(`Please fill in all required fields for Passenger ${i + 1}`);
            return;
        }

        // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(passenger.email)) {
            alert(`Please enter a valid email address for Passenger ${i + 1}`);
            return;
        }

        passengers.push(passenger);
    }

    bookingData.passengers = passengers;
    generateSummary();
    showSection('summary');
    updateProgress(4);
}

function generateSummary() {
    // Flight details
    displaySummaryFlights();
    
    // Passenger details
    displaySummaryPassengers();
    
    // Price breakdown
    displaySummaryPricing();
}

function displaySummaryFlights() {
    const container = document.getElementById('summaryFlights');
    const { selectedFlights, searchCriteria } = bookingData;
    
    let flightHtml = '';

    // Outbound flight
    if (selectedFlights.outbound) {
        const flight = selectedFlights.outbound;
        flightHtml += `
            <div class="summary-item">
                <div>
                    <strong>${flight.flightNumber}</strong><br>
                    ${flight.departure.city} (${flight.departure.time}) → ${flight.arrival.city} (${flight.arrival.time})<br>
                    <small>${formatDate(flight.date)} • ${flight.departure.terminal} → ${flight.arrival.terminal}</small>
                </div>
                <div>${formatCurrency(flight.price)}</div>
            </div>
        `;
    }

    // Return flight
    if (selectedFlights.return) {
        const flight = selectedFlights.return;
        flightHtml += `
            <div class="summary-item">
                <div>
                    <strong>${flight.flightNumber}</strong><br>
                    ${flight.departure.city} (${flight.departure.time}) → ${flight.arrival.city} (${flight.arrival.time})<br>
                    <small>${formatDate(flight.date)} • ${flight.departure.terminal} → ${flight.arrival.terminal}</small>
                </div>
                <div>${formatCurrency(flight.price)}</div>
            </div>
        `;
    }

    container.innerHTML = flightHtml;
}

function displaySummaryPassengers() {
    const container = document.getElementById('summaryPassengers');
    const passengers = bookingData.passengers;
    
    let passengerHtml = '';
    passengers.forEach((passenger, index) => {
        passengerHtml += `
            <div class="summary-item">
                <div>
                    <strong>${passenger.firstName} ${passenger.lastName}</strong><br>
                    <small>${passenger.email} • ${passenger.phone}</small>
                </div>
                <div>Passenger ${index + 1}</div>
            </div>
        `;
    });

    container.innerHTML = passengerHtml;
}

function displaySummaryPricing() {
    const container = document.getElementById('summaryPricing');
    const { selectedFlights, searchCriteria } = bookingData;
    
    let totalPrice = 0;
    let pricingHtml = '';

    // Calculate flight costs
    if (selectedFlights.outbound) {
        const outboundTotal = selectedFlights.outbound.price * searchCriteria.passengers;
        totalPrice += outboundTotal;
        pricingHtml += `
            <div class="summary-item">
                <span>Outbound Flight (${searchCriteria.passengers}x)</span>
                <span>${formatCurrency(outboundTotal)}</span>
            </div>
        `;
    }

    if (selectedFlights.return) {
        const returnTotal = selectedFlights.return.price * searchCriteria.passengers;
        totalPrice += returnTotal;
        pricingHtml += `
            <div class="summary-item">
                <span>Return Flight (${searchCriteria.passengers}x)</span>
                <span>${formatCurrency(returnTotal)}</span>
            </div>
        `;
    }

    // Add taxes and fees
    const taxes = totalPrice * 0.12; // 12% VAT
    const fees = 200 * searchCriteria.passengers; // Terminal fee per passenger
    totalPrice += taxes + fees;

    pricingHtml += `
        <div class="summary-item">
            <span>Taxes & VAT</span>
            <span>${formatCurrency(taxes)}</span>
        </div>
        <div class="summary-item">
            <span>Terminal Fees</span>
            <span>${formatCurrency(fees)}</span>
        </div>
        <div class="summary-item summary-total">
            <span><strong>Total Amount</strong></span>
            <span><strong>${formatCurrency(totalPrice)}</strong></span>
        </div>
    `;

    bookingData.totalPrice = totalPrice;
    container.innerHTML = pricingHtml;
}

function handleBookNow() {
    // Generate booking reference
    bookingData.bookingReference = generateBookingReference();
    
    // Display confirmation
    displayConfirmation();
    showSection('confirmation');
    updateProgress(5);
}

function displayConfirmation() {
    // Set booking reference
    document.getElementById('bookingReferenceNumber').textContent = bookingData.bookingReference;
    
    // Display booking details
    const container = document.getElementById('confirmationDetails');
    const { selectedFlights, passengers, searchCriteria, totalPrice } = bookingData;
    
    let detailsHtml = `
        <div class="summary-card">
            <h3><i class="fas fa-plane"></i> Flight Details</h3>
    `;

    // Flight information
    if (selectedFlights.outbound) {
        const flight = selectedFlights.outbound;
        detailsHtml += `
            <div class="summary-item">
                <span><strong>Outbound:</strong> ${flight.flightNumber}</span>
                <span>${formatDate(flight.date)}</span>
            </div>
            <div class="summary-item">
                <span>${flight.departure.city} → ${flight.arrival.city}</span>
                <span>${flight.departure.time} - ${flight.arrival.time}</span>
            </div>
        `;
    }

    if (selectedFlights.return) {
        const flight = selectedFlights.return;
        detailsHtml += `
            <div class="summary-item">
                <span><strong>Return:</strong> ${flight.flightNumber}</span>
                <span>${formatDate(flight.date)}</span>
            </div>
            <div class="summary-item">
                <span>${flight.departure.city} → ${flight.arrival.city}</span>
                <span>${flight.departure.time} - ${flight.arrival.time}</span>
            </div>
        `;
    }

    detailsHtml += `
        </div>
        <div class="summary-card">
            <h3><i class="fas fa-users"></i> Passengers</h3>
    `;

    // Passenger information
    passengers.forEach((passenger, index) => {
        detailsHtml += `
            <div class="summary-item">
                <span>${passenger.firstName} ${passenger.lastName}</span>
                <span>${passenger.email}</span>
            </div>
        `;
    });

    detailsHtml += `
        </div>
        <div class="summary-card">
            <h3><i class="fas fa-money-bill"></i> Total Paid</h3>
            <div class="summary-item summary-total">
                <span><strong>Total Amount</strong></span>
                <span><strong>${formatCurrency(totalPrice)}</strong></span>
            </div>
        </div>
    `;

    container.innerHTML = detailsHtml;
}

function resetBooking() {
    bookingData = {
        searchCriteria: {},
        selectedFlights: {},
        passengers: [],
        totalPrice: 0,
        bookingReference: ''
    };

    // Reset forms
    document.getElementById('bookingForm').reset();
    document.getElementById('passengerForm').reset();

    // Reset flight type to round trip
    document.querySelector('input[name="flightType"][value="roundtrip"]').checked = true;
    document.getElementById('returnDateGroup').style.display = 'block';
    document.getElementById('returnDate').required = true;
}

// Utility functions
function showLoading(button) {
    button.disabled = true;
    button.innerHTML = '<span class="loading"></span> Processing...';
}

function hideLoading(button, originalText) {
    button.disabled = false;
    button.innerHTML = originalText;
}