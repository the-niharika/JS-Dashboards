document.addEventListener('DOMContentLoaded', function () {
    // Monthly Analytics Chart (Line Chart - Placeholder Data)
    const monthlyCtx = document.getElementById('monthlyAnalyticsChart').getContext('2d');
    if (monthlyCtx) {
        const monthlyAnalyticsChart = new Chart(monthlyCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'], // X-axis labels from image
                datasets: [{
                    label: 'Analytics',
                    data: [30, 45, 40, 50, 65, 60, 70, 60], // Sample data, try to match curve
                    borderColor: '#FFA500', // Orange line color from image
                    backgroundColor: 'rgba(255, 165, 0, 0.1)', // Light orange fill
                    borderWidth: 2,
                    tension: 0.4, // Makes the line curved
                    pointBackgroundColor: '#FFA500',
                    pointBorderColor: '#FFA500',
                    pointRadius: 0, // Hide points for a cleaner line like in the image
                    pointHoverRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100, // As per image y-axis
                        grid: {
                            color: 'rgba(160, 174, 192, 0.2)', // Lighter grid lines
                            borderColor: 'rgba(160, 174, 192, 0.2)'
                        },
                        ticks: {
                            color: '#A0AEC0' // Y-axis text color
                        }
                    },
                    x: {
                        grid: {
                            display: false, // No vertical grid lines
                        },
                        ticks: {
                            color: '#A0AEC0' // X-axis text color
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false // Hide legend as it's not in the image
                    }
                }
            }
        });
    }

    // Status Overview Chart (Doughnut Chart - Placeholder Data)
    const statusCtx = document.getElementById('statusOverviewChart').getContext('2d');
    if (statusCtx) {
        const statusOverviewChart = new Chart(statusCtx, {
            type: 'doughnut',
            data: {
                labels: ['Approved', 'Pending', 'Rejected'],
                datasets: [{
                    label: 'Status Overview',
                    data: [70, 20, 10], // Approximate percentages from the image
                    backgroundColor: [
                        '#28A745', // Green for Approved
                        '#FD7E14', // Orange for Pending
                        '#DC3545'  // Red for Rejected
                    ],
                    borderColor: [ // Border color for segments
                        '#1C234D', // Match card background for "cutout" effect
                        '#1C234D',
                        '#1C234D'
                    ],
                    borderWidth: 5, // Width of the border, creates spacing
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%', // Adjust for thickness of the doughnut
                plugins: {
                    legend: {
                        display: false // Using custom HTML legend
                    },
                    tooltip: {
                        enabled: true
                    }
                }
            }
        });
    }

    // Sidebar active link handling (basic example)
    const navLinks = document.querySelectorAll('.sidebar-nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
           // e.preventDefault(); // Prevent navigation for demo
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            this.parentElement.classList.add('active');
        });
    });
});