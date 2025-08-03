document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('.sidebar');
    const companyLogo = document.querySelector('.company-logo');
    const companyName = document.querySelector('.company-name');
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const sidebarTextElements = document.querySelectorAll('.sidebar-nav .text, .company-name');

    const mainContentWrapper = document.getElementById('main-content-wrapper');
    const contentSections = document.querySelectorAll('.content-section');

    let operationalAnalyticsChart;
    let resourceAllocationChart;

    const setSidebarState = (isCollapsed) => {
        if (isCollapsed) {
            sidebar.classList.add('collapsed');
            if (companyLogo) companyLogo.style.marginRight = '0';
            sidebarTextElements.forEach(el => {
                el.style.opacity = '0';
                el.style.width = '0';
                el.style.pointerEvents = 'none';
            });
        } else {
            sidebar.classList.remove('collapsed');
            if (companyLogo) companyLogo.style.marginRight = '15px';
            sidebarTextElements.forEach(el => {
                el.style.opacity = '1';
                el.style.width = 'auto';
                el.style.pointerEvents = 'auto';
            });
        }
    };

    const handleInitialSidebarState = () => {
        if (window.innerWidth <= 768) {
            setSidebarState(true);
        } else {
            setSidebarState(false);
        }
    };

    window.addEventListener('resize', handleInitialSidebarState);
    handleInitialSidebarState();

    const showSection = (sectionId) => {
        const currentActiveSection = document.querySelector('.content-section.active');
        const targetSection = document.getElementById(sectionId);

        if (!targetSection || currentActiveSection === targetSection) {
            return;
        }

        if (currentActiveSection) {
            currentActiveSection.style.opacity = 0;
            currentActiveSection.style.transform = 'translateY(10px)';
            currentActiveSection.addEventListener('transitionend', function handler() {
                currentActiveSection.style.display = 'none';
                currentActiveSection.removeEventListener('transitionend', handler);
            }, { once: true });
        }

        setTimeout(() => {
            contentSections.forEach(section => section.classList.remove('active'));
            targetSection.classList.add('active');
            targetSection.style.display = 'block';
            targetSection.offsetWidth;
            targetSection.style.opacity = 1;
            targetSection.style.transform = 'translateY(0)';

            // Sync sidebar nav highlight
            document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
                if (link.dataset.section === sectionId) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });

            if (sectionId === 'home' || sectionId === 'dashboard') {
                if (operationalAnalyticsChart) operationalAnalyticsChart.update();
                if (resourceAllocationChart) resourceAllocationChart.update();
            }
        }, currentActiveSection ? 100 : 0);
    };

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.dataset.section;
            if (sectionId === 'logout') {
                alert('Initiating secure logout...');
            } else {
                showSection(sectionId);
                console.log(`${link.querySelector('.text').textContent} section activated!`);
            }
        });
    });

    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            if (document.body.classList.contains('light-mode')) {
                localStorage.setItem('theme', 'light');
            } else {
                localStorage.setItem('theme', 'dark');
            }
            updateChartColors();
        });

        const savedTheme = localStorage.getItem('theme');
        if (savedTheme && savedTheme === 'light') {
            document.body.classList.add('light-mode');
        }
    }

    document.querySelector('.search-btn').addEventListener('click', () => {
        alert('Search function triggered!');
    });

    document.querySelector('.header-icon i.fa-globe').closest('button').addEventListener('click', () => {
        alert('Language selection popup!');
    });

    document.querySelector('.header-icon i.fa-bell').closest('button').addEventListener('click', () => {
        alert('Notifications panel opening!');
    });

    document.querySelector('.user-info').addEventListener('click', () => {
        alert('User profile menu opening!');
    });

    const hexToRgba = (hex, alpha) => {
        if (!hex || hex.length !== 7 || hex[0] !== '#') {
            console.warn("Invalid hex color provided:", hex);
            return `rgba(0,0,0,${alpha})`;
        }
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    const getCssVar = (name) => {
        const value = getComputedStyle(document.body).getPropertyValue(name).trim();
        return value || '#000000';
    };

    const initCharts = () => {
        const ctx1 = document.getElementById('operationalAnalyticsChart');
        if (ctx1) {
            operationalAnalyticsChart = new Chart(ctx1, {
                type: 'bar',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                    datasets: [{
                        label: 'Data Throughput',
                        data: [65, 59, 80, 81, 56, 55, 40],
                        backgroundColor: hexToRgba(getCssVar('--primary-accent'), 0.8),
                        borderColor: getCssVar('--primary-accent'),
                        borderWidth: 1,
                        borderRadius: 5,
                        categoryPercentage: 0.7,
                        barPercentage: 0.8,
                    }, {
                        label: 'Security Incidents',
                        data: [20, 15, 25, 10, 30, 18, 22],
                        backgroundColor: hexToRgba(getCssVar('--danger-color'), 0.8),
                        borderColor: getCssVar('--danger-color'),
                        borderWidth: 1,
                        borderRadius: 5,
                        categoryPercentage: 0.7,
                        barPercentage: 0.8,
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: getCssVar('--text-muted'),
                                font: { size: 14 }
                            }
                        },
                        tooltip: {
                            backgroundColor: getCssVar('--bg-tertiary'),
                            titleColor: getCssVar('--text-light'),
                            bodyColor: getCssVar('--text-light'),
                            borderColor: getCssVar('--border-color'),
                            borderWidth: 1
                        }
                    },
                    scales: {
                        x: {
                            ticks: { color: getCssVar('--text-muted') },
                            grid: { color: getCssVar('--border-color') },
                            title: { display: true, color: getCssVar('--text-muted'), text: 'Month' },
                            stacked: false
                        },
                        y: {
                            ticks: { color: getCssVar('--text-muted'), beginAtZero: true },
                            grid: { color: getCssVar('--border-color') },
                            title: { display: true, color: getCssVar('--text-muted'), text: 'Value' },
                            stacked: false
                        }
                    }
                }
            });
        }

        const ctx2 = document.getElementById('resourceAllocationChart');
        if (ctx2) {
            resourceAllocationChart = new Chart(ctx2, {
                type: 'doughnut',
                data: {
                    labels: ['CPU', 'Memory', 'Storage', 'Network'],
                    datasets: [{
                        data: [300, 50, 100, 40],
                        backgroundColor: [
                            hexToRgba(getCssVar('--primary-accent'), 0.8),
                            hexToRgba(getCssVar('--success-color'), 0.8),
                            hexToRgba(getCssVar('--warning-color'), 0.8),
                            hexToRgba(getCssVar('--info-color'), 0.8)
                        ],
                        borderColor: getCssVar('--bg-secondary'),
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: { color: getCssVar('--text-muted'), font: { size: 14 } }
                        },
                        tooltip: {
                            backgroundColor: getCssVar('--bg-tertiary'),
                            titleColor: getCssVar('--text-light'),
                            bodyColor: getCssVar('--text-light'),
                            borderColor: getCssVar('--border-color'),
                            borderWidth: 1
                        }
                    }
                }
            });
        }
    };

    const updateChartColors = () => {
        Chart.defaults.color = getCssVar('--text-muted');
        Chart.defaults.borderColor = getCssVar('--border-color');

        if (operationalAnalyticsChart) {
            operationalAnalyticsChart.options.plugins.legend.labels.color = getCssVar('--text-muted');
            operationalAnalyticsChart.options.plugins.tooltip.backgroundColor = getCssVar('--bg-tertiary');
            operationalAnalyticsChart.options.plugins.tooltip.titleColor = getCssVar('--text-light');
            operationalAnalyticsChart.options.plugins.tooltip.bodyColor = getCssVar('--text-light');
            operationalAnalyticsChart.options.plugins.tooltip.borderColor = getCssVar('--border-color');
            operationalAnalyticsChart.options.scales.x.ticks.color = getCssVar('--text-muted');
            operationalAnalyticsChart.options.scales.x.grid.color = getCssVar('--border-color');
            operationalAnalyticsChart.options.scales.x.title.color = getCssVar('--text-muted');
            operationalAnalyticsChart.options.scales.y.ticks.color = getCssVar('--text-muted');
            operationalAnalyticsChart.options.scales.y.grid.color = getCssVar('--border-color');
            operationalAnalyticsChart.options.scales.y.title.color = getCssVar('--text-muted');
            operationalAnalyticsChart.data.datasets[0].backgroundColor = hexToRgba(getCssVar('--primary-accent'), 0.8);
            operationalAnalyticsChart.data.datasets[0].borderColor = getCssVar('--primary-accent');
            operationalAnalyticsChart.data.datasets[1].backgroundColor = hexToRgba(getCssVar('--danger-color'), 0.8);
            operationalAnalyticsChart.data.datasets[1].borderColor = getCssVar('--danger-color');
            operationalAnalyticsChart.update();
        }

        if (resourceAllocationChart) {
            resourceAllocationChart.options.plugins.legend.labels.color = getCssVar('--text-muted');
            resourceAllocationChart.options.plugins.tooltip.backgroundColor = getCssVar('--bg-tertiary');
            resourceAllocationChart.options.plugins.tooltip.titleColor = getCssVar('--text-light');
            resourceAllocationChart.options.plugins.tooltip.bodyColor = getCssVar('--text-light');
            resourceAllocationChart.options.plugins.tooltip.borderColor = getCssVar('--border-color');
            resourceAllocationChart.data.datasets[0].backgroundColor = [
                hexToRgba(getCssVar('--primary-accent'), 0.8),
                hexToRgba(getCssVar('--success-color'), 0.8),
                hexToRgba(getCssVar('--warning-color'), 0.8),
                hexToRgba(getCssVar('--info-color'), 0.8)
            ];
            resourceAllocationChart.data.datasets[0].borderColor = getCssVar('--bg-secondary');
            resourceAllocationChart.update();
        }
    };

    initCharts();

    const initialSectionLink = document.querySelector('.nav-link.active');
    if (initialSectionLink) {
        const initialSectionId = initialSectionLink.dataset.section || 'home';
        document.getElementById(initialSectionId).style.display = 'block';
        document.getElementById(initialSectionId).style.opacity = 1;
        document.getElementById(initialSectionId).style.transform = 'translateY(0)';
    } else {
        document.getElementById('home-section').style.display = 'block';
        document.getElementById('home-section').style.opacity = 1;
        document.getElementById('home-section').style.transform = 'translateY(0)';
    }
});