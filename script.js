// --- 1. DATA MODEL (Simulating a Database with LocalStorage) ---
const defaultProjects = [
  { id:1, name:"North Ridge Apartment", location:"Zone A", progress: 65, status:"On Track", manager:"R. Sharma" },
  { id:2, name:"Sunset Mall", location:"Sector 12", progress: 42, status:"Delayed", manager:"P. Mehta" },
  { id:3, name:"Riverfront Villas", location:"Sector 5", progress: 85, status:"On Track", manager:"A. Fernandes" }
];

const defaultTasks = [
  { id:1, title:"Pour foundation - Block A", projectId:1, due:"2025-11-21", done:false },
  { id:2, title:"Install scaffolding - Mall", projectId:2, due:"2025-11-22", done:false },
  { id:3, title:"Electrical rough-in - Villas", projectId:3, due:"2025-11-23", done:true },
  { id:4, title:"Quality check - Block B", projectId:1, due:"2025-11-21", done:false }
];

// Load from LocalStorage or use Defaults
let projects = JSON.parse(localStorage.getItem('bt_projects')) || defaultProjects;
let tasks = JSON.parse(localStorage.getItem('bt_tasks')) || defaultTasks;

function saveData() {
  localStorage.setItem('bt_projects', JSON.stringify(projects));
  localStorage.setItem('bt_tasks', JSON.stringify(tasks));
}

// --- 2. SHARED LAYOUT (Sidebar) ---
function renderSidebar(activePage) {
  const sidebar = document.getElementById('sidebar-container');
  if(!sidebar) return;

  sidebar.innerHTML = `
    <div class="brand">🏗️ BuildTrack</div>
    <div class="muted" style="margin-top:-10px; margin-bottom:15px;">Construction Dashboard</div>
    <nav class="nav">
      <a href="index.html" class="${activePage === 'index' ? 'active' : ''}">Overview</a>
      <a href="projects.html" class="${activePage === 'projects' ? 'active' : ''}">Projects</a>
      <a href="tasks.html" class="${activePage === 'tasks' ? 'active' : ''}">Tasks</a>
      <a href="#" class="${activePage === 'workers' ? 'active' : ''}">Workers</a>
      <a href="#" class="${activePage === 'reports' ? 'active' : ''}">Reports</a>
    </nav>
    <div style="margin-top:auto;">
      <div class="muted">Logged in as</div>
      <div><strong>Site Manager</strong></div>
    </div>
  `;
}

// --- 3. UTILITY FUNCTIONS ---
function renderProjectsTable(tableId, filterText = "") {
  const tbody = document.querySelector(`#${tableId} tbody`);
  if(!tbody) return;
  tbody.innerHTML = "";
  
  const f = filterText.toLowerCase();
  
  projects.forEach(p => {
    if(f && !p.name.toLowerCase().includes(f) && !p.location.toLowerCase().includes(f)) return;
    
    const tr = document.createElement("tr");
    const statusClass = p.status.toLowerCase().includes("del") ? "red" : (p.progress > 80 ? "green" : "yellow");
    
    tr.innerHTML = `
      <td><strong>${p.name}</strong><div class="muted">ID: ${p.id}</div></td>
      <td>${p.location}</td>
      <td>
        <div class="progress"><span style="width:${p.progress}%"></span></div>
        <div class="muted">${p.progress}%</div>
      </td>
      <td><span class="status ${statusClass}">${p.status}</span></td>
      <td>${p.manager}</td>
    `;
    tbody.appendChild(tr);
  });
}

function renderKPIs() {
  const kpiP = document.getElementById('kpiProjects');
  const kpiT = document.getElementById('kpiTasks');
  if(kpiP) kpiP.textContent = projects.length;
  if(kpiT) kpiT.textContent = tasks.filter(t => !t.done).length;
}

// --- 4. PAGE SPECIFIC INITIALIZATION ---

// Call this in index.html
function initDashboard() {
  renderSidebar('index');
  renderKPIs();
  renderProjectsTable('projectsTable');
  
  // Draw Chart
  const canvas = document.getElementById("progressChart");
  if(canvas) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = "#fff"; ctx.fillRect(0,0,w,h);
    
    projects.forEach((p, i) => {
      if(i > 4) return; // limit bars
      const barH = (p.progress / 100) * (h - 40);
      const x = 20 + i * 60;
      ctx.fillStyle = "#0b69a3";
      ctx.fillRect(x, h - barH - 20, 40, barH);
      ctx.fillStyle = "#333";
      ctx.font = "10px Arial";
      ctx.fillText(p.name.substring(0,6)+"..", x, h-5);
    });
  }
}

// Call this in projects.html
function initProjectsPage() {
  renderSidebar('projects');
  renderProjectsTable('projectsTableFull');

  // Add Project Logic
  const addBtn = document.getElementById('addProjectBtn');
  if(addBtn) {
    addBtn.addEventListener('click', () => {
      const newId = projects.length + 1;
      projects.push({ 
        id: newId, 
        name: "New Project " + newId, 
        location: "Pending", 
        progress: 0, 
        status: "Planned", 
        manager: "You" 
      });
      saveData(); // Save to local storage
      renderProjectsTable('projectsTableFull');
    });
  }
}

// Call this in tasks.html
function initTasksPage() {
  renderSidebar('tasks');
  const list = document.getElementById('allTasksList');
  list.innerHTML = "";
  
  tasks.forEach(t => {
    const div = document.createElement('div');
    div.className = "task card";
    div.innerHTML = `
      <div class="meta">
        <strong>${t.title}</strong>
        <span class="muted">Due: ${t.due}</span>
      </div>
      <input type="checkbox" ${t.done ? "checked" : ""} disabled />
    `;
    list.appendChild(div);
  });
}