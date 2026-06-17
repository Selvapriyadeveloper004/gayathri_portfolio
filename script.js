// Load portfolio data
let portfolioData = {};

async function loadPortfolioData() {
    try {
        // Determine the correct path to the data file based on current directory
        const isSubPage = window.location.pathname.includes('/2D/') ||
            window.location.pathname.includes('/3d Models/') ||
            window.location.pathname.includes('/Level Design/') ||
            window.location.pathname.includes('/VR/');
        const dataPath = isSubPage ? '../portfolio-data.json' : 'portfolio-data.json';

        const response = await fetch(dataPath);
        portfolioData = await response.json();

        // Only attempt to populate if the main portfolio elements exist
        if (document.getElementById('projects-grid')) {
            populatePortfolio();
        }
    } catch (error) {
        console.error('Error loading portfolio data:', error);
    }
}

// Global click handler for gallery images
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'IMG' && (e.target.closest('.gallery-item-image') || e.target.closest('.project-image'))) {
        window.open(e.target.src, '_blank');
    }
});

// Populate portfolio with data
function populatePortfolio() {
    const { personalInfo, skills, projects } = portfolioData;

    // Update personal info
    document.getElementById('nav-brand').textContent = personalInfo.name;
    document.getElementById('hero-title').textContent = `Welcome! I'm ${personalInfo.name}`;
    document.getElementById('hero-subtitle').textContent = personalInfo.title;
    document.getElementById('about-bio').textContent = personalInfo.bio;

    // Update skills     
    const skillsList = document.getElementById('skills-list');
    skillsList.innerHTML = '';
    skills.forEach(skill => {
        const li = document.createElement('li');
        li.textContent = skill;
        skillsList.appendChild(li);
    });

    // Update projects
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = '';
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';

        let imageHTML = '';
        if (project.image) {
            imageHTML = `<img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease;">`;
        } else {
            imageHTML = `<div style="background: linear-gradient(135deg, rgba(0, 229, 255, 0.28), rgba(124, 58, 237, 0.28)); width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; text-shadow: 0 0 16px rgba(0, 229, 255, 0.4);">${project.title}</div>`;
        }

        projectCard.innerHTML = `
            <a href="${project.link}" class="project-image-link">
                <div class="project-image">
                    ${imageHTML}
                </div>
            </a>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a href="${project.link}" class="btn-small">View Project</a>
        `;
        projectsGrid.appendChild(projectCard);
    });

    // Update contact info
    const contactInfo = document.getElementById('contact-info');
    contactInfo.innerHTML = `
        <a href="mailto:${personalInfo.email}" class="contact-link">Email Me</a>
        
    `;
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Add scroll effect to navbar
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Initialize portfolio
loadPortfolioData();
console.log('Portfolio loaded successfully!');