// Core functionality for projects page

// Pagination variables
let currentPage = 1;
const projectsPerPage = 3; // Show 3 projects per page

// Expose currentPage globally
window.currentPage = currentPage;

// Function to generate project card HTML
function generateProjectCard(project) {
    // Create tags HTML
    const tagsHtml = project.tags ? project.tags.map(tag => `<span class="tag">${tag}</span>`).join('') : '';
    
    // Determine status class and icon
    let statusClass = 'in-development';
    let statusIcon = 'fas fa-code';
    let statusText = 'In Development';
    
    if (project.status === 'live') {
        statusClass = 'live';
        statusIcon = 'fas fa-circle';
        statusText = 'Live';
    } else if (project.status === 'completed') {
        statusClass = 'live';
        statusIcon = 'fas fa-check-circle';
        statusText = 'Completed';
    }
    
    // For locked projects, show "Not Available" with red color
    if (project.locked) {
        statusClass = 'not-available';
        statusIcon = 'fas fa-lock';
        statusText = 'Not Available';
    }
    
    // Determine type and button text
    const type = project.type || 'Project';
    const typeIcon = project.typeIcon || 'fas fa-project-diagram';
    const buttonText = project.category === 'figma' ? 'Open in Figma' : 'Live Demo';
    
    // Check if device is mobile
    const isMobile = window.innerWidth <= 768;
    
    // Create mobile actions HTML - only on mobile, placed at bottom of card
    let mobileActionsHtml = '';
    if (isMobile && !project.locked) {
        mobileActionsHtml = `
            <div class="project-actions-mobile">
                <button class="btn-view-details-mobile" onclick="openProjectModal(${project.id})">View</button>
                <button class="btn-live-demo-mobile" onclick="window.open('${project.liveDemoUrl}', '_blank')">Demo</button>
            </div>`;
    }
    
    // Add lock overlay if project is locked
    const lockOverlay = project.locked ? `
        <div class="project-lock-overlay">
            <div class="lock-content">
                <i class="fas fa-lock"></i>
                <span>Coming Soon</span>
            </div>
        </div>` : '';
    
    // Create desktop hover actions for non-locked projects
    const desktopActionsHtml = !project.locked && !isMobile ? `
        <div class="project-actions">
            <button class="btn-view-details" onclick="event.stopPropagation(); openProjectModal(${project.id})">View Details</button>
            <button class="btn-live-demo" onclick="event.stopPropagation(); window.open('${project.liveDemoUrl}', '_blank')">${buttonText}</button>
        </div>` : '';
    
    // Disable interaction if locked
    const cardAttributes = project.locked ? 'data-locked="true"' : `data-category="${project.category}" data-project-id="${project.id}"`;
    const clickHandler = project.locked ? '' : `onclick="openProjectModal(${project.id})"`;
    
    return `
    <div class="project-card ${project.locked ? 'locked' : ''}" ${cardAttributes} ${clickHandler}>
        <div class="project-card-image">
            <img src="${project.image}" alt="${project.title}">
            <div class="project-overlay">
                ${desktopActionsHtml}
            </div>
            ${lockOverlay}
        </div>
        <div class="project-card-content">
            <div class="project-status ${statusClass}">
                <i class="${statusIcon}"></i>
                ${statusText}
            </div>
            <h3 class="project-title">${project.title}</h3>
            <div class="project-type project-type--${project.category}">
                <i class="${typeIcon}"></i>
                <span>${type}</span>
            </div>
            <p class="project-description">${project.description}</p>
            ${project.tags ? `<div class="project-tags">${tagsHtml}</div>` : ''}
            ${mobileActionsHtml}
        </div>
    </div>`;
}

// Function to render projects with pagination
function renderProjects(projects) {
    const projectsGrid = document.querySelector('.projects-grid');
    const paginationInfo = document.querySelector('.pagination-info');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (!projectsGrid) return;
    
    // Calculate pagination
    const totalPages = Math.ceil(projects.length / projectsPerPage);
    const startIndex = (currentPage - 1) * projectsPerPage;
    const endIndex = Math.min(startIndex + projectsPerPage, projects.length);
    const projectsToDisplay = projects.slice(startIndex, endIndex);
    
    // Clear existing content
    projectsGrid.innerHTML = '';
    
    // Generate and append project cards
    projectsToDisplay.forEach(project => {
        projectsGrid.innerHTML += generateProjectCard(project);
    });
    
    // Update pagination info
    if (paginationInfo) {
        paginationInfo.textContent = `${currentPage} of ${totalPages || 1}`;
    }
    
    // Update pagination button states
    if (prevBtn) {
        if (currentPage === 1) {
            prevBtn.disabled = true;
        } else {
            prevBtn.disabled = false;
        }
    }
    
    if (nextBtn) {
        if (currentPage === totalPages || totalPages === 0) {
            nextBtn.disabled = true;
        } else {
            nextBtn.disabled = false;
        }
    }
    
    // Update global currentPage
    window.currentPage = currentPage;
}

// Function to load all projects
function loadAllProjects() {
    const projects = getAllProjects();
    currentPage = 1; // Reset to first page
    window.currentPage = currentPage;
    renderProjects(projects);
}

// Function to go to next page
function nextPage() {
    // Get current filter state from active button
    const activeFilterBtn = document.querySelector('.filter-btn.active');
    const currentFilter = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
    
    // Get projects based on current filter
    const projects = getProjectsByCategory(currentFilter);
    const totalPages = Math.ceil(projects.length / projectsPerPage);
    
    if (currentPage < totalPages) {
        currentPage++;
        window.currentPage = currentPage;
        renderProjects(projects);
    }
}

// Function to go to previous page
function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        window.currentPage = currentPage;
        
        // Get current filter state from active button
        const activeFilterBtn = document.querySelector('.filter-btn.active');
        const currentFilter = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
        
        // Get projects based on current filter
        const projects = getProjectsByCategory(currentFilter);
        renderProjects(projects);
    }
}

// Expose functions globally
window.generateProjectCard = generateProjectCard;
window.renderProjects = renderProjects;
window.loadAllProjects = loadAllProjects;
window.nextPage = nextPage;
window.prevPage = prevPage;

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadAllProjects();
    
    // Add event listeners for pagination buttons
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevPage);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextPage);
    }
});