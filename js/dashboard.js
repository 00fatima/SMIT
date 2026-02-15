import { renderLostFound } from './lost-found.js';
import { renderComplaints } from './complaints.js'; // Naya import

const viewport = document.getElementById('dynamic-content');
const navItems = document.querySelectorAll('.nav-item');
const viewTitle = document.getElementById('view-title');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        
        const target = item.getAttribute('data-target');
        loadView(target);
    });
});

function loadView(view) {
    viewport.innerHTML = '';
    
    if (view === 'home') {
        viewTitle.innerText = "Dashboard Overview";
        viewport.innerHTML = `
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="icon-circle blue"><i class="fa-solid fa-file-invoice"></i></div>
                    <div><p>Total Reports</p><h3>128</h3></div>
                </div>
                <div class="stat-card">
                    <div class="icon-circle red" style="background:#fff5f5; color:#e53e3e;"><i class="fa-solid fa-circle-exclamation"></i></div>
                    <div><p>Active Complaints</p><h3>5</h3></div>
                </div>
                <div class="stat-card">
                    <div class="icon-circle green" style="background:#f0fff4; color:#38a169;"><i class="fa-solid fa-check-double"></i></div>
                    <div><p>Items Matched</p><h3>12</h3></div>
                </div>
                <div class="stat-card">
                    <div class="icon-circle orange" style="background:#fffaf0; color:#ed8936;"><i class="fa-solid fa-calendar-check"></i></div>
                    <div><p>Events Registered</p><h3>8</h3></div>
                </div>
            </div>
        `;
    } else if (view === 'lost-found') {
        viewTitle.innerText = "Lost & Found Reports";
        renderLostFound(viewport);
    } else if (view === 'complaints') {
        viewTitle.innerText = "Submit Complaint";
        renderComplaints(viewport); // Ab ye blank nahi hoga
    }
}

// Modal closing logic (Global)
const closeModalBtn = document.getElementById('close-modal');
if(closeModalBtn) {
    closeModalBtn.onclick = () => {
        document.getElementById('modal-overlay').style.display = 'none';
    };
}

// Default view on load
loadView('home');