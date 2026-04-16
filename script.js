/**
 * Main UI Logic for SARVANAND KASHI PUBLIC SCHOOL
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 2. Reveal on Scroll (Intersection Observer)
    const revealElements = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 3. Render Dynamic Content (Home Page Examples)
    renderHomeAnnouncements();

    // 4. Scroll to Top
    const scrollTop = document.createElement('div');
    scrollTop.classList.add('scroll-top');
    scrollTop.innerHTML = '<i data-lucide="arrow-up"></i>';
    document.body.appendChild(scrollTop);
    lucide.createIcons();

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    });

    scrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 5. 3D Tilt Logic
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)`;
        });
    });

    // 6. Animated Counters
    const counters = document.querySelectorAll('h2'); // Broad selector, refined below
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.innerText.includes('+')) {
                const target = parseInt(entry.target.innerText.replace('+', ''));
                let count = 0;
                const increment = target / 50;
                const updateCount = () => {
                    if (count < target) {
                        count += increment;
                        entry.target.innerText = Math.ceil(count) + '+';
                        setTimeout(updateCount, 20);
                    } else {
                        entry.target.innerText = target + '+';
                    }
                };
                updateCount();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.unobserve(c)); // Cleanup previous broad observer
    counters.forEach(c => counterObserver.observe(c));

    // 7. Initialize Vacancies
    renderVacancies();
    
    // 8. Application Form Handler
    const appForm = document.getElementById('application-form');
    if (appForm) {
        appForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const cand = {
                jobId: document.getElementById('apply-job-id').value,
                name: document.getElementById('cand-name').value,
                email: document.getElementById('cand-email').value,
                phone: document.getElementById('cand-phone').value,
                qualification: document.getElementById('cand-qual').value,
                experience: document.getElementById('cand-exp').value,
                resume: document.getElementById('cand-resume').value,
                jobTitle: document.getElementById('modal-job-title').innerText
            };
            
            SchoolData.addCandidate(cand);
            
            appForm.style.display = 'none';
            document.getElementById('apply-success').style.display = 'block';
        });
    }
});

// Vacancy Functions
function renderVacancies(type = 'All', searchQuery = '') {
    const container = document.getElementById('vacancy-grid');
    if (!container) return;

    let vacancies = SchoolData.getVacancies();
    
    if (type !== 'All') {
        vacancies = vacancies.filter(v => v.type === type);
    }
    
    if (searchQuery) {
        vacancies = vacancies.filter(v => v.subject.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    document.getElementById('vacancy-count').innerText = `${vacancies.length} Vacancy(ies) Found`;

    container.innerHTML = vacancies.map(v => `
        <div class="glass-card job-card" data-reveal>
            ${v.urgent ? '<span class="urgent-badge">Urgent</span>' : ''}
            <div style="margin-bottom: 1.5rem;">
                <span style="color: var(--secondary); font-weight: 600; font-size: 0.8rem;">${v.type} POSITION</span>
                <h3 style="font-size: 1.5rem; margin: 5px 0;">${v.subject} Teacher</h3>
                <p style="color: var(--text-muted); font-size: 0.8rem;"><i data-lucide="map-pin" style="width: 12px; vertical-align: middle;"></i> ${v.location}</p>
            </div>
            
            <div class="job-detail"><span>Positions:</span> <span>${v.positions}</span></div>
            <div class="job-detail"><span>Qualification:</span> <span>${v.qualification}</span></div>
            <div class="job-detail"><span>Experience:</span> <span>${v.experience}</span></div>
            <div class="job-detail"><span>Salary:</span> <span>${v.salary}</span></div>
            <div class="job-detail" style="margin-top: 1rem; border-top: 1px solid var(--glass-border); padding-top: 1rem;">
                <span>Deadline:</span> <span style="color: var(--accent); font-weight: 600;">${v.deadline}</span>
            </div>
            
            <button class="btn-premium" style="width: 100%; margin-top: 1.5rem;" onclick="openApplyModal(${v.id}, '${v.subject} ${v.type}')">Apply Now</button>
        </div>
    `).join('');
    
    lucide.createIcons();
    // Trigger reveals
    container.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('revealed'));
}

function filterVacancies(type) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText === type || (btn.innerText === 'All Positions' && type === 'All'));
    });
    const search = document.getElementById('vacancy-search').value;
    renderVacancies(type, search);
}

function searchVacancies() {
    const search = document.getElementById('vacancy-search').value;
    const activeType = document.querySelector('.filter-btn.active').innerText.replace(' Positions', '');
    renderVacancies(activeType === 'All' ? 'All' : activeType, search);
}

// Modal Logic
function openApplyModal(id, title) {
    document.getElementById('apply-job-id').value = id;
    document.getElementById('modal-job-title').innerText = `Apply for ${title}`;
    document.getElementById('apply-modal').classList.add('active');
    document.getElementById('application-form').style.display = 'block';
    document.getElementById('apply-success').style.display = 'none';
}

function closeApplyModal() {
    document.getElementById('apply-modal').classList.remove('active');
}

function renderHomeAnnouncements() {

    const container = document.getElementById('announcements-grid');
    if (!container) return;

    const announcements = SchoolData.getAnnouncements();
    container.innerHTML = announcements.map(anno => `
        <div class="glass-card" data-reveal>
            <span style="color: var(--secondary); font-size: 0.8rem;">${anno.date}</span>
            <h3 style="margin: 10px 0;">${anno.title}</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem;">${anno.content}</p>
        </div>
    `).join('');
}

// 6. Mobile Menu Logic
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    
    mobileMenu.classList.toggle('active');
    
    const isActive = mobileMenu.classList.contains('active');
    menuIcon.setAttribute('data-lucide', isActive ? 'x' : 'menu');
    lucide.createIcons();
}

