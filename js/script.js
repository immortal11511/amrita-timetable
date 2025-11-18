// ==================== GLOBAL VARIABLES ====================

let timetableData = [];
let currentEditingClass = null;
let pendingClassInfo = null;
let currentTeacher = null;
let currentAdmin = null;
let swapRequests = [];
let selectedClassForSwap = null;





// EmailJS Configuration
const EMAILJS_CONFIG = {
    serviceId: 'service_de39iqt',
    swapRequestTemplateId: 'template_dzhk7mk',
    swapResponseTemplateId: 'template_t4brhn6',
    publicKey: 'CgT9IC9dnci8WQALM'
};
// ← ADD ADMIN CREDENTIALS HERE (after EMAILJS_CONFIG)
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123',
    email: 'admin@amrita.edu'
};

// Time slots configuration
const timeSlots = [
    { start: '08:10', end: '09:00' },
    { start: '09:00', end: '09:50' },
    { start: '09:50', end: '10:40' },
    { start: '10:50', end: '11:00', type: 'break' },
    { start: '11:00', end: '11:50' },
    { start: '11:50', end: '12:40' },
    { start: '12:40', end: '14:00', type: 'lunch' },
    { start: '14:00', end: '14:50' },
    { start: '14:50', end: '15:40' },
    { start: '15:40', end: '16:30' }
];

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

// Default timetable data
const defaultTimetableData = [
    {
        id: 1,
        day: 'Monday',
        startTime: '08:10',
        endTime: '09:00',
        code: '22AIE401',
        name: 'Reinforcement Learning',
        faculty: 'Dr. Nippun Kumar',
        room: 'C 402',
        type: 'Lecture',
        color: '#3b82f6'
    },
    {
        id: 2,
        day: 'Monday',
        startTime: '09:00',
        endTime: '09:50',
        code: 'Evaluation',
        name: 'A',
        faculty: '',
        room: 'C 402',
        type: 'Evaluation',
        color: '#ef4444'
    },
    {
        id: 3,
        day: 'Tuesday',
        startTime: '08:10',
        endTime: '09:00',
        code: 'PE III',
        name: 'Professional Elective III',
        faculty: '',
        room: 'C 402',
        type: 'Lecture',
        color: '#8b5cf6'
    },
    {
        id: 4,
        day: 'Tuesday',
        startTime: '09:00',
        endTime: '09:50',
        code: 'Evaluation',
        name: 'Evaluation',
        faculty: '',
        room: 'C 402',
        type: 'Evaluation',
        color: '#ef4444'
    },
    {
        id: 5,
        day: 'Tuesday',
        startTime: '09:50',
        endTime: '10:40',
        code: 'PE IV',
        name: 'Professional Elective IV',
        faculty: '',
        room: 'C 402',
        type: 'Lecture',
        color: '#10b981'
    },
    {
        id: 6,
        day: 'Wednesday',
        startTime: '08:10',
        endTime: '10:40',
        code: 'PE III LAB',
        name: 'PE III Laboratory',
        faculty: '',
        room: 'Lab',
        type: 'Lab',
        color: '#f59e0b'
    },
    {
        id: 7,
        day: 'Thursday',
        startTime: '08:10',
        endTime: '09:00',
        code: 'Evaluation',
        name: 'Evaluation',
        faculty: '',
        room: 'C 402',
        type: 'Evaluation',
        color: '#ef4444'
    },
    {
        id: 8,
        day: 'Thursday',
        startTime: '09:00',
        endTime: '09:50',
        code: 'Evaluation',
        name: 'Evaluation',
        faculty: '',
        room: 'C 402',
        type: 'Evaluation',
        color: '#ef4444'
    },
    {
        id: 9,
        day: 'Thursday',
        startTime: '09:50',
        endTime: '10:40',
        code: 'PE IV',
        name: 'Professional Elective IV',
        faculty: '',
        room: 'C 402',
        type: 'Lecture',
        color: '#10b981'
    },
    {
        id: 10,
        day: 'Friday',
        startTime: '08:10',
        endTime: '10:40',
        code: 'PE IV LAB',
        name: 'PE IV Laboratory',
        faculty: '',
        room: 'Lab',
        type: 'Lab',
        color: '#ec4899'
    },
    {
        id: 11,
        day: 'Monday',
        startTime: '11:00',
        endTime: '11:50',
        code: 'Evaluation',
        name: 'Evaluation',
        faculty: '',
        room: 'C 402',
        type: 'Evaluation',
        color: '#ef4444'
    },
    {
        id: 12,
        day: 'Monday',
        startTime: '11:50',
        endTime: '12:40',
        code: 'PE III',
        name: 'Professional Elective III',
        faculty: '',
        room: 'C 402',
        type: 'Lecture',
        color: '#8b5cf6'
    },
    {
        id: 13,
        day: 'Tuesday',
        startTime: '11:00',
        endTime: '11:50',
        code: 'A',
        name: 'Subject A',
        faculty: '',
        room: 'C 402',
        type: 'Lecture',
        color: '#06b6d4'
    },
    {
        id: 14,
        day: 'Tuesday',
        startTime: '11:50',
        endTime: '12:40',
        code: 'C',
        name: 'Subject C',
        faculty: '',
        room: 'C 402',
        type: 'Lecture',
        color: '#84cc16'
    },
    {
        id: 15,
        day: 'Wednesday',
        startTime: '11:00',
        endTime: '12:40',
        code: 'A LAB',
        name: 'A Laboratory',
        faculty: '',
        room: 'Lab',
        type: 'Lab',
        color: '#f97316'
    },
    {
        id: 16,
        day: 'Thursday',
        startTime: '11:00',
        endTime: '12:40',
        code: 'Project Phase I',
        name: 'Project Phase I',
        faculty: '',
        room: 'C 402',
        type: 'Project',
        color: '#14b8a6'
    },
    {
        id: 17,
        day: 'Friday',
        startTime: '11:00',
        endTime: '12:40',
        code: 'Project Phase I',
        name: 'Project Phase I',
        faculty: '',
        room: 'C 402',
        type: 'Project',
        color: '#14b8a6'
    },
    {
        id: 18,
        day: 'Monday',
        startTime: '14:00',
        endTime: '14:50',
        code: 'C',
        name: 'Subject C',
        faculty: '',
        room: 'C 402',
        type: 'Lecture',
        color: '#84cc16'
    },
    {
        id: 19,
        day: 'Monday',
        startTime: '14:50',
        endTime: '15:40',
        code: 'C',
        name: 'Subject C',
        faculty: '',
        room: 'C 402',
        type: 'Lecture',
        color: '#84cc16'
    },
    {
        id: 20,
        day: 'Tuesday',
        startTime: '14:00',
        endTime: '15:40',
        code: 'Project Phase I',
        name: 'Project Phase I',
        faculty: '',
        room: 'C 402',
        type: 'Project',
        color: '#14b8a6'
    },
    {
        id: 21,
        day: 'Wednesday',
        startTime: '14:00',
        endTime: '15:40',
        code: 'Counselling',
        name: 'Counselling Session',
        faculty: '',
        room: 'C 402',
        type: 'Lecture',
        color: '#a855f7'
    },
    {
        id: 22,
        day: 'Thursday',
        startTime: '14:00',
        endTime: '15:40',
        code: 'Project Phase I',
        name: 'Project Phase I',
        faculty: '',
        room: 'C 402',
        type: 'Project',
        color: '#14b8a6'
    },
    {
        id: 23,
        day: 'Friday',
        startTime: '14:00',
        endTime: '15:40',
        code: 'Project Phase I',
        name: 'Project Phase I',
        faculty: '',
        room: 'C 402',
        type: 'Project',
        color: '#14b8a6'
    }
];

// ==================== STORAGE FUNCTIONS ====================

function saveTimetable() {
    localStorage.setItem('timetableData', JSON.stringify(timetableData));
    console.log('✅ Timetable saved to localStorage');
}

function loadTimetable() {
    const saved = localStorage.getItem('timetableData');
    
    if (saved) {
        timetableData = JSON.parse(saved);
        console.log('✅ Loaded timetable from localStorage:', timetableData.length, 'classes');
    } else {
        timetableData = [...defaultTimetableData];
        saveTimetable();
        console.log('✅ Using default timetable data');
    }
    
    renderTimetable();
    updateLegend();
    updateStats();
}

function loadTeacherSession() {
    const saved = localStorage.getItem('currentTeacher');
    if (saved) {
        currentTeacher = JSON.parse(saved);
        updateLoginUI();
    }
    
    const savedRequests = localStorage.getItem('swapRequests');
    if (savedRequests) {
        swapRequests = JSON.parse(savedRequests);
        updatePendingRequests();
    }
}

function saveTeacherSession() {
    if (currentTeacher) {
        localStorage.setItem('currentTeacher', JSON.stringify(currentTeacher));
    } else {
        localStorage.removeItem('currentTeacher');
    }
}

function saveSwapRequests() {
    localStorage.setItem('swapRequests', JSON.stringify(swapRequests));
    updatePendingRequests();
}


// ==================== SYNC FUNCTION (NEW!) ====================

function checkForSharedTimetable() {
    const params = new URLSearchParams(window.location.search);
    const sharedData = params.get('sync');
    
    if (sharedData) {
        try {
            const sharedTimetableStr = atob(decodeURIComponent(sharedData));
            const sharedTimetable = JSON.parse(sharedTimetableStr);
            
            if (confirm('📥 Load Shared Timetable?\n\nSomeone shared an updated timetable with you.\n\nClick OK to load it (this will replace your current timetable).')) {
                timetableData = sharedTimetable;
                localStorage.setItem('timetableData', JSON.stringify(sharedTimetable));
                renderTimetable();
                updateLegend();
                updateStats();
                
                window.history.replaceState({}, document.title, window.location.pathname);
                alert('✅ Timetable synced successfully!');
            } else {
                window.history.replaceState({}, document.title, window.location.pathname);
            }
        } catch (error) {
            console.error('❌ Failed to load shared timetable:', error);
            alert('❌ Invalid sync link!');
        }
    }
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    loadTimetable();
    loadTeacherSession();
    loadAdminSession(); // ← ADD THIS LINE
    checkForSharedTimetable();
    initEventListeners();
    initSwapEventListeners();
    initAdminEventListeners(); // ← ADD THIS LINE
    checkURLParams();
});

// ==================== RENDER FUNCTIONS ====================

function renderTimetable() {
    const tbody = document.getElementById('timetableBody');
    tbody.innerHTML = '';

    timeSlots.forEach(slot => {
        const row = document.createElement('tr');
        
        const timeCell = document.createElement('td');
        timeCell.className = 'time-cell';
        
        if (slot.type === 'break') {
            timeCell.innerHTML = '<i class="fas fa-coffee"></i> Tea Break';
        } else if (slot.type === 'lunch') {
            timeCell.innerHTML = '<i class="fas fa-utensils"></i> Lunch';
        } else {
            timeCell.textContent = `${slot.start} - ${slot.end}`;
        }
        
        row.appendChild(timeCell);

        days.forEach(day => {
            const cell = document.createElement('td');
            
            if (slot.type === 'break') {
                cell.innerHTML = '<div class="break-slot"><i class="fas fa-coffee"></i> Tea Break</div>';
            } else if (slot.type === 'lunch') {
                cell.innerHTML = '<div class="lunch-slot"><i class="fas fa-utensils"></i> Lunch Break</div>';
            } else {
                const classesData = findAllClasses(day, slot.start, slot.end);
                if (classesData.length > 0) {
                    if (classesData.length === 1) {
                        const classDiv = createClassSlot(classesData[0]);
                        cell.appendChild(classDiv);
                    } else {
                        const container = document.createElement('div');
                        container.className = 'class-slots-container';
                        classesData.forEach(classData => {
                            const classDiv = createClassSlot(classData, true);
                            container.appendChild(classDiv);
                        });
                        cell.appendChild(container);
                    }
                }
            }
            
            row.appendChild(cell);
        });

        tbody.appendChild(row);
    });
}

function findAllClasses(day, startTime, endTime) {
    return timetableData.filter(item => 
        item.day === day && 
        (item.startTime === startTime || 
         (item.startTime <= startTime && item.endTime >= endTime))
    );
}

function createClassSlot(classData, isStacked = false) {
    const div = document.createElement('div');
    div.className = isStacked ? 'class-slot stacked' : 'class-slot';
    div.style.background = `linear-gradient(135deg, ${classData.color}, ${adjustColor(classData.color, -20)})`;
    
    div.innerHTML = `
        <div class="class-code">${classData.code}</div>
        <div class="class-name">${classData.name}</div>
        ${classData.faculty ? 
            `<div class="class-faculty"><i class="fas fa-user"></i> ${classData.faculty}</div>` : 
            `<div class="class-faculty"><i class="fas fa-user-plus"></i> No Faculty</div>`
        }
        <span class="class-type">${classData.type}</span>
    `;
    
    // Click to edit (only if admin)
    div.addEventListener('click', () => {
        editClass(classData); // This now checks admin status inside
    });
    
    // Right-click to swap (only if teacher)
    div.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        if (currentTeacher) {
            requestSwap(classData);
        } else {
            alert('⚠️ Please login as a teacher to request swaps');
            showLoginModal();
        }
    });
    
    return div;
}


function adjustColor(color, amount) {
    const num = parseInt(color.replace('#', ''), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

function updateLegend() {
    const legendItems = document.getElementById('legendItems');
    const uniqueSubjects = [...new Map(timetableData.map(item => 
        [item.code, { code: item.code, name: item.name, color: item.color }]
    )).values()];

    legendItems.innerHTML = uniqueSubjects.map(subject => `
        <div class="legend-item">
            <div class="legend-color" style="background: ${subject.color}"></div>
            <span class="legend-text">${subject.code}</span>
        </div>
    `).join('');
}

function updateStats() {
    const totalClasses = timetableData.length;
    const labSessions = timetableData.filter(c => c.type === 'Lab').length;
    
    let totalMinutes = 0;
    timetableData.forEach(item => {
        const start = timeToMinutes(item.startTime);
        const end = timeToMinutes(item.endTime);
        totalMinutes += (end - start);
    });
    const totalHours = (totalMinutes / 60).toFixed(1);

    document.getElementById('totalClasses').textContent = totalClasses;
    document.getElementById('totalHours').textContent = totalHours;
    document.getElementById('labSessions').textContent = labSessions;
}

// ==================== UTILITY FUNCTIONS ====================

function timeToMinutes(time) {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
}

function checkConflict(day, startTime, endTime, excludeId = null) {
    return timetableData.filter(item => {
        if (excludeId && item.id === excludeId) return false;
        if (item.day !== day) return false;
        
        const itemStart = timeToMinutes(item.startTime);
        const itemEnd = timeToMinutes(item.endTime);
        const newStart = timeToMinutes(startTime);
        const newEnd = timeToMinutes(endTime);
        
        return (newStart < itemEnd && newEnd > itemStart);
    });
}

// ==================== FORM HANDLING ====================

function handleFormSubmit(e) {
    e.preventDefault();
    
    const classInfo = {
        code: document.getElementById('subjectCode').value,
        name: document.getElementById('subjectName').value,
        day: document.getElementById('day').value,
        type: document.getElementById('classType').value,
        startTime: document.getElementById('startTime').value,
        endTime: document.getElementById('endTime').value,
        faculty: document.getElementById('faculty').value,
        room: document.getElementById('room').value,
        color: document.getElementById('color').value
    };
    
    if (classInfo.startTime >= classInfo.endTime) {
        alert('⚠️ End time must be after start time!');
        return;
    }
    
    const excludeId = currentEditingClass ? currentEditingClass.id : null;
    const conflicts = checkConflict(classInfo.day, classInfo.startTime, classInfo.endTime, excludeId);
    
    if (conflicts.length > 0) {
        showConflictModal(conflicts, classInfo);
        return;
    }
    
    saveClass(classInfo);
}

function saveClass(classInfo) {
    if (currentEditingClass) {
        const index = timetableData.findIndex(c => c.id === currentEditingClass.id);
        if (index !== -1) {
            timetableData[index] = {
                ...timetableData[index],
                ...classInfo
            };
            console.log('✏️ Class updated:', classInfo.code);
        }
    } else {
        const newClass = {
            id: Date.now(),
            ...classInfo
        };
        timetableData.push(newClass);
        console.log('➕ Class added:', classInfo.code);
    }
    
    saveTimetable();
    renderTimetable();
    updateLegend();
    updateStats();
    closeModal();
}

function deleteClass() {
    if (!currentEditingClass) {
        alert('No class selected to delete');
        return;
    }
    
    if (confirm(`Are you sure you want to delete ${currentEditingClass.code}?`)) {
        const index = timetableData.findIndex(c => c.id === currentEditingClass.id);
        if (index !== -1) {
            timetableData.splice(index, 1);
            saveTimetable();
            renderTimetable();
            updateLegend();
            updateStats();
            closeModal();
            console.log('🗑️ Class deleted:', currentEditingClass.code);
        }
    }
}
// ==================== MODAL FUNCTIONS ====================

function openModal(classData = null) {
    // ADMIN CHECK - Must be admin to add or edit classes
    if (!currentAdmin) {
        alert('🔒 Admin access required!\n\nPlease login as admin to add or edit classes.');
        showAdminLoginModal();
        return;
    }
    
    const modal = document.getElementById('eventModal');
    const deleteBtn = document.getElementById('deleteBtn');
    modal.classList.add('active');
    
    if (classData) {
        // Editing existing class
        currentEditingClass = classData;
        document.getElementById('modalTitle').textContent = 'Edit Class';
        document.getElementById('subjectCode').value = classData.code;
        document.getElementById('subjectName').value = classData.name;
        document.getElementById('day').value = classData.day;
        document.getElementById('classType').value = classData.type;
        document.getElementById('startTime').value = classData.startTime;
        document.getElementById('endTime').value = classData.endTime;
        document.getElementById('faculty').value = classData.faculty || '';
        document.getElementById('room').value = classData.room || '';
        document.getElementById('color').value = classData.color;
        deleteBtn.style.display = 'flex';
    } else {
        // Adding new class
        currentEditingClass = null;
        document.getElementById('modalTitle').textContent = 'Add New Class';
        document.getElementById('eventForm').reset();
        document.getElementById('color').value = '#4CAF50';
        deleteBtn.style.display = 'none';
    }
}

function closeModal() {
    document.getElementById('eventModal').classList.remove('active');
    document.getElementById('eventForm').reset();
    currentEditingClass = null;
}

function editClass(classData) {
    // This calls openModal which has the admin check
    openModal(classData);
}

function deleteClass() {
    // ADMIN CHECK - Must be admin to delete
    if (!currentAdmin) {
        alert('🔒 Admin access required to delete classes!');
        return;
    }
    
    if (!currentEditingClass) {
        alert('❌ No class selected to delete');
        return;
    }
    
    if (confirm(`⚠️ Are you sure you want to delete "${currentEditingClass.code}"?\n\nThis action cannot be undone.`)) {
        const index = timetableData.findIndex(c => c.id === currentEditingClass.id);
        if (index !== -1) {
            timetableData.splice(index, 1);
            saveTimetable();
            renderTimetable();
            updateLegend();
            updateStats();
            closeModal();
            console.log('🗑️ Class deleted:', currentEditingClass.code);
            alert('✅ Class deleted successfully!');
        }
    }
}

function showConflictModal(conflicts, newClassInfo) {
    pendingClassInfo = newClassInfo;
    
    const conflictList = document.getElementById('conflictList');
    conflictList.innerHTML = conflicts.map(c => `
        <div class="conflict-item">
            <div class="conflict-color-indicator" style="background: ${c.color}"></div>
            <div class="conflict-item-details">
                <div class="conflict-item-code">${c.code}</div>
                <div class="conflict-item-name">${c.name}</div>
                <div class="conflict-item-time">${c.startTime} - ${c.endTime}</div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('newClassDetails').textContent = `${newClassInfo.code} - ${newClassInfo.name}`;
    document.getElementById('conflictDay').textContent = newClassInfo.day;
    document.getElementById('conflictTime').textContent = `${newClassInfo.startTime} - ${newClassInfo.endTime}`;
    
    document.getElementById('conflictModal').classList.add('active');
}

function closeConflictModal() {
    document.getElementById('conflictModal').classList.remove('active');
    pendingClassInfo = null;
}


// ==================== TEACHER LOGIN & SWAP FUNCTIONS ====================

function showLoginModal() {
    if (currentTeacher) {
        if (confirm(`Logout ${currentTeacher.name}?`)) {
            currentTeacher = null;
            saveTeacherSession();
            updateLoginUI();
        }
    } else {
        document.getElementById('loginModal').classList.add('active');
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    currentTeacher = {
        name: document.getElementById('teacherName').value,
        email: document.getElementById('teacherEmail').value,
        loginTime: new Date().toISOString()
    };
    
    saveTeacherSession();
    updateLoginUI();
    document.getElementById('loginModal').classList.remove('active');
    document.getElementById('loginForm').reset();
    
    console.log('✅ Teacher logged in:', currentTeacher.name);
}

function updateLoginUI() {
    const loginBtn = document.getElementById('teacherLoginBtn');
    const loginText = document.getElementById('loginText');
    
    if (currentTeacher) {
        loginText.innerHTML = `<span class="user-badge"><i class="fas fa-user-check"></i> ${currentTeacher.name}</span>`;
        document.body.classList.remove('logged-out');
    } else {
        loginText.innerHTML = 'Teacher Login';
        document.body.classList.add('logged-out');
    }
}

function requestSwap(classData) {
    if (!currentTeacher) {
        alert('⚠️ Please login as a teacher to request swaps');
        showLoginModal();
        return;
    }
    
    selectedClassForSwap = classData;
    
    document.getElementById('yourClassInfo').innerHTML = `
        <div class="class-info-card">
            <strong>${classData.code}</strong> - ${classData.name}<br>
            <small>${classData.day}, ${classData.startTime} - ${classData.endTime}</small><br>
            <small>Faculty: ${classData.faculty || 'N/A'}</small>
        </div>
    `;
    
    const swapSelect = document.getElementById('swapTargetClass');
    swapSelect.innerHTML = '<option value="">-- Select a class --</option>';
    
    timetableData.forEach((item, index) => {
        if (item.id !== classData.id && item.faculty) {
            swapSelect.innerHTML += `
                <option value="${index}">
                    ${item.code} - ${item.day}, ${item.startTime}-${item.endTime} (${item.faculty})
                </option>
            `;
        }
    });
    
    document.getElementById('swapModal').classList.add('active');
}

function handleSwapRequest(e) {
    e.preventDefault();
    
    const targetIndex = parseInt(document.getElementById('swapTargetClass').value);
    const targetClass = timetableData[targetIndex];
    const targetTeacherName = document.getElementById('swapTeacherName').value;
    const targetTeacherEmail = document.getElementById('swapTeacherEmail').value;
    const reason = document.getElementById('swapReason').value;
    
    const swapRequest = {
        id: Date.now(),
        status: 'pending',
        requestedBy: {
            name: currentTeacher.name,
            email: currentTeacher.email
        },
        requestedTo: {
            name: targetTeacherName,
            email: targetTeacherEmail
        },
        yourClass: selectedClassForSwap,
        theirClass: targetClass,
        reason: reason,
        timestamp: new Date().toISOString()
    };
    
    swapRequests.push(swapRequest);
    saveSwapRequests();
    sendSwapRequestEmail(swapRequest);
    
    document.getElementById('swapModal').classList.remove('active');
    document.getElementById('swapForm').reset();
    
    alert('✅ Swap request sent! The teacher will be notified via email.');
}

// ==================== ADMIN FUNCTIONS (ADD HERE!) ====================

function showAdminLoginModal() {
    if (currentAdmin) {
        if (confirm(`Logout Admin (${currentAdmin.username})?`)) {
            currentAdmin = null;
            saveAdminSession();
            updateUIBasedOnRole();
        }
    } else {
        document.getElementById('adminLoginModal').classList.add('active');
    }
}

function handleAdminLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        currentAdmin = {
            username: username,
            email: ADMIN_CREDENTIALS.email,
            role: 'admin',
            loginTime: new Date().toISOString()
        };
        
        saveAdminSession();
        updateUIBasedOnRole();
        document.getElementById('adminLoginModal').classList.remove('active');
        document.getElementById('adminLoginForm').reset();
        
        alert('✅ Admin login successful!');
        console.log('✅ Admin logged in:', currentAdmin.username);
    } else {
        alert('❌ Invalid admin credentials!');
    }
}

function saveAdminSession() {
    if (currentAdmin) {
        localStorage.setItem('currentAdmin', JSON.stringify(currentAdmin));
    } else {
        localStorage.removeItem('currentAdmin');
    }
}

function loadAdminSession() {
    const saved = localStorage.getItem('currentAdmin');
    if (saved) {
        currentAdmin = JSON.parse(saved);
        updateUIBasedOnRole();
    }
}

function updateUIBasedOnRole() {
    const adminLoginBtn = document.getElementById('adminLoginBtn');
    const adminLoginText = document.getElementById('adminLoginText');
    const adminOnlyButtons = document.querySelectorAll('.admin-only');
    
    if (currentAdmin) {
        adminLoginText.innerHTML = `<span class="user-badge" style="background: var(--dark-bg);"><i class="fas fa-user-shield"></i> ${currentAdmin.username}</span>`;
        adminOnlyButtons.forEach(btn => btn.style.display = 'flex');
        document.body.classList.remove('admin-locked');
    } else {
        adminLoginText.innerHTML = 'Admin Login';
        adminOnlyButtons.forEach(btn => btn.style.display = 'none');
        document.body.classList.add('admin-locked');
    }
}

// ==================== EMAIL FUNCTIONS ====================

function sendSwapRequestEmail(swapRequest) {
    // Encode the entire swap request as base64 in the URL
    const requestData = btoa(JSON.stringify(swapRequest));
    
    const approveLink = `${window.location.origin}${window.location.pathname}?action=approve&data=${encodeURIComponent(requestData)}`;
    const rejectLink = `${window.location.origin}${window.location.pathname}?action=reject&data=${encodeURIComponent(requestData)}`;
    
    const templateParams = {
        to_name: swapRequest.requestedTo.name,
        to_email: swapRequest.requestedTo.email,
        from_name: swapRequest.requestedBy.name,
        from_email: swapRequest.requestedBy.email,
        your_class: `${swapRequest.theirClass.code} - ${swapRequest.theirClass.name}`,
        your_time: `${swapRequest.theirClass.day}, ${swapRequest.theirClass.startTime}-${swapRequest.theirClass.endTime}`,
        their_class: `${swapRequest.yourClass.code} - ${swapRequest.yourClass.name}`,
        their_time: `${swapRequest.yourClass.day}, ${swapRequest.yourClass.startTime}-${swapRequest.yourClass.endTime}`,
        reason: swapRequest.reason,
        approve_link: approveLink,
        reject_link: rejectLink
    };
    
    emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.swapRequestTemplateId,
        templateParams
    )
    .then((response) => {
        console.log('✅ Email sent successfully:', response.status, response.text);
    })
    .catch((error) => {
        console.error('❌ Email failed:', error);
        alert('Failed to send email notification. Please check your EmailJS configuration.');
    });
}

function sendSwapResponseEmail(swapRequest, approved) {
    const status = approved ? 'APPROVED' : 'REJECTED';
    const message = approved 
        ? 'Your swap request has been approved! The classes have been updated in the timetable.'
        : 'Your swap request has been declined.';
    
    const templateParams = {
        to_name: swapRequest.requestedBy.name,
        to_email: swapRequest.requestedBy.email,
        from_name: swapRequest.requestedTo.name,
        status: status,
        message: message,
        your_class: `${swapRequest.yourClass.code} - ${swapRequest.yourClass.name}`,
        their_class: `${swapRequest.theirClass.code} - ${swapRequest.theirClass.name}`
    };
    
    emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.swapResponseTemplateId,
        templateParams
    )
    .then((response) => {
        console.log('✅ Response email sent:', response.status);
    })
    .catch((error) => {
        console.error('❌ Response email failed:', error);
    });
}

// ==================== SWAP RESPONSE FUNCTIONS ====================

function handleSwapResponse(requestId, approved) {
    const request = swapRequests.find(r => r.id === requestId);
    
    if (!request) {
        console.error('❌ Swap request not found!', requestId);
        alert('❌ Swap request not found!');
        return;
    }
    
    console.log('🔄 Processing swap request:', request);
    
    if (approved) {
        const class1Index = timetableData.findIndex(c => 
            c.code === request.yourClass.code && 
            c.day === request.yourClass.day && 
            c.startTime === request.yourClass.startTime
        );
        
        const class2Index = timetableData.findIndex(c => 
            c.code === request.theirClass.code && 
            c.day === request.theirClass.day && 
            c.startTime === request.theirClass.startTime
        );
        
        console.log('Found classes at indices:', class1Index, class2Index);
        
        if (class1Index !== -1 && class2Index !== -1) {
            const tempDay = timetableData[class1Index].day;
            const tempStartTime = timetableData[class1Index].startTime;
            const tempEndTime = timetableData[class1Index].endTime;
            
            timetableData[class1Index].day = timetableData[class2Index].day;
            timetableData[class1Index].startTime = timetableData[class2Index].startTime;
            timetableData[class1Index].endTime = timetableData[class2Index].endTime;
            
            timetableData[class2Index].day = tempDay;
            timetableData[class2Index].startTime = tempStartTime;
            timetableData[class2Index].endTime = tempEndTime;
            
            saveTimetable();
            renderTimetable();
            updateLegend();
            updateStats();
            
            request.status = 'approved';
            console.log('✅ Classes swapped successfully!');
            console.log('Class 1 now:', timetableData[class1Index]);
            console.log('Class 2 now:', timetableData[class2Index]);
        } else {
            console.error('❌ Could not find classes to swap');
            console.log('Looking for:', request.yourClass, request.theirClass);
            alert('❌ Error: Could not find the classes in the timetable.');
            return;
        }
    } else {
        request.status = 'rejected';
        console.log('❌ Swap request rejected');
    }
    
    saveSwapRequests();
    sendSwapResponseEmail(request, approved);
    
    setTimeout(() => {
        alert(approved ? '✅ Swap approved! Timetable updated.' : '❌ Swap rejected.');
        window.location.reload();
    }, 500);
}

function handleSwapResponseFromEmail(swapRequest, approved) {
    console.log('🔄 Processing swap from email:', swapRequest);
    
    if (approved) {
        // Check if both classes exist in the current timetable
        let class1Index = timetableData.findIndex(c => 
            c.code === swapRequest.yourClass.code && 
            c.day === swapRequest.yourClass.day && 
            c.startTime === swapRequest.yourClass.startTime
        );
        
        let class2Index = timetableData.findIndex(c => 
            c.code === swapRequest.theirClass.code && 
            c.day === swapRequest.theirClass.day && 
            c.startTime === swapRequest.theirClass.startTime
        );
        
        // If classes not found, create them from the swap request data
        if (class1Index === -1) {
            console.log('⚠️ Class 1 not found, adding it:', swapRequest.yourClass);
            timetableData.push({
                ...swapRequest.yourClass,
                id: Date.now() + Math.random() // Unique ID
            });
            class1Index = timetableData.length - 1;
        }
        
        if (class2Index === -1) {
            console.log('⚠️ Class 2 not found, adding it:', swapRequest.theirClass);
            timetableData.push({
                ...swapRequest.theirClass,
                id: Date.now() + Math.random() + 1 // Unique ID
            });
            class2Index = timetableData.length - 1;
        }
        
        console.log('Found/Created classes at indices:', class1Index, class2Index);
        
        if (class1Index !== -1 && class2Index !== -1) {
            // Swap the day and time slots
            const tempDay = timetableData[class1Index].day;
            const tempStartTime = timetableData[class1Index].startTime;
            const tempEndTime = timetableData[class1Index].endTime;
            
            timetableData[class1Index].day = timetableData[class2Index].day;
            timetableData[class1Index].startTime = timetableData[class2Index].startTime;
            timetableData[class1Index].endTime = timetableData[class2Index].endTime;
            
            timetableData[class2Index].day = tempDay;
            timetableData[class2Index].startTime = tempStartTime;
            timetableData[class2Index].endTime = tempEndTime;
            
            saveTimetable();
            renderTimetable();
            updateLegend();
            updateStats();
            
            swapRequest.status = 'approved';
            console.log('✅ Classes swapped successfully!');
            console.log('Class 1 now:', timetableData[class1Index]);
            console.log('Class 2 now:', timetableData[class2Index]);
            
            const requestIndex = swapRequests.findIndex(r => r.id === swapRequest.id);
            if (requestIndex !== -1) {
                swapRequests[requestIndex].status = 'approved';
                saveSwapRequests();
            }
            
            sendSwapResponseEmail(swapRequest, true);
            
            setTimeout(() => {
                alert('✅ Swap Approved!\n\n' + 
                      `${swapRequest.yourClass.code} (${swapRequest.yourClass.day}, ${swapRequest.yourClass.startTime})\n` +
                      '↕️\n' +
                      `${swapRequest.theirClass.code} (${swapRequest.theirClass.day}, ${swapRequest.theirClass.startTime})\n\n` +
                      'Timetable has been updated!');
                window.location.reload();
            }, 500);
        }
    } else {
        swapRequest.status = 'rejected';
        
        const requestIndex = swapRequests.findIndex(r => r.id === swapRequest.id);
        if (requestIndex !== -1) {
            swapRequests[requestIndex].status = 'rejected';
            saveSwapRequests();
        }
        
        sendSwapResponseEmail(swapRequest, false);
        
        setTimeout(() => {
            alert('❌ Swap request rejected.');
            window.location.reload();
        }, 500);
    }
}


function updatePendingRequests() {
    const pendingList = document.getElementById('pendingList');
    const pendingCount = document.getElementById('pendingCount');
    
    if (!currentTeacher) {
        pendingList.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 2rem;">Please login to see swap requests</p>';
        pendingCount.textContent = '0';
        return;
    }
    
    const myRequests = swapRequests.filter(r => 
        r.requestedBy.email === currentTeacher.email || 
        r.requestedTo.email === currentTeacher.email
    );
    
    const pendingOnly = myRequests.filter(r => r.status === 'pending');
    pendingCount.textContent = pendingOnly.length;
    
    if (myRequests.length === 0) {
        pendingList.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 2rem;">No swap requests</p>';
        return;
    }
    
    pendingList.innerHTML = myRequests.map(request => {
        const isIncoming = request.requestedTo.email === currentTeacher.email;
        const isPending = request.status === 'pending';
        
        return `
            <div class="request-card ${isIncoming ? 'incoming' : 'outgoing'}">
                <div class="request-header">
                    <div class="request-teacher">
                        ${isIncoming ? 'From' : 'To'}: ${isIncoming ? request.requestedBy.name : request.requestedTo.name}
                    </div>
                    <span class="request-status" style="background: ${
                        request.status === 'approved' ? 'var(--success-color)' :
                        request.status === 'rejected' ? 'var(--danger-color)' :
                        'var(--warning-color)'
                    }">
                        ${request.status.toUpperCase()}
                    </span>
                </div>
                <div class="request-classes">
                    <strong>Your Class:</strong> ${request.yourClass.code}<br>
                    ${request.yourClass.day}, ${request.yourClass.startTime}-${request.yourClass.endTime}<br>
                    <strong>Swap With:</strong> ${request.theirClass.code}<br>
                    ${request.theirClass.day}, ${request.theirClass.startTime}-${request.theirClass.endTime}
                </div>
                <div class="request-reason">
                    <strong>Reason:</strong> ${request.reason}
                </div>
                ${isIncoming && isPending ? `
                    <div class="request-actions">
                        <button class="btn btn-danger btn-sm" onclick="handleSwapResponse(${request.id}, false)">
                            <i class="fas fa-times"></i> Reject
                        </button>
                        <button class="btn btn-success btn-sm" onclick="handleSwapResponse(${request.id}, true)">
                            <i class="fas fa-check"></i> Approve
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
}

function checkURLParams() {
    const params = new URLSearchParams(window.location.search);
    const action = params.get('action');
    const encodedData = params.get('data');
    
    console.log('🔍 Checking URL parameters:', { action, hasData: !!encodedData });
    
    if (action && encodedData) {
        try {
            const swapRequest = JSON.parse(atob(decodeURIComponent(encodedData)));
            console.log('📧 Decoded swap request:', swapRequest);
            
            const existingRequest = swapRequests.find(r => r.id === swapRequest.id);
            if (!existingRequest) {
                swapRequests.push(swapRequest);
                saveSwapRequests();
            }
            
            setTimeout(() => {
                if (action === 'approve') {
                    console.log('✅ Approving swap request from email:', swapRequest.id);
                    handleSwapResponseFromEmail(swapRequest, true);
                } else if (action === 'reject') {
                    console.log('❌ Rejecting swap request from email:', swapRequest.id);
                    handleSwapResponseFromEmail(swapRequest, false);
                }
                
                window.history.replaceState({}, document.title, window.location.pathname);
            }, 1000);
            
        } catch (error) {
            console.error('❌ Failed to decode swap request:', error);
            alert('Invalid swap request link!');
        }
    }
}

// ==================== EXPORT FUNCTION ====================

function exportTimetable() {
    const dataStr = JSON.stringify(timetableData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `timetable-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    console.log('📥 Timetable exported');
}

function resetTimetable() {
    if (confirm('Are you sure you want to reset the timetable to default?')) {
        localStorage.removeItem('timetableData');
        loadTimetable();
        console.log('🔄 Timetable reset to default');
    }
}

// ==================== EVENT LISTENERS ====================

function initEventListeners() {
        // Protected add button
    document.getElementById('addEventBtn').addEventListener('click', () => {
        if (!currentAdmin) {
            alert('🔒 Admin access required!\n\nPlease login as admin to add classes.');
            showAdminLoginModal();
            return;
        }
        openModal();
    });
    document.getElementById('addEventBtn').addEventListener('click', () => openModal());
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('cancelBtn').addEventListener('click', closeModal);
    document.getElementById('deleteBtn').addEventListener('click', deleteClass);
    document.getElementById('eventForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('exportBtn').addEventListener('click', exportTimetable);
    
    // NEW! Sync button - share timetable with others
    document.getElementById('syncBtn').addEventListener('click', () => {
        const timetableDataStr = localStorage.getItem('timetableData');
        if (!timetableDataStr) {
            alert('❌ No timetable data to sync!');
            return;
        }
        
        const shareData = btoa(timetableDataStr);
        const syncLink = `${window.location.origin}${window.location.pathname}?sync=${encodeURIComponent(shareData)}`;
        
        // Copy to clipboard
        navigator.clipboard.writeText(syncLink).then(() => {
            alert('📋 Sync Link Copied!\n\n' +
                  'Share this link with other teachers.\n' +
                  'When they open it, they will see your updated timetable.\n\n' +
                  'The link has been copied to your clipboard.\n\n' +
                  '💡 Tip: Send this link via WhatsApp, Email, or any messaging app.');
        }).catch(() => {
            // Fallback if clipboard doesn't work
            prompt('Copy this sync link and share it:', syncLink);
        });
    });
    
    document.getElementById('eventModal').addEventListener('click', (e) => {
        if (e.target.id === 'eventModal') closeModal();
    });
    
    document.getElementById('keepExistingBtn').addEventListener('click', closeConflictModal);
    
    document.getElementById('replaceBtn').addEventListener('click', () => {
        if (pendingClassInfo) {
            const excludeId = currentEditingClass ? currentEditingClass.id : null;
            const conflicts = checkConflict(
                pendingClassInfo.day,
                pendingClassInfo.startTime,
                pendingClassInfo.endTime,
                excludeId
            );
            
            conflicts.forEach(conflict => {
                const index = timetableData.findIndex(c => c.id === conflict.id);
                if (index !== -1) {
                    timetableData.splice(index, 1);
                    console.log('🗑️ Removed conflicting class:', conflict.code);
                }
            });
            
            saveClass(pendingClassInfo);
            closeConflictModal();
        }
    });
    
    document.getElementById('addBothBtn').addEventListener('click', () => {
        if (pendingClassInfo) {
            console.log('📚 Adding both classes in stacked view');
            saveClass(pendingClassInfo);
            closeConflictModal();
        }
    });
    
    document.querySelectorAll('.nav-btn[data-view]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.nav-btn[data-view]').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
    
    document.getElementById('prevWeek').addEventListener('click', () => {
        console.log('Previous week clicked');
    });
    
    document.getElementById('nextWeek').addEventListener('click', () => {
        console.log('Next week clicked');
    });
}


function initSwapEventListeners() {
    document.getElementById('teacherLoginBtn').addEventListener('click', showLoginModal);
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    document.getElementById('loginModal').addEventListener('click', (e) => {
        if (e.target.id === 'loginModal') {
            document.getElementById('loginModal').classList.remove('active');
        }
    });
    
    document.getElementById('closeSwapModal').addEventListener('click', () => {
        document.getElementById('swapModal').classList.remove('active');
    });
    document.getElementById('cancelSwapBtn').addEventListener('click', () => {
        document.getElementById('swapModal').classList.remove('active');
    });
    document.getElementById('swapForm').addEventListener('submit', handleSwapRequest);
    
    // NOTIFICATION PANEL TOGGLE - Fixed spacing
    document.getElementById('togglePending').addEventListener('click', () => {
        const panel = document.getElementById('pendingPanel');
        panel.classList.toggle('active');
        console.log('🔔 Panel toggled!', panel.classList.contains('active'));
    });
}
// ==================== ADMIN EVENT LISTENERS (ADD HERE!) ====================

function initAdminEventListeners() {
    const adminLoginBtn = document.getElementById('adminLoginBtn');
    const adminLoginForm = document.getElementById('adminLoginForm');
    const closeAdminBtn = document.getElementById('closeAdminLoginModal');
    const adminModal = document.getElementById('adminLoginModal');
    
    if (adminLoginBtn) {
        adminLoginBtn.addEventListener('click', showAdminLoginModal);
    }
    
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', handleAdminLogin);
    }
    
    if (closeAdminBtn) {
        closeAdminBtn.addEventListener('click', () => {
            adminModal.classList.remove('active');
        });
    }
    
    if (adminModal) {
        adminModal.addEventListener('click', (e) => {
            if (e.target.id === 'adminLoginModal') {
                adminModal.classList.remove('active');
            }
        });
    }
}

window.handleSwapResponse = handleSwapResponse;
window.resetTimetable = resetTimetable;


