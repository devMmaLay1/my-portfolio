// Filter functionality for projects page
document.addEventListener('DOMContentLoaded', function() {
    // Get all filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Add click event listeners to filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Check if button is disabled
            if (this.classList.contains('disabled')) {
                return; // Do nothing if disabled
            }
            
            // Get the filter value from data-filter attribute
            const filterValue = this.getAttribute('data-filter');
            
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter projects based on category
            const filteredProjects = getProjectsByCategory(filterValue);
            
            // Reset to first page when filtering
            window.currentPage = 1;
            
            // Render filtered projects
            renderProjects(filteredProjects);
        });
    });
});