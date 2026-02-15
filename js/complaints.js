export function renderComplaints(container) {
    container.innerHTML = `
        <div class="content-card">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:25px;">
                <img src="https://img.icons8.com/color/48/000000/complain.png" width="24"/>
                <h3 style="font-size:1.1rem;">Submit Complaint</h3>
            </div>
            
            <form id="complaint-form">
                <div style="margin-bottom:20px;">
                    <label style="display:block; margin-bottom:8px; font-weight:500;">Complaint Title</label>
                    <input type="text" id="comp-title" placeholder="Enter title" style="width:100%; padding:12px; border:1px solid #e2e8f0; border-radius:8px;" required>
                </div>

                <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:20px;">
                    <div>
                        <label style="display:block; margin-bottom:8px; font-weight:500;">Category</label>
                        <select id="comp-cat" style="width:100%; padding:12px; border:1px solid #e2e8f0; border-radius:8px;">
                            <option>Facilities</option>
                            <option>IT Support</option>
                            <option>Security</option>
                        </select>
                    </div>
                    <div>
                        <label style="display:block; margin-bottom:8px; font-weight:500;">Location</label>
                        <input type="text" id="comp-loc" placeholder="e.g. Lab 3" style="width:100%; padding:12px; border:1px solid #e2e8f0; border-radius:8px;" required>
                    </div>
                </div>

                <div style="margin-bottom:20px;">
                    <label style="display:block; margin-bottom:8px; font-weight:500;">Description</label>
                    <textarea id="comp-desc" rows="3" placeholder="Describe the issue..." style="width:100%; padding:12px; border:1px solid #e2e8f0; border-radius:8px;"></textarea>
                </div>

                <div style="margin-bottom:25px;">
                    <label style="display:block; margin-bottom:10px; font-weight:500;"><i class="fa-solid fa-bolt"></i> Urgency</label>
                    <div class="urgency-grid">
                        <label class="urgency-pill low"><input type="radio" name="urgency" value="Low" checked> <i class="fa-solid fa-circle"></i> Low</label>
                        <label class="urgency-pill med"><input type="radio" name="urgency" value="Medium"> <i class="fa-solid fa-circle"></i> Medium</label>
                        <label class="urgency-pill high"><input type="radio" name="urgency" value="High"> <i class="fa-solid fa-circle"></i> High</label>
                    </div>
                </div>

                <button type="submit" style="width:100%; padding:14px; background:#3182ce; color:white; border:none; border-radius:8px; font-weight:600; cursor:pointer;">Submit Complaint</button>
            </form>

            <div class="table-container">
                <div style="display:flex; justify-content:space-between; margin-bottom:15px;">
                    <h4 style="font-size:1rem;">My Complaints</h4>
                    <span style="font-size:0.8rem; color:#7f8c8d;">Status: All | Category: All</span>
                </div>
                <table class="modern-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Complaints</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="complaints-tbody">
                        </tbody>
                </table>
            </div>
        </div>
    `;

    loadTable();

    document.getElementById('complaint-form').onsubmit = (e) => {
        e.preventDefault();
        const newComp = {
            id: '505',
            title: document.getElementById('comp-title').value,
            location: document.getElementById('comp-loc').value,
            status: 'Pending'
        };
        alert("Saving to Firestore collection: lost_found_items...");
        loadTable(newComp);
        e.target.reset();
    };
}

function loadTable(newRow = null) {
    const tbody = document.getElementById('complaints-tbody');
    let data = [
        {id: '503', title: 'Wi-Fi Not Working', location: 'Dir Neant', status: 'Pending'},
        {id: '504', title: 'Leaky Pipe', location: 'City Park', status: 'Resolved'}
    ];
    if(newRow) data.unshift(newRow);

    tbody.innerHTML = data.map(item => `
        <tr>
            <td style="color:#718096;">${item.id}</td>
            <td><strong>${item.title}</strong></td>
            <td style="color:#718096;"><i class="fa-solid fa-location-dot" style="font-size:0.8rem;"></i> ${item.location}</td>
            <td><span class="status-pill ${item.status.toLowerCase()}">${item.status}</span></td>
            <td><i class="fa-solid fa-ellipsis-h" style="color:#cbd5e0; cursor:pointer;"></i></td>
        </tr>
    `).join('');
}