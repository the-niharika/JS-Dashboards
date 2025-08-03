document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');
    const chartInstances = {};

    function switchTab(tabId) {
        navItems.forEach(item => item.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        document.querySelector(`.nav-item[data-tab="${tabId}"]`).classList.add('active');
        document.getElementById(tabId).classList.add('active');

        for (const chartKey in chartInstances) {
            if (chartInstances[chartKey]) {
                chartInstances[chartKey].destroy();
                chartInstances[chartKey] = null;
            }
        }

        if (tabId === 'home') renderHomeCharts();
        if (tabId === 'sales') renderSalesCharts();
        if (tabId === 'inventory') renderInventoryCharts();
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tabId = item.dataset.tab;
            switchTab(tabId);
        });
    });

    document.querySelectorAll('.icon').forEach(icon => {
        icon.addEventListener('click', (e) => {
            e.stopPropagation();
            document.querySelectorAll('.dropdown-content.show').forEach(drop => {
                if (drop !== icon.querySelector('.dropdown-content')) {
                    drop.classList.remove('show');
                }
            });
            icon.querySelector('.dropdown-content').classList.toggle('show');
        });
    });

    document.body.addEventListener('click', () => {
        document.querySelectorAll('.dropdown-content').forEach(drop => {
            drop.classList.remove('show');
        });
    });

    function createChartContainer(parentId, title, canvasId) {
        const parent = document.getElementById(parentId);
        const wrapper = parent.querySelector('.charts-wrapper > div');

        const container = document.createElement('div');
        container.style.background = '#ffffff';
        container.style.padding = '25px';
        container.style.borderRadius = '15px';
        container.style.boxShadow = '0 5px 12px rgba(0,0,0,0.1)';
        container.style.border = '2px solid #ddd';
        container.style.flex = '1';
        container.style.minWidth = '450px';
        container.style.maxWidth = '48%';
        container.style.height = '350px';
        container.style.display = 'flex';
        container.style.flexDirection = 'column';
        container.style.justifyContent = 'center';
        container.style.alignItems = 'center';
        container.style.margin = '10px';

        const header = document.createElement('h3');
        header.innerText = title;
        header.style.textAlign = 'center';
        header.style.marginBottom = '15px';
        header.style.color = '#5C258D';
        header.style.fontSize = '1.3rem';

        const canvas = document.createElement('canvas');
        canvas.id = canvasId;
        canvas.style.flex = '1';
        canvas.style.width = '100%';
        canvas.style.height = '100%';

        container.appendChild(header);
        container.appendChild(canvas);
        wrapper.appendChild(container);
    }

    function renderHomeCharts() {
        const wrapper = document.getElementById('home').querySelector('.charts-wrapper');
        wrapper.innerHTML = '<div style="display:flex; justify-content:center; gap:20px; flex-wrap:wrap"></div>';

        createChartContainer('home', 'Revenue Trend (Bar Chart)', 'homeBarChart');
        createChartContainer('home', 'Profit vs Expenses (Doughnut)', 'homePieChart');

        const ctxBar = document.getElementById('homeBarChart');
        chartInstances.homeBarChart = new Chart(ctxBar, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [{
                    label: 'Revenue ($K)',
                    data: [200, 250, 300, 350, 400, 420, 380],
                    backgroundColor: '#4CAF50',
                    borderColor: '#388E3C',
                    borderWidth: 2,
                    borderRadius: 8,
                    barThickness: 40
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { 
                    y: { beginAtZero: true },
                    x: { grid: { display: false } }
                }
            }
        });

        const ctxPie = document.getElementById('homePieChart');
        chartInstances.homePieChart = new Chart(ctxPie, {
            type: 'doughnut',
            data: {
                labels: ['Profit', 'Expenses', 'Tax'],
                datasets: [{
                    data: [110, 250, 40],
                    backgroundColor: ['#4CAF50', '#FF9800', '#F44336'],
                    borderColor: ['#388E3C', '#EF6C00', '#C62828'],
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '65%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { font: { size: 13 } }
                    }
                }
            }
        });
    }

    function renderSalesCharts() {
        const wrapper = document.getElementById('sales').querySelector('.charts-wrapper');
        wrapper.innerHTML = '<div style="display:flex; justify-content:center; gap:20px; flex-wrap:wrap"></div>';

        createChartContainer('sales', 'Regional Sales Analysis', 'salesBarChart');
        createChartContainer('sales', 'Quarterly Sales Growth', 'salesLineChart');

        const ctxBar = document.getElementById('salesBarChart');
        chartInstances.salesBarChart = new Chart(ctxBar, {
            type: 'bar',
            data: {
                labels: ['North', 'South', 'East', 'West', 'Central'],
                datasets: [{
                    label: 'Units Sold',
                    data: [550, 430, 610, 480, 300],
                    backgroundColor: '#2196F3',
                    borderColor: '#1565C0',
                    borderWidth: 2,
                    borderRadius: 8,
                    barThickness: 40
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { 
                    y: { beginAtZero: true },
                    x: { grid: { display: false } }
                }
            }
        });

        const ctxLine = document.getElementById('salesLineChart');
        chartInstances.salesLineChart = new Chart(ctxLine, {
            type: 'line',
            data: {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                datasets: [{
                    label: 'Sales ($K)',
                    data: [120, 180, 240, 300],
                    borderColor: '#FF9800',
                    backgroundColor: 'rgba(255, 152, 0, 0.2)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#FF9800',
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: true, position: 'bottom' } },
                scales: { 
                    y: { beginAtZero: true },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    function renderInventoryCharts() {
        const wrapper = document.getElementById('inventory').querySelector('.charts-wrapper');
        wrapper.innerHTML = '<div style="display:flex; justify-content:center; gap:20px; flex-wrap:wrap"></div>';

        createChartContainer('inventory', 'Stock Levels Over Time', 'inventoryCurveChart');
        createChartContainer('inventory', 'Category Stock Distribution', 'inventoryBarChart');

        const ctxLine = document.getElementById('inventoryCurveChart');
        chartInstances.inventoryCurveChart = new Chart(ctxLine, {
            type: 'line',
            data: {
                labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
                datasets: [{
                    label: 'Stock Units',
                    data: [900, 850, 950, 1200, 1100, 1050],
                    borderColor: '#FF5722',
                    backgroundColor: 'rgba(255, 87, 34, 0.2)',
                    fill: true,
                    tension: 0.5,
                    pointBackgroundColor: '#FF5722',
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: true, position: 'bottom' } },
                scales: { 
                    y: { beginAtZero: true },
                    x: { grid: { display: false } }
                }
            }
        });

        const ctxBar = document.getElementById('inventoryBarChart');
        chartInstances.inventoryBarChart = new Chart(ctxBar, {
            type: 'bar',
            data: {
                labels: ['Electronics', 'Furniture', 'Accessories', 'Hardware', 'Software'],
                datasets: [{
                    label: 'Units',
                    data: [300, 150, 90, 600, 60],
                    backgroundColor: ['#3f51b5', '#2196F3', '#FFC107', '#4CAF50', '#F44336'],
                    borderColor: ['#1A237E', '#0D47A1', '#FFA000', '#2E7D32', '#B71C1C'],
                    borderWidth: 2,
                    borderRadius: 8,
                    barThickness: 40
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { 
                    y: { beginAtZero: true },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    switchTab('home');
});
