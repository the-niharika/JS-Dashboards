// --- Dropdown toggle ---
function toggleDropdown(id) {
    document.querySelectorAll('.dropdown').forEach(drop => {
        if (drop.id !== id) drop.style.display = 'none';
    });
    const dropdown = document.getElementById(id);
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

// --- Sidebar Activation ---
function activateSidebarItem(contentId) {
    document.querySelectorAll('.nav li').forEach(item => item.classList.remove('active'));
    const activeItem = document.querySelector(`.nav li[data-content="${contentId}"]`);
    if (activeItem) activeItem.classList.add('active');
}

// --- Initial Load ---
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav li').forEach(item => {
        item.addEventListener('click', () => {
            const contentToLoad = item.dataset.content;
            showContent(contentToLoad);
            activateSidebarItem(contentToLoad);
        });
    });
    showContent('home');
    activateSidebarItem('home');
});

// --- Main Content Rendering ---
function showContent(section) {
    const contentArea = document.getElementById("content-area");
    contentArea.innerHTML = "";

    if (section === 'home') {
        contentArea.innerHTML = `
            <div class="cards-container">
                <div class="card"><i class="fa fa-users icon"></i><h3>Total Employees</h3><p>150</p></div>
                <div class="card"><i class="fa fa-project-diagram icon"></i><h3>Active Projects</h3><p>12</p></div>
                <div class="card"><i class="fa fa-tasks icon"></i><h3>Pending Requests</h3><p>5</p></div>
                <div class="card"><i class="fa fa-calendar-check icon"></i><h3>Today's Attendance</h3><p>143 Present</p></div>
            </div>
            <div class="table-container">
                <h3>Department Summary</h3>
                <table>
                    <thead><tr><th>Department</th><th>Employees</th></tr></thead>
                    <tbody>
                        <tr><td>HR</td><td>30</td></tr>
                        <tr><td>Development</td><td>70</td></tr>
                        <tr><td>Support</td><td>50</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="charts-row">
                <div class="chart-container"><canvas id="homePieChart"></canvas></div>
                <div class="chart-container"><canvas id="homeLineChart"></canvas></div>
            </div>
        `;
        setTimeout(renderHomeCharts, 100);
    }

    else if (section === 'dashboard') {
        contentArea.innerHTML = `
            <div class="cards-container">
                <div class="card"><i class="fa fa-percent icon"></i><h3>Project Completion</h3><p>78%</p></div>
                <div class="card"><i class="fa fa-exclamation-triangle icon"></i><h3>Open Issues</h3><p>14</p></div>
                <div class="card"><i class="fa fa-calendar icon"></i><h3>Upcoming Deadlines</h3><p>3 Projects</p></div>
            </div>
            <div class="charts-row">
                <div class="chart-container"><canvas id="projectPieChart"></canvas></div>
                <div class="chart-container"><canvas id="projectBarChart"></canvas></div>
            </div>
            <div class="table-container">
                <h3>Recent Project Status</h3>
                <table>
                    <thead><tr><th>Project</th><th>Status</th><th>Due Date</th></tr></thead>
                    <tbody>
                        <tr><td>HR Automation</td><td>Ongoing</td><td>2025-07-15</td></tr>
                        <tr><td>Payroll Update</td><td>Completed</td><td>2025-06-10</td></tr>
                        <tr><td>CRM Migration</td><td>Pending</td><td>2025-08-01</td></tr>
                    </tbody>
                </table>
            </div>
        `;
        setTimeout(renderDashboardCharts, 100);
    }

    else if (section === 'settings') {
        contentArea.innerHTML = `
            <div class="cards-container">
                <div class="card"><i class="fa fa-user-cog icon"></i><h3>Profile Settings</h3><p>Update personal info</p></div>
                <div class="card"><i class="fa fa-tools icon"></i><h3>System Settings</h3><p>Manage system configuration</p></div>
            </div>
            <div class="table-container">
                <h3>System Configuration</h3>
                <table>
                    <thead><tr><th>Setting</th><th>Value</th></tr></thead>
                    <tbody>
                        <tr><td>Timezone</td><td>IST (+5:30)</td></tr>
                        <tr><td>Backup Schedule</td><td>Daily - 2:00 AM</td></tr>
                        <tr><td>Email Server</td><td>smtp.hrms.com</td></tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    else if (section === 'logout') {
        contentArea.innerHTML = `<div class="logout-message"><h2>Logging Out...</h2><p>Thank you for using Astrolite HRMS Dashboard.</p></div>`;
    }

    else if (section === 'reports') {
        renderReportsForm();
    }
}

// --- Home Charts ---
function renderHomeCharts() {
    const pieCtx = document.getElementById('homePieChart').getContext('2d');
    new Chart(pieCtx, {
        type: 'pie',
        data: {
            labels: ['HR', 'Development', 'Support'],
            datasets: [{
                data: [30, 70, 50],
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            plugins: { title: { display: true, text: 'Department Distribution' }, legend: { position: 'bottom' } }
        }
    });

    const lineCtx = document.getElementById('homeLineChart').getContext('2d');
    new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Hiring Trend',
                data: [5, 8, 12, 9, 15, 11],
                backgroundColor: 'rgba(54,162,235,0.2)',
                borderColor: '#36A2EB',
                tension: 0.3
            }]
        },
        options: {
            plugins: { title: { display: true, text: 'Monthly Hiring' }, legend: { position: 'bottom' } }
        }
    });
}

// --- Dashboard Charts ---
function renderDashboardCharts() {
    const pieCtx = document.getElementById('projectPieChart').getContext('2d');
    new Chart(pieCtx, {
        type: 'doughnut',
        data: {
            labels: ['Completed', 'Ongoing', 'Pending'],
            datasets: [{
                data: [60, 30, 10],
                backgroundColor: ['#4caf50', '#ff9800', '#f44336'],
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            plugins: { title: { display: true, text: 'Project Status Distribution' }, legend: { position: 'bottom' } }
        }
    });

    const barCtx = document.getElementById('projectBarChart').getContext('2d');
    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: ['HR Automation', 'Payroll', 'CRM', 'Backend'],
            datasets: [{
                label: 'Progress %',
                data: [90, 80, 75, 85],
                backgroundColor: '#42A5F5',
                borderColor: '#1E88E5',
                borderWidth: 1
            }]
        },
        options: {
            plugins: { title: { display: true, text: 'Project Progress Overview' }, legend: { display: false } },
            scales: { y: { beginAtZero: true, max: 100 } }
        }
    });
}

// --- Reports Section ---
// --- Complete Employee Reports Data ---
const empData = {
    "ATS0123": {
        name: "Sindhuja",
        weeks: {
            "2025-W25": [
                { date: "2025-06-16", attendance:"Present", task: "Project A", performance: "Excellent", time: "8h", completed: "Yes", rating: "5⭐" },
                { date: "2025-06-17", attendance:"Present", task: "React Dashboard", performance: "Good", time: "6h", completed: "Yes", rating: "4⭐" },
                { date: "2025-06-18", attendance:"Present", task: "React Layout", performance: "Very Good", time: "7h", completed: "Yes", rating: "4.5⭐" },
                { date: "2025-06-19", attendance:"Present", task: "CRM Dashboard", performance: "Good", time: "5h", completed: "Yes", rating: "4⭐" },
                { date: "2025-06-20", attendance:"Present", task: "Dairy Layout", performance: "Excellent", time: "9h", completed: "Yes", rating: "5⭐" }
            ]
        }
    },
    "ATS0456": {
        name: "Niharika",
        weeks: {
            "2025-W25": [
                { date: "2025-06-16", attendance:"Present", task: "Training", performance: "Good", time: "6h", completed: "Yes", rating: "4⭐" },
                { date: "2025-06-17", attendance:"Absent", task: "-", performance: "-", time: "-", completed: "-", rating: "-" },
                { date: "2025-06-18", attendance:"Present", task: "Support Tickets", performance: "Very Good", time: "8h", completed: "Yes", rating: "4.5⭐" },
                { date: "2025-06-19", attendance:"Present",task: "Database Cleanup", performance: "Excellent", time: "7h", completed: "Yes", rating: "5⭐" },
                { date: "2025-06-20", attendance:"Present", task: "Testing", performance: "Good", time: "5h", completed: "Yes", rating: "4⭐" }
            ]
        }
    },
    "ATS0789": {
        name: "Sreeja",
        weeks: {
            "2025-W25": [
                { date: "2025-06-16", attendance:"Present", task: "API Development", performance: "Very Good", time: "9h", completed: "Yes", rating: "4.5⭐" },
                { date: "2025-06-17", attendance:"Present", task: "Code Review", performance: "Excellent", time: "8h", completed: "Yes", rating: "5⭐" },
                { date: "2025-06-18", attendance:"Present", task: "Bug Fixing", performance: "Good", time: "7h", completed: "Yes", rating: "4⭐" },
                { date: "2025-06-19", attendance:"Absent", task: "-", performance: "-", time: "-", completed: "-", rating: "-" },
                { date: "2025-06-20", attendance:"Present", task: "Release Prep", performance: "Excellent", time: "9h", completed: "Yes", rating: "5⭐" }
            ]
        }
    }
};

function renderReportsForm() {
    const contentArea = document.getElementById("content-area");
    contentArea.innerHTML = `
        <form id="reportForm">
            <label>Emp ID:</label>
            <select id="empSelect" onchange="updateName()">
                <option value="">Select</option>
                ${Object.keys(empData).map(id => `<option value="${id}">${id}</option>`).join('')}
            </select>
            <label>Emp Name:</label>
            <input type="text" id="empName" readonly placeholder="Name">
            <label>Custom Calendar:</label>
            <input type="week" id="weekSelect" onchange="loadReport()">
        </form>
        <br>
        <div id="reportResult">
        <h3>Please select Employee ID and Week to load report.</h3>
        </div>
    `;
}

function updateName() {
    const empId = document.getElementById("empSelect").value;
    document.getElementById("empName").value = empId ? empData[empId].name : "";
}

function loadReport() {
    const empId = document.getElementById("empSelect").value;
    const week = document.getElementById("weekSelect").value;
    const result = document.getElementById("reportResult");
    if (empId && week) {
        const data = empData[empId]?.weeks?.[week];
        if (data) {
            let table = `<h2>Performance Report: ${empId} - ${empData[empId].name}</h2><table><thead><tr><th>Date</th><th>Attendance</th><th>Task</th><th>Performance</th><th>Time</th><th>Completed</th><th>Rating</th></tr></thead><tbody>`;
            data.forEach(row => {
                table += `<tr><td>${row.date}</td><td>${row.attendance}</td><td>${row.task}</td><td>${row.performance}</td><td>${row.time}</td><td>${row.completed}</td><td>${row.rating}</td></tr>`;
            });
            table += '</tbody></table>';
            result.innerHTML = table;
        } else {
            result.innerHTML = `<h3>No data available.</h3>`;
        }
    } else {
        result.innerHTML = `<h3>Please select Employee ID and Week.</h3>`;
    }
}
