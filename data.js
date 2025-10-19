// Flight schedules database
const flightSchedules = {
    // Manila to Cebu flights
    'MNL-CEB': [
        {
            id: 'CEB001',
            flightNumber: '5J 560',
            departure: { airport: 'MNL', city: 'Manila', time: '08:00', terminal: 'Terminal 3' },
            arrival: { airport: 'CEB', city: 'Cebu', time: '10:15', terminal: 'Terminal 1' },
            duration: '2h 15m',
            price: 4500,
            availableSeats: 45,
            fareType: 'Promo Fare',
            aircraft: 'Airbus A320'
        },
        {
            id: 'CEB002',
            flightNumber: '5J 562',
            departure: { airport: 'MNL', city: 'Manila', time: '14:30', terminal: 'Terminal 3' },
            arrival: { airport: 'CEB', city: 'Cebu', time: '16:45', terminal: 'Terminal 1' },
            duration: '2h 15m',
            price: 5200,
            availableSeats: 32,
            fareType: 'Regular Fare',
            aircraft: 'Airbus A320'
        },
        {
            id: 'CEB003',
            flightNumber: '5J 564',
            departure: { airport: 'MNL', city: 'Manila', time: '19:15', terminal: 'Terminal 3' },
            arrival: { airport: 'CEB', city: 'Cebu', time: '21:30', terminal: 'Terminal 1' },
            duration: '2h 15m',
            price: 4800,
            availableSeats: 28,
            fareType: 'Promo Fare',
            aircraft: 'Airbus A321'
        }
    ],
    
    // Cebu to Manila flights
    'CEB-MNL': [
        {
            id: 'CEB004',
            flightNumber: '5J 561',
            departure: { airport: 'CEB', city: 'Cebu', time: '06:45', terminal: 'Terminal 1' },
            arrival: { airport: 'MNL', city: 'Manila', time: '09:00', terminal: 'Terminal 3' },
            duration: '2h 15m',
            price: 4700,
            availableSeats: 38,
            fareType: 'Promo Fare',
            aircraft: 'Airbus A320'
        },
        {
            id: 'CEB005',
            flightNumber: '5J 563',
            departure: { airport: 'CEB', city: 'Cebu', time: '12:20', terminal: 'Terminal 1' },
            arrival: { airport: 'MNL', city: 'Manila', time: '14:35', terminal: 'Terminal 3' },
            duration: '2h 15m',
            price: 5400,
            availableSeats: 25,
            fareType: 'Regular Fare',
            aircraft: 'Airbus A321'
        },
        {
            id: 'CEB006',
            flightNumber: '5J 565',
            departure: { airport: 'CEB', city: 'Cebu', time: '17:30', terminal: 'Terminal 1' },
            arrival: { airport: 'MNL', city: 'Manila', time: '19:45', terminal: 'Terminal 3' },
            duration: '2h 15m',
            price: 4900,
            availableSeats: 42,
            fareType: 'Promo Fare',
            aircraft: 'Airbus A320'
        }
    ],

    // Manila to Davao flights
    'MNL-DVO': [
        {
            id: 'DVO001',
            flightNumber: '5J 970',
            departure: { airport: 'MNL', city: 'Manila', time: '09:30', terminal: 'Terminal 3' },
            arrival: { airport: 'DVO', city: 'Davao', time: '12:00', terminal: 'Terminal 1' },
            duration: '2h 30m',
            price: 6500,
            availableSeats: 35,
            fareType: 'Promo Fare',
            aircraft: 'Airbus A320'
        },
        {
            id: 'DVO002',
            flightNumber: '5J 972',
            departure: { airport: 'MNL', city: 'Manila', time: '16:45', terminal: 'Terminal 3' },
            arrival: { airport: 'DVO', city: 'Davao', time: '19:15', terminal: 'Terminal 1' },
            duration: '2h 30m',
            price: 7200,
            availableSeats: 28,
            fareType: 'Regular Fare',
            aircraft: 'Airbus A321'
        },
        {
            id: 'DVO003',
            flightNumber: '5J 974',
            departure: { airport: 'MNL', city: 'Manila', time: '20:30', terminal: 'Terminal 3' },
            arrival: { airport: 'DVO', city: 'Davao', time: '23:00', terminal: 'Terminal 1' },
            duration: '2h 30m',
            price: 6800,
            availableSeats: 40,
            fareType: 'Promo Fare',
            aircraft: 'Airbus A320'
        }
    ],

    // Davao to Manila flights
    'DVO-MNL': [
        {
            id: 'DVO004',
            flightNumber: '5J 971',
            departure: { airport: 'DVO', city: 'Davao', time: '07:15', terminal: 'Terminal 1' },
            arrival: { airport: 'MNL', city: 'Manila', time: '09:45', terminal: 'Terminal 3' },
            duration: '2h 30m',
            price: 6600,
            availableSeats: 33,
            fareType: 'Promo Fare',
            aircraft: 'Airbus A320'
        },
        {
            id: 'DVO005',
            flightNumber: '5J 973',
            departure: { airport: 'DVO', city: 'Davao', time: '13:00', terminal: 'Terminal 1' },
            arrival: { airport: 'MNL', city: 'Manila', time: '15:30', terminal: 'Terminal 3' },
            duration: '2h 30m',
            price: 7300,
            availableSeats: 22,
            fareType: 'Regular Fare',
            aircraft: 'Airbus A321'
        },
        {
            id: 'DVO006',
            flightNumber: '5J 975',
            departure: { airport: 'DVO', city: 'Davao', time: '18:45', terminal: 'Terminal 1' },
            arrival: { airport: 'MNL', city: 'Manila', time: '21:15', terminal: 'Terminal 3' },
            duration: '2h 30m',
            price: 6900,
            availableSeats: 37,
            fareType: 'Promo Fare',
            aircraft: 'Airbus A320'
        }
    ]
};

// Airport information
const airports = {
    'MNL': { name: 'Ninoy Aquino International Airport', city: 'Manila' },
    'CEB': { name: 'Mactan-Cebu International Airport', city: 'Cebu' },
    'DVO': { name: 'Francisco Bangoy International Airport', city: 'Davao' },
    'ILO': { name: 'Iloilo International Airport', city: 'Iloilo' },
    'BCD': { name: 'Bacolod-Silay Airport', city: 'Bacolod' }
};

// Function to get available flights based on route and date
function getAvailableFlights(from, to, date) {
    const routeKey = `${from}-${to}`;
    const flights = flightSchedules[routeKey] || [];
    
    // Add date to each flight
    return flights.map(flight => ({
        ...flight,
        date: date
    }));
}

// Function to generate booking reference
function generateBookingReference() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// Function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP'
    }).format(amount);
}

// Function to format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}