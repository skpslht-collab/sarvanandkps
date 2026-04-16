/**
 * Admin Dashboard Logic
 */

function showSection(section) {
    const content = document.getElementById('admin-content');
    const title = document.querySelector('#section-title h1');
    
    switch(section) {
        case 'announcements':
            title.innerText = 'Manage Announcements';
            renderAnnouncementsAdmin();
            break;
        case 'gallery':
            title.innerText = 'Manage Gallery';
            renderGalleryAdmin();
            break;
        case 'enquiries':
            title.innerText = 'Student Enquiries';
            renderEnquiriesAdmin();
            break;
        case 'vacancies':
            title.innerText = 'Manage Teacher Vacancies';
            renderVacanciesAdmin();
            break;
        case 'candidates':
            title.innerText = 'Job Applications';
            renderCandidatesAdmin();
            break;
        case 'faculty':
            title.innerText = 'Manage Faculty';
            renderFacultyAdmin();
            break;
        case 'info':
            title.innerText = 'School Information';
            renderInfoAdmin();
            break;
    }
    lucide.createIcons();
}

// Modal Helpers
function openEditModal(title, bodyHTML) {
    document.getElementById('edit-modal-title').innerText = title;
    document.getElementById('edit-modal-body').innerHTML = bodyHTML;
    document.getElementById('edit-modal').classList.add('active');
    lucide.createIcons();
}

function closeEditModal() {
    document.getElementById('edit-modal').classList.remove('active');
}

function renderInfoAdmin() {
    const info = SchoolData.getInfo();
    const content = document.getElementById('admin-content');
    
    content.innerHTML = `
        <div class="admin-card">
            <h3>Update School Details</h3>
            <form id="edit-info-form" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1.5rem;">
                <div>
                    <label>School Name</label>
                    <input type="text" id="info-name" value="${info.name}" required>
                </div>
                <div>
                    <label>Slogan</label>
                    <input type="text" id="info-slogan" value="${info.slogan}" required>
                </div>
                <div>
                    <label>Email</label>
                    <input type="email" id="info-email" value="${info.email}" required>
                </div>
                <div>
                    <label>Phone</label>
                    <input type="text" id="info-phone" value="${info.phone}" required>
                </div>
                <div style="grid-column: span 2;">
                    <label>Address</label>
                    <input type="text" id="info-address" value="${info.address}" required>
                </div>
                <div style="grid-column: span 2;">
                    <label>Principal Message</label>
                    <textarea id="info-msg" rows="4">${info.principalMessage}</textarea>
                </div>
                <button type="submit" class="btn-premium" style="grid-column: span 2;">Save Changes</button>
            </form>
            <p id="info-save-msg" style="color: var(--secondary); margin-top: 1rem; display: none;">Settings updated successfully!</p>
        </div>
    `;

    document.getElementById('edit-info-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = SchoolData.getAll();
        data.schoolInfo = {
            ...data.schoolInfo,
            name: document.getElementById('info-name').value,
            slogan: document.getElementById('info-slogan').value,
            email: document.getElementById('info-email').value,
            phone: document.getElementById('info-phone').value,
            address: document.getElementById('info-address').value,
            principalMessage: document.getElementById('info-msg').value,
        };
        SchoolData.save(data);
        document.getElementById('info-save-msg').style.display = 'block';
    });
}


function renderAnnouncementsAdmin() {
    const announcements = SchoolData.getAnnouncements();
    const content = document.getElementById('admin-content');
    
    content.innerHTML = `
        <div class="admin-card">
            <h3>Add New Announcement</h3>
            <form id="add-ann-form" style="display: flex; gap: 1rem; margin-top: 1rem;">
                <input type="text" id="ann-title" placeholder="Title" required>
                <input type="date" id="ann-date" required>
                <textarea id="ann-content" placeholder="Content details..." required></textarea>
                <button type="submit" class="btn-premium">Add</button>
            </form>
        </div>
        <div id="ann-list">
            ${announcements.map(a => `
                <div class="glass-card" style="margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h4>${a.title}</h4>
                        <p style="font-size: 0.8rem; color: var(--text-muted);">${a.date}</p>
                    </div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn-premium" style="background: var(--primary); padding: 0.5rem 1rem; font-size: 0.7rem;" onclick="editAnnouncement(${a.id})">Edit</button>
                        <button class="btn-premium" style="background: var(--accent); padding: 0.5rem 1rem; font-size: 0.7rem;" onclick="deleteAnnouncement(${a.id})">Delete</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    document.getElementById('add-ann-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newAnn = {
            id: Date.now(),
            title: document.getElementById('ann-title').value,
            date: document.getElementById('ann-date').value,
            content: document.getElementById('ann-content').value
        };
        const current = SchoolData.getAnnouncements();
        current.unshift(newAnn);
        SchoolData.updateAnnouncements(current);
        showSection('announcements');
    });
}

function editAnnouncement(id) {
    const a = SchoolData.getAnnouncements().find(ann => ann.id === id);
    const body = `
        <form id="edit-ann-form">
            <input type="text" id="edit-ann-title" value="${a.title}" required>
            <input type="date" id="edit-ann-date" value="${a.date}" required>
            <textarea id="edit-ann-content" required>${a.content}</textarea>
            <button type="button" class="btn-premium" onclick="updateAnnouncement(${a.id})" style="width: 100%; margin-top: 1rem;">Update Announcement</button>
        </form>
    `;
    openEditModal('Edit Announcement', body);
}

function updateAnnouncement(id) {
    const current = SchoolData.getAnnouncements();
    const updated = current.map(a => a.id === id ? {
        ...a,
        title: document.getElementById('edit-ann-title').value,
        date: document.getElementById('edit-ann-date').value,
        content: document.getElementById('edit-ann-content').value,
    } : a);
    SchoolData.updateAnnouncements(updated);
    closeEditModal();
    showSection('announcements');
}

function deleteAnnouncement(id) {
    const current = SchoolData.getAnnouncements();
    const updated = current.filter(a => a.id !== id);
    SchoolData.updateAnnouncements(updated);
    showSection('announcements');
}

function renderGalleryAdmin() {
    const gallery = SchoolData.getGallery();
    const content = document.getElementById('admin-content');
    
    content.innerHTML = `
        <div class="admin-card">
            <h3>Upload to Gallery</h3>
            <form id="add-gal-form" style="margin-top: 1rem;">
                <input type="text" id="gal-title" placeholder="Image Title" required>
                <select id="gal-cat">
                    <option>Infrastructure</option>
                    <option>Academics</option>
                    <option>Events</option>
                </select>
                <input type="text" id="gal-url" placeholder="Image URL (Unsplash or Local)" required>
                <button type="submit" class="btn-premium" style="margin-top: 1rem; width: 100%;">Add Image</button>
            </form>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 1rem;">
            ${gallery.map(g => `
                <div class="glass-card" style="padding: 0.5rem; text-align: center;">
                    <img src="${g.url}" style="width: 100%; height: 100px; object-fit: cover; border-radius: 10px;">
                    <div style="display: flex; gap: 5px; margin-top: 5px;">
                        <button class="btn-premium" style="background: var(--primary); padding: 0.2rem; font-size: 0.7rem; flex: 1;" onclick="editGallery(${g.id})">Edit</button>
                        <button class="btn-premium" style="background: var(--accent); padding: 0.2rem; font-size: 0.7rem; flex: 1;" onclick="deleteGallery(${g.id})">X</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    document.getElementById('add-gal-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newItem = {
            id: Date.now(),
            title: document.getElementById('gal-title').value,
            category: document.getElementById('gal-cat').value,
            url: document.getElementById('gal-url').value
        };
        const data = SchoolData.getAll();
        data.gallery.unshift(newItem);
        SchoolData.save(data);
        showSection('gallery');
    });
}

function editGallery(id) {
    const g = SchoolData.getGallery().find(item => item.id === id);
    const body = `
        <form id="edit-gal-form">
            <input type="text" id="edit-gal-title" value="${g.title}" required>
            <select id="edit-gal-cat">
                <option ${g.category==='Infrastructure'?'selected':''}>Infrastructure</option>
                <option ${g.category==='Academics'?'selected':''}>Academics</option>
                <option ${g.category==='Events'?'selected':''}>Events</option>
            </select>
            <input type="text" id="edit-gal-url" value="${g.url}" required>
            <button type="button" class="btn-premium" onclick="updateGallery(${g.id})" style="width: 100%; margin-top: 1rem;">Update Image</button>
        </form>
    `;
    openEditModal('Edit Gallery Item', body);
}

function updateGallery(id) {
    const data = SchoolData.getAll();
    data.gallery = data.gallery.map(g => g.id === id ? {
        ...g,
        title: document.getElementById('edit-gal-title').value,
        category: document.getElementById('edit-gal-cat').value,
        url: document.getElementById('edit-gal-url').value,
    } : g);
    SchoolData.save(data);
    closeEditModal();
    showSection('gallery');
}


function deleteGallery(id) {
    const data = SchoolData.getAll();
    data.gallery = data.gallery.filter(g => g.id !== id);
    SchoolData.save(data);
    showSection('gallery');
}

function renderEnquiriesAdmin() {
    const enquiries = SchoolData.getEnquiries();
    const content = document.getElementById('admin-content');
    
    if (enquiries.length === 0) {
        content.innerHTML = '<div class="glass-card"><p>No inquiries found yet.</p></div>';
        return;
    }

    content.innerHTML = `
        <div id="enquiry-list">
            ${enquiries.map(e => `
                <div class="glass-card" style="margin-bottom: 2rem;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <div>
                            <span style="background: ${e.type === 'Admission' ? 'var(--secondary)' : 'var(--primary)'}; color: ${e.type === 'Admission' ? 'var(--bg-dark)' : 'white'}; padding: 2px 10px; border-radius: 5px; font-size: 0.7rem;">${e.type}</span>
                            <h3 style="margin: 10px 0;">${e.name}</h3>
                            <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: 1rem;">Received: ${e.timestamp}</p>
                            
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; font-size: 0.9rem;">
                                <div><strong>Email:</strong> ${e.email}</div>
                                <div><strong>Phone:</strong> ${e.phone || 'N/A'}</div>
                                ${e.grade ? `<div><strong>Grade:</strong> ${e.grade}</div>` : ''}
                                ${e.subject ? `<div><strong>Subject:</strong> ${e.subject}</div>` : ''}
                            </div>
                            
                            ${e.message ? `<div style="margin-top: 1rem; padding: 10px; background: rgba(255,255,255,0.05); border-radius: 8px;"><strong>Message:</strong><br>${e.message}</div>` : ''}
                        </div>
                        <button class="btn-premium" style="background: var(--accent); padding: 0.5rem 1rem;" onclick="deleteEnquiry(${e.id})">Delete</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function deleteEnquiry(id) {
    const data = SchoolData.getAll();
    data.enquiries = data.enquiries.filter(e => e.id !== id);
    SchoolData.save(data);
    showSection('enquiries');
}

// Vacancy Management
function renderVacanciesAdmin() {
    const vacancies = SchoolData.getVacancies();
    const content = document.getElementById('admin-content');
    
    content.innerHTML = `
        <div class="admin-card">
            <h3>Add New vacancy</h3>
            <form id="add-vac-form" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem;">
                <input type="text" id="vac-subject" placeholder="Subject (e.g. History)" required>
                <select id="vac-type">
                    <option>PRT</option>
                    <option>TGT</option>
                    <option>PGT</option>
                </select>
                <input type="number" id="vac-positions" placeholder="Positions" required>
                <input type="text" id="vac-qual" placeholder="Qualification" required>
                <input type="text" id="vac-exp" placeholder="Experience" required>
                <input type="text" id="vac-salary" placeholder="Salary Range" required>
                <input type="date" id="vac-deadline" required>
                <input type="text" id="vac-loc" placeholder="Location" value="Main Campus">
                <div style="grid-column: span 2; display: flex; align-items: center; gap: 10px;">
                    <input type="checkbox" id="vac-urgent" style="width: auto;"> <label>Mark as Urgent</label>
                </div>
                <button type="submit" class="btn-premium" style="grid-column: span 2;">Post Vacancy</button>
            </form>
        </div>
        
        <div id="admin-vac-list">
            ${vacancies.map(v => `
                <div class="glass-card" style="margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center; border-left: 4px solid ${v.urgent ? 'var(--accent)' : 'var(--secondary)'}">
                    <div>
                        <h4 style="margin: 0;">${v.subject} (${v.type})</h4>
                        <p style="font-size: 0.8rem; color: var(--text-muted);">${v.positions} Positions | Deadline: ${v.deadline}</p>
                    </div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn-premium" style="background: var(--primary); padding: 0.5rem 1rem; font-size: 0.7rem;" onclick="editVacancy(${v.id})">Edit</button>
                        <button class="btn-premium" style="background: ${v.urgent ? 'var(--text-muted)' : 'var(--accent)'}; padding: 0.5rem 1rem; font-size: 0.7rem;" onclick="toggleUrgent(${v.id})">
                            ${v.urgent ? 'Normal' : 'Urgent'}
                        </button>
                        <button class="btn-premium" style="background: var(--accent); padding: 0.5rem 1rem; font-size: 0.7rem;" onclick="deleteVacancy(${v.id})">Delete</button>
                    </div>
                </div>
            `).join('')}
        </div>

    `;

    document.getElementById('add-vac-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newVac = {
            id: Date.now(),
            subject: document.getElementById('vac-subject').value,
            type: document.getElementById('vac-type').value,
            positions: document.getElementById('vac-positions').value,
            qualification: document.getElementById('vac-qual').value,
            experience: document.getElementById('vac-exp').value,
            salary: document.getElementById('vac-salary').value,
            deadline: document.getElementById('vac-deadline').value,
            location: document.getElementById('vac-loc').value,
            urgent: document.getElementById('vac-urgent').checked
        };
        const current = SchoolData.getVacancies();
        current.unshift(newVac);
        SchoolData.updateVacancies(current);
        showSection('vacancies');
    });
}

function deleteVacancy(id) {
    const current = SchoolData.getVacancies();
    SchoolData.updateVacancies(current.filter(v => v.id !== id));
    showSection('vacancies');
}

function toggleUrgent(id) {
    const current = SchoolData.getVacancies();
    const updated = current.map(v => v.id === id ? { ...v, urgent: !v.urgent } : v);
    SchoolData.updateVacancies(updated);
    showSection('vacancies');
}

// Candidate Screening
function renderCandidatesAdmin() {
    const candidates = SchoolData.getCandidates();
    const content = document.getElementById('admin-content');
    
    if (candidates.length === 0) {
        content.innerHTML = '<div class="glass-card"><p>No job applications received yet.</p></div>';
        return;
    }

    content.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem;">
            ${candidates.map(c => `
                <div class="glass-card">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                        <span style="background: var(--secondary); color: var(--bg-dark); padding: 2px 8px; border-radius: 4px; font-size: 0.6rem; font-weight: 700;">${c.jobTitle}</span>
                        <button style="background: transparent; border: none; color: var(--accent); cursor: pointer;" onclick="deleteCandidate(${c.id})"><i data-lucide="trash-2" style="width: 16px;"></i></button>
                    </div>
                    <h3>${c.name}</h3>
                    <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: 1rem;">Applied: ${c.timestamp}</p>
                    
                    <div style="font-size: 0.85rem; line-height: 1.8;">
                        <div><strong>Email:</strong> ${c.email}</div>
                        <div><strong>Phone:</strong> ${c.phone}</div>
                        <div><strong>Qual:</strong> ${c.qualification}</div>
                        <div><strong>Exp:</strong> ${c.experience} Years</div>
                        <div style="margin-top: 10px; color: var(--secondary);"><strong>Resume:</strong> ${c.resume}</div>
                    </div>
                    
                    <button class="btn-premium" style="width: 100%; margin-top: 1.5rem; font-size: 0.7rem; padding: 0.6rem;" onclick="alert('Viewing Resume: ' + '${c.resume}')">View Application</button>
                </div>
            `).join('')}
        </div>
    `;
    lucide.createIcons();
}

function deleteCandidate(id) {
    const data = SchoolData.getAll();
    data.candidates = data.candidates.filter(c => c.id !== id);
    SchoolData.save(data);
    showSection('candidates');
}

// Faculty Management
function renderFacultyAdmin() {
    const faculty = SchoolData.getFaculty();
    const content = document.getElementById('admin-content');
    
    content.innerHTML = `
        <div class="admin-card">
            <h3>Add New Faculty</h3>
            <form id="add-fac-form" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem;">
                <input type="text" id="fac-name" placeholder="Full Name" required>
                <input type="text" id="fac-sub" placeholder="Subject" required>
                <input type="text" id="fac-img" placeholder="Photo URL" required>
                <input type="email" id="fac-email" placeholder="Email" required>
                <button type="submit" class="btn-premium" style="grid-column: span 2;">Add Member</button>
            </form>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1.5rem;">
            ${faculty.map(f => `
                <div class="glass-card" style="text-align: center;">
                    <img src="${f.image}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; margin-bottom: 10px;">
                    <h4>${f.name}</h4>
                    <p style="font-size: 0.8rem; color: var(--text-muted);">${f.subject}</p>
                    <button class="btn-premium" style="background: var(--accent); padding: 0.3rem 0.8rem; font-size: 0.7rem; margin-top: 10px; width: 100%;" onclick="deleteFaculty(${f.id})">Remove</button>
                </div>
            `).join('')}
        </div>
    `;

    document.getElementById('add-fac-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = SchoolData.getAll();
        const newFac = {
            id: Date.now(),
            name: document.getElementById('fac-name').value,
            subject: document.getElementById('fac-sub').value,
            image: document.getElementById('fac-img').value,
            contact: document.getElementById('fac-email').value
        };
        data.faculty.push(newFac);
        SchoolData.save(data);
        showSection('faculty');
    });
}

function deleteFaculty(id) {
    const data = SchoolData.getAll();
    data.faculty = data.faculty.filter(f => f.id !== id);
    SchoolData.save(data);
    showSection('faculty');
}

// Update Vacancy Logic
function editVacancy(id) {
    const v = SchoolData.getVacancies().find(vac => vac.id === id);
    const body = `
        <form id="edit-vac-form" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <input type="text" id="edit-vac-sub" value="${v.subject}" required>
            <select id="edit-vac-type">
                <option ${v.type==='PRT'?'selected':''}>PRT</option>
                <option ${v.type==='TGT'?'selected':''}>TGT</option>
                <option ${v.type==='PGT'?'selected':''}>PGT</option>
            </select>
            <input type="number" id="edit-vac-pos" value="${v.positions}" required>
            <input type="text" id="edit-vac-qual" value="${v.qualification}" required>
            <input type="text" id="edit-vac-exp" value="${v.experience}" required>
            <input type="text" id="edit-vac-sal" value="${v.salary}" required>
            <input type="date" id="edit-vac-date" value="${v.deadline}" required>
            <input type="text" id="edit-vac-loc" value="${v.location}" required>
            <button type="button" class="btn-premium" onclick="updateVacancy(${v.id})" style="grid-column: span 2;">Save Vacancy</button>
        </form>
    `;
    openEditModal('Edit Vacancy', body);
}

function updateVacancy(id) {
    const current = SchoolData.getVacancies();
    const updated = current.map(v => v.id === id ? {
        ...v,
        subject: document.getElementById('edit-vac-sub').value,
        type: document.getElementById('edit-vac-type').value,
        positions: document.getElementById('edit-vac-pos').value,
        qualification: document.getElementById('edit-vac-qual').value,
        experience: document.getElementById('edit-vac-exp').value,
        salary: document.getElementById('edit-vac-sal').value,
        deadline: document.getElementById('edit-vac-date').value,
        location: document.getElementById('edit-vac-loc').value,
    } : v);
    SchoolData.updateVacancies(updated);
    closeEditModal();
    showSection('vacancies');
}



