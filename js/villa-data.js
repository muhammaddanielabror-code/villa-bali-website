/**
 * Villa Data
 * Contains all villa information
 */

const villasData = {
    serenity: {
        id: 'serenity',
        name: 'Villa Serenity',
        location: 'Ubud, Bali',
        area: 'ubud',
        price: 2500000,
        priceDisplay: 'Rp 2.500.000',
        bedrooms: 3,
        bathrooms: 3,
        description: 'Villa eksklusif dengan pemandangan sawah terasering dan hutan hujan tropis. Pool private infinity dengan pemandangan spektakuler yang akan membuat Anda terpesona. Interior modern dengan sentuhan Bali tradisional memberikan kenyamanan maksimal.',
        features: [
            'Private Infinity Pool',
            'Pemandangan Sawah',
            'Chef Available',
            'AC Semua Kamar',
            'WiFi High Speed',
            'Daily Breakfast',
            'Airport Transfer',
            '24/7 Concierge'
        ],
        amenities: ['pool', 'wifi', 'ac', 'parking', 'chef', 'spa', 'gym'],
        badge: 'Popular',
        rating: 4.9,
        reviews: 127
    },
    harmony: {
        id: 'harmony',
        name: 'Villa Harmony',
        location: 'Canggu, Bali',
        area: 'canggu',
        price: 4500000,
        priceDisplay: 'Rp 4.500.000',
        bedrooms: 4,
        bathrooms: 4,
        description: 'Villa modern dengan desain kontemporer dan pemandangan laut Samudra Hindia. Dekat dengan pantai dan café hits Canggu. Perfect untuk keluarga besar atau group yang ingin merasakan vibe Canggu.',
        features: [
            'Ocean View',
            'Rooftop Terrace',
            'Private Gym',
            'Smart Home System',
            'Cinema Room',
            'BBQ Area',
            'Personal Butler',
            'Car Included'
        ],
        amenities: ['pool', 'wifi', 'ac', 'parking', 'gym', 'cinema', 'butler'],
        badge: 'Ocean View',
        rating: 4.8,
        reviews: 89
    },
    tranquility: {
        id: 'tranquility',
        name: 'Villa Tranquility',
        location: 'Uluwatu, Bali',
        area: 'uluwatu',
        price: 1800000,
        priceDisplay: 'Rp 1.800.000',
        bedrooms: 2,
        bathrooms: 2,
        description: 'Villa cozy dengan pemandangan sawah dan sunset spektakuler dari Uluwatu. Perfect untuk pasangan atau keluarga kecil yang mencari ketenangan jauh dari keramaian.',
        features: [
            'Sunset View',
            'Rice Field View',
            'Outdoor Bathtub',
            'Yoga Deck',
            'Garden Terrace',
            'Bicycle Rental',
            'Cooking Class',
            'Tour Arrangement'
        ],
        amenities: ['pool', 'wifi', 'ac', 'parking', 'yoga'],
        badge: 'Best Value',
        rating: 4.7,
        reviews: 64
    },
    elegance: {
        id: 'elegance',
        name: 'Villa Elegance',
        location: 'Seminyak, Bali',
        area: 'seminyak',
        price: 6500000,
        priceDisplay: 'Rp 6.500.000',
        bedrooms: 5,
        bathrooms: 5,
        description: 'Villa premium di jantung Seminyak dengan akses mudah ke beach club, restoran, dan nightlife. Desain minimalis modern dengan fasilitas lengkap untuk pengalaman luxury.',
        features: [
            'City & Beach View',
            'Cinema Room',
            'Rooftop Pool',
            'Wine Cellar',
            'Fully Equipped Kitchen',
            'Staff Quarter',
            'Security 24/7',
            'Event Space'
        ],
        amenities: ['pool', 'wifi', 'ac', 'parking', 'cinema', 'gym', 'butler'],
        badge: 'Premium',
        rating: 4.9,
        reviews: 156
    },
    bliss: {
        id: 'bliss',
        name: 'Villa Bliss',
        location: 'Ubud, Bali',
        area: 'ubud',
        price: 3800000,
        priceDisplay: 'Rp 3.800.000',
        bedrooms: 4,
        bathrooms: 4,
        description: 'Villa eksotis terintegrasi dengan alam. Dikelilingi hutan dan sungai kecil dengan suara alam yang menenangkan. Perfect untuk yoga retreat dan wellness escape.',
        features: [
            'Forest View',
            'Yoga Deck',
            'Spa Room',
            'Meditation Cave',
            'Natural Pool',
            'Herb Garden',
            'Wellness Program',
            'Ayurvedic Menu'
        ],
        amenities: ['pool', 'wifi', 'ac', 'parking', 'spa', 'yoga'],
        badge: 'New',
        rating: 4.9,
        reviews: 42
    },
    zen: {
        id: 'zen',
        name: 'Villa Zen',
        location: 'Canggu, Bali',
        area: 'canggu',
        price: 3200000,
        priceDisplay: 'Rp 3.200.000',
        bedrooms: 3,
        bathrooms: 3,
        description: 'Villa minimalis dengan arsitektur Jepang-Bali fusion. Taman zen dengan koi pond dan ruang meditasi private. Desain interior yang thoughtfully crafted untuk ketenangan pikiran.',
        features: [
            'Zen Garden',
            'Koi Pond',
            'Meditation Room',
            'Tea Ceremony Space',
            'Japanese Bath',
            'Organic Garden',
            'Sound System',
            'Art Collection'
        ],
        amenities: ['pool', 'wifi', 'ac', 'parking', 'yoga'],
        badge: 'Unique',
        rating: 4.8,
        reviews: 58
    }
};

// Helper functions
function getVillaById(id) {
    return villasData[id] || null;
}

function getVillasByArea(area) {
    return Object.values(villasData).filter(villa => villa.area === area);
}

function getAllVillas() {
    return Object.values(villasData);
}

// Export for use in other modules
window.villasData = villasData;
window.getVillaById = getVillaById;
window.getVillasByArea = getVillasByArea;
window.getAllVillas = getAllVillas;
