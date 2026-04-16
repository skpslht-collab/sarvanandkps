/**
 * Core Data Management for School Website
 * Handles LocalStorage operations for dynamic content
 */

const APP_DATA_KEY = 'school_website_data';

const initialData = {
    schoolInfo: {
        name: 'SARVANAND KASHI PUBLIC SCHOOL',
        slogan: 'Empowering Minds, Shaping Futures',
        email: 'info@sarvanandkashi.edu.in',
        phone: '+91 (555) 123-4567',
        address: 'Main Campus, Kashi Road, Uttar Pradesh, India',
        history: 'Founded with a vision of excellence, SARVANAND KASHI PUBLIC SCHOOL has been a beacon of quality education, modern values, and academic innovation.',
        principalMessage: 'Welcome to SARVANAND KASHI PUBLIC SCHOOL. We believe in nurturing not just students, but global citizens of tomorrow through a blend of tradition and modern excellence.',
    },
    announcements: [
        { id: 1, title: 'Annual Sports Meet 2026', content: 'The much awaited annual sports meet will be held on May 15-17.', date: '2026-05-15' },
        { id: 2, title: 'Admissions Open for 2026-27', content: 'Register now for the entrance exam scheduled for next month.', date: '2026-04-20' }
    ],
    events: [
        { id: 1, title: 'Science Fair', date: '2026-06-10', description: 'Showcasing innovation from our budding scientists.' },
        { id: 2, title: 'Cultural Fest', date: '2026-07-22', description: 'A celebration of diversity and talent.' }
    ],
    faculty: [
        { id: 1, name: 'Dr. Sarah Wilson', subject: 'Mathematics (Head)', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400', contact: 's.wilson@school.edu' },
        { id: 2, name: 'Mr. David Miller', subject: 'Physics', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', contact: 'd.miller@school.edu' }
    ],
    gallery: [
        { id: 1, title: 'Library', category: 'Infrastructure', url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800' },
        { id: 2, title: 'Chemistry Lab', category: 'Academics', url: 'https://images.unsplash.com/photo-1581093458791-9f3c3250bb8b?w=800' },
        { id: 3, title: 'Football Match', category: 'Events', url: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800' }
    ],
    videos: [
        { id: 1, title: 'School Virtual Tour', videoId: 'dQw4w9WgXcQ' }, // Placeholder
        { id: 2, title: 'Graduation Ceremony 2025', videoId: 'dQw4w9WgXcQ' }
    ],
    enquiries: [],
    vacancies: [
        { id: 1, subject: 'Mathematics', type: 'PGT', positions: 2, qualification: 'M.Sc, B.Ed', experience: '5+ Years', salary: '$4000 - $6000', deadline: '2026-05-30', location: 'Main Campus', urgent: true },
        { id: 2, subject: 'English', type: 'TGT', positions: 1, qualification: 'M.A, B.Ed', experience: '3+ Years', salary: '$3000 - $4500', deadline: '2026-06-15', location: 'Main Campus', urgent: false },
        { id: 3, subject: 'General Science', type: 'PRT', positions: 3, qualification: 'B.Sc, B.Ed', experience: '2+ Years', salary: '$2000 - $3500', deadline: '2026-05-20', location: 'Main Campus', urgent: true }
    ],
    candidates: []
};

// Initialize Data
function initData() {
    if (!localStorage.getItem(APP_DATA_KEY)) {
        localStorage.setItem(APP_DATA_KEY, JSON.stringify(initialData));
        console.log('Seed data initialized in LocalStorage');
    }
}

// Data Accessors
const SchoolData = {
    getAll: () => JSON.parse(localStorage.getItem(APP_DATA_KEY)),
    save: (data) => localStorage.setItem(APP_DATA_KEY, JSON.stringify(data)),
    
    getAnnouncements: () => SchoolData.getAll().announcements,
    updateAnnouncements: (list) => {
        const data = SchoolData.getAll();
        data.announcements = list;
        SchoolData.save(data);
    },
    
    getEvents: () => SchoolData.getAll().events,
    getFaculty: () => SchoolData.getAll().faculty,
    getGallery: () => SchoolData.getAll().gallery,
    getVideos: () => SchoolData.getAll().videos,
    getInfo: () => SchoolData.getAll().schoolInfo,

    // Enquiry Logic
    getEnquiries: () => SchoolData.getAll().enquiries || [],
    addEnquiry: (enq) => {
        const data = SchoolData.getAll();
        if(!data.enquiries) data.enquiries = [];
        data.enquiries.unshift({ ...enq, id: Date.now(), timestamp: new Date().toLocaleString() });
        SchoolData.save(data);
    },

    // Vacancy Logic
    getVacancies: () => SchoolData.getAll().vacancies || [],
    updateVacancies: (list) => {
        const data = SchoolData.getAll();
        data.vacancies = list;
        SchoolData.save(data);
    },

    // Candidate Logic
    getCandidates: () => SchoolData.getAll().candidates || [],
    addCandidate: (cand) => {
        const data = SchoolData.getAll();
        if(!data.candidates) data.candidates = [];
        data.candidates.unshift({ ...cand, id: Date.now(), timestamp: new Date().toLocaleString() });
        SchoolData.save(data);
    }
};



// Initialize on load
initData();
