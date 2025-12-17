// Initial Data (Used if nothing is in LocalStorage)
const initialData = {
    projects: [
        { id: 1, name: "Skyline Apartments", location: "Downtown", progress: 75, status: "Active", budget: "$1.2M" },
        { id: 2, name: "Westside Mall", location: "West Avenue", progress: 30, status: "Delayed", budget: "$3.5M" },
        { id: 3, name: "City Bridge Repair", location: "River Rd", progress: 90, status: "Active", budget: "$500k" }
    ],
    workers: [
        { id: 101, name: "John Doe", role: "Foreman", status: "On Site", site: "Skyline Apts" },
        { id: 102, name: "Sarah Smith", role: "Electrician", status: "On Site", site: "Westside Mall" },
        { id: 103, name: "Mike Johnson", role: "Crane Op", status: "On Leave", site: "-" },
        { id: 104, name: "Emily Davis", role: "Safety Officer", status: "On Site", site: "City Bridge" }
    ],
    reports: [
        { id: 1, title: "Weekly Safety Audit", date: "2023-10-24", type: "Safety", status: "Approved" },
        { id: 2, title: "Material Cost Analysis", date: "2023-10-23", type: "Financial", status: "Review" },
        { id: 3, title: "Site B Incident Log", date: "2023-10-20", type: "Incident", status: "Closed" }
    ]
};

// Load or Initialize Data
function getDB() {
    const db = localStorage.getItem('const_db');
    return db ? JSON.parse(db) : initialData;
}

function saveDB(data) {
    localStorage.setItem('const_db', JSON.stringify(data));
}

// Shared Sidebar Rendering
function renderSidebar(activePage) {
    document.getElementById('sidebar-slot').innerHTML = `
        <div class="sidebar">
            <div class="brand">🏗️ BuildTrack</div>
            <div class="nav-links">
                <a href="index.html" class="${activePage === 'overview' ? 'active' : ''}"><span>📊</span> Overview</a>
                <a href="projects.html" class="${activePage === 'projects' ? 'active' : ''}"><span>🏢</span> Projects</a>
                <a href="tasks.html" class="${activePage === 'tasks' ? 'active' : ''}"><span>✅</span> Tasks</a>
                <a href="workers.html" class="${activePage === 'workers' ? 'active' : ''}"><span>👷</span> Workers</a>
                <a href="reports.html" class="${activePage === 'reports' ? 'active' : ''}"><span>📑</span> Reports</a>
            </div>
            <div class="user-profile">
                <div class="avatar">SM</div>
                <div>
                    <div style="font-weight:600; font-size:14px;">Site Manager</div>
                    <div style="font-size:12px; color:#94a3b8;">Admin Access</div>
                </div>
            </div>
        </div>
    `;
}