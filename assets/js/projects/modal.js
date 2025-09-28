// Project Modal Functionality

// Function to generate thumbnail HTML
function generateThumbnails(images) {
    if (!images || images.length === 0) return '';
    
    return images.map((image, index) => `
        <div class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">
            <img src="${image}" alt="Project screenshot ${index + 1}">
        </div>
    `).join('');
}

// Function to update the main image
function updateMainImage(imageSrc) {
    const mainImage = document.getElementById('project-main-image');
    if (mainImage) {
        mainImage.src = imageSrc;
    }
}

// Function to generate features list HTML
function generateFeaturesList(features) {
    if (!features || features.length === 0) return '';
    
    return features.map(feature => `<li>${feature}</li>`).join('');
}

// Function to generate modal content HTML
function generateModalContent(project) {
    // Create tags HTML
    const tagsHtml = project.tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('');
    
    // Determine status class and text
    let statusClass = 'in-development';
    let statusText = 'In Development';
    let statusIcon = 'fas fa-code';
    
    if (project.status === 'live') {
        statusClass = 'live';
        statusText = 'Live';
        statusIcon = 'fas fa-circle';
    } else if (project.status === 'completed') {
        statusClass = 'live';
        statusText = 'Completed';
        statusIcon = 'fas fa-check-circle';
    }
    
    // Generate thumbnails
    const thumbnailsHtml = generateThumbnails(project.images);
    
    // Generate features list
    const featuresHtml = generateFeaturesList(project.features);
    
    // Determine button text
    const liveDemoText = project.category === 'figma' ? 'Open in Figma' : 'Live Demo';
    
    return `
        <div class="project-gallery">
            <div class="main-image">
                <img id="project-main-image" src="${project.image}" alt="${project.title}">
            </div>
            <div class="thumbnail-gallery" id="thumbnail-gallery">
                ${thumbnailsHtml}
            </div>
        </div>
        <div class="project-details">
            <div class="project-status-badge ${statusClass}" id="project-status-badge">
                <i class="${statusIcon}"></i>
                <span>${statusText}</span>
            </div>
            <div class="project-description" id="project-description">
                <p>${project.longDescription || project.description}</p>
            </div>
            <div class="project-tech-stack" id="project-tech-stack">
                <h4>Technologies Used</h4>
                <div class="tech-tags" id="tech-tags">
                    ${tagsHtml}
                </div>
            </div>
            <div class="project-features" id="project-features">
                <h4>Key Features</h4>
                <ul id="features-list">
                    ${featuresHtml}
                </ul>
            </div>
            <div class="project-links" id="project-links">
                <a href="${project.liveDemoUrl}" class="project-link primary" target="_blank">
                    <i class="fas fa-external-link-alt"></i>
                    ${liveDemoText}
                </a>
                <a href="${project.githubUrl}" class="project-link secondary" target="_blank">
                    <i class="fab fa-github"></i>
                    GitHub
                </a>
            </div>
        </div>
    `;
}

// Function to open project modal
function openProjectModal(projectId) {
    console.log('openProjectModal called with ID:', projectId);
    
    // Find the project by ID
    const project = getProjectById(projectId);
    
    if (!project) {
        console.error('Project not found with ID:', projectId);
        return;
    }
    
    console.log('Project found:', project);
    
    // Get modal elements
    const modal = document.getElementById('project-detail-modal');
    const modalTitle = document.getElementById('project-modal-title');
    const modalBody = document.querySelector('.project-modal-body');
    
    console.log('Modal elements:', { modal, modalTitle, modalBody });
    
    // Set modal title
    if (modalTitle) {
        modalTitle.textContent = project.title;
    }
    
    // Generate and insert modal content
    if (modalBody) {
        const content = generateModalContent(project);
        console.log('Generated content:', content);
        modalBody.innerHTML = content;
    }
    
    // Show the modal
    if (modal) {
        modal.classList.add('active');
        console.log('Modal activated');
    }
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    // Add event listener for ESC key
    document.addEventListener('keydown', handleEscKey);
    
    // Add event listeners for thumbnails
    setTimeout(() => {
        addThumbnailEventListeners();
    }, 100);
}

// Function to close project modal
function closeProjectModal() {
    console.log('closeProjectModal called');
    const modal = document.getElementById('project-detail-modal');
    
    // Hide the modal
    if (modal) {
        modal.classList.remove('active');
        console.log('Modal closed');
    }
    
    // Restore body scroll
    document.body.style.overflow = '';
    
    // Remove ESC key listener
    document.removeEventListener('keydown', handleEscKey);
}

// Handle ESC key to close modal
function handleEscKey(event) {
    if (event.key === 'Escape') {
        closeProjectModal();
    }
}

// Add event listeners for thumbnails
function addThumbnailEventListeners() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('project-main-image');
    
    if (!mainImage) return;
    
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            const index = this.getAttribute('data-index');
            const imageSrc = this.querySelector('img').src;
            
            // Update main image
            updateMainImage(imageSrc);
            
            // Update active thumbnail
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Add event listener for close button and overlay
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM content loaded, setting up modal event listeners');
    const modal = document.getElementById('project-detail-modal');
    const closeBtn = document.getElementById('project-modal-close');
    const overlay = document.getElementById('project-modal-overlay');
    
    console.log('Modal elements found:', { modal, closeBtn, overlay });
    
    // Close button event
    if (closeBtn) {
        closeBtn.addEventListener('click', closeProjectModal);
        console.log('Close button event listener added');
    }
    
    // Close modal when clicking on overlay
    if (overlay) {
        overlay.addEventListener('click', closeProjectModal);
        console.log('Overlay event listener added');
    }
});

// Expose functions globally
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
