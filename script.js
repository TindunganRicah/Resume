// Resume interactive features
console.log('Ricah Mae L. Tindungan - Resume loaded successfully!');

document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling for any future anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add interactive elements to skills
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(skill => {
        skill.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        skill.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        // Click on skill tag to highlight corresponding image
        skill.addEventListener('click', function() {
            const imageName = this.getAttribute('data-image');
            if (imageName) {
                highlightSkillImage(imageName);
            }
        });
    });

    // Add hover effects to all images
    const allImages = document.querySelectorAll('.skill-image');
    allImages.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.borderColor = '#6875f5';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.borderColor = 'rgba(104, 117, 245, 0.3)';
        });
    });

    // Image modal functionality for all images
    setupImageModals();

    // Add loading animation to sections
    animateSections();
});

// Highlight corresponding skill image when skill tag is clicked
function highlightSkillImage(imageName) {
    const allImages = document.querySelectorAll('.skill-image');
    
    // Remove highlight from all images
    allImages.forEach(img => {
        img.style.borderColor = 'rgba(104, 117, 245, 0.3)';
        img.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
        img.style.transform = 'scale(1)';
    });

    // Find and highlight the target image
    const targetImage = document.querySelector(`img[src="images/${imageName}"]`);
    if (targetImage) {
        targetImage.style.borderColor = '#6875f5';
        targetImage.style.boxShadow = '0 8px 25px rgba(104, 117, 245, 0.6)';
        targetImage.style.transform = 'scale(1.1)';
        
        // Scroll to the image if it's not in view
        targetImage.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });

        // Reset highlight after 3 seconds
        setTimeout(() => {
            targetImage.style.borderColor = 'rgba(104, 117, 245, 0.3)';
            targetImage.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
            targetImage.style.transform = 'scale(1)';
        }, 3000);
    }
}

// Image modal functionality
function setupImageModals() {
    const images = document.querySelectorAll('.skill-image');
    const modal = document.querySelector('.image-modal');
    const modalImg = modal.querySelector('.modal-content');
    const closeBtn = modal.querySelector('.close-modal');

    // Click on image to open modal
    images.forEach(img => {
        img.addEventListener('click', function() {
            modal.style.display = 'flex';
            modalImg.src = this.src;
            modalImg.alt = this.alt;
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    // Close modal
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    });

    // Close when clicking outside image
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Animate sections on load
function animateSections() {
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Print resume function
function printResume() {
    window.print();
}

// Welcome message
console.log('Welcome to Ricah Mae Tindungan\'s Digital Resume!');
console.log('🌟 Night Sky Theme Activated 🌟');
console.log('🎨 Project Images Loaded under Projects section');
console.log('🚀 Interactive Features: Skill highlighting, Image modal, Animations');