document.addEventListener('DOMContentLoaded', () => {
    // Basic functionality for header items (optional, as before)
    const headerItems = document.querySelectorAll('.header-item');
    headerItems.forEach(item => {
        item.addEventListener('click', () => {
            headerItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // --- Line Chart Initialization ---
    const lineCtx = document.getElementById('lineChart').getContext('2d');
    const lineChart = new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'],
            datasets: [{
                label: 'Sales',
                data: [40, 60, 50, 75, 45, 65, 55], // Adjusted data for visual curve
                borderColor: 'var(--line-chart-line)', // Bright teal line color
                backgroundColor: 'var(--line-chart-fill)', // Very subtle fill color
                borderWidth: 2,
                pointRadius: 0, // No visible points
                pointHoverRadius: 5,
                pointBackgroundColor: 'var(--line-chart-line)',
                pointBorderColor: 'var(--text-dark)',
                fill: 'origin', // Fill area under the line to the origin (0)
                tension: 0.4, // Smooth curve
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                },
                tooltip: {
                    enabled: true,
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    titleColor: 'var(--text-light)',
                    bodyColor: 'var(--text-light)',
                    borderColor: 'var(--accent-dark-teal)',
                    borderWidth: 1,
                    cornerRadius: 5,
                }
            },
            scales: {
                x: {
                    display: false, // Hide X-axis
                    grid: {
                        display: false, // Hide X-axis grid lines
                    },
                    ticks: {
                        color: 'var(--text-muted)',
                    }
                },
                y: {
                    display: false, // Hide Y-axis
                    grid: {
                        display: false, // Hide Y-axis grid lines
                    },
                    ticks: {
                        color: 'var(--text-muted)',
                        beginAtZero: true,
                    }
                }
            },
            layout: {
                padding: { // Ensure padding to match CSS chart-container padding
                    left: 0, // Will be handled by CSS container padding
                    right: 0,
                    top: 0,
                    bottom: 0
                }
            },
            // Background color for the chart canvas itself. This will be drawn ON TOP of the CSS background
            // So we set it to transparent or the same as the CSS container background
            backgroundColor: 'transparent', // The container has the background
            borderColor: 'transparent',
            borderRadius: 8,
        }
    });

    // --- Bar Chart Initialization ---
    const barCtx = document.getElementById('barChart').getContext('2d');
    const barChart = new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 'Item 6', 'Item 7', 'Item 8'],
            datasets: [{
                label: 'Values',
                data: [10, 15, 8, 20, 12, 18, 9, 14], // Adjusted data for bar heights
                backgroundColor: 'var(--bar-chart-bar)', // Darker teal bar color
                borderColor: 'var(--bar-chart-bar)',
                borderWidth: 1,
                borderRadius: 5, // Rounded corners for bars
                barThickness: 'flex',
                maxBarThickness: 15,
                minBarLength: 5,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                },
                tooltip: {
                    enabled: true,
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    titleColor: 'var(--text-light)',
                    bodyColor: 'var(--text-light)',
                    borderColor: 'var(--accent-dark-teal)',
                    borderWidth: 1,
                    cornerRadius: 5,
                }
            },
            scales: {
                x: {
                    display: false, // Hide X-axis
                    grid: {
                        display: false,
                    },
                    ticks: {
                        color: 'var(--text-muted)',
                    },
                },
                y: {
                    display: false, // Hide Y-axis
                    grid: {
                        display: false,
                    },
                    ticks: {
                        color: 'var(--text-muted)',
                        beginAtZero: true,
                    }
                }
            },
            layout: {
                padding: { // Ensure padding to match CSS chart-container padding
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0
                }
            },
            backgroundColor: 'transparent', // Container has background
            borderColor: 'transparent',
            borderRadius: 8,
        }
    });
});