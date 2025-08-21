// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile Navigation Toggle
navToggle?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Change hamburger icon to close icon
    const icon = navToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.className = 'fas fa-times';
    } else {
        icon.className = 'fas fa-bars';
    }
});

// Close mobile menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = navToggle?.querySelector('i');
        if (icon) {
            icon.className = 'fas fa-bars';
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Search form functionality
const searchForm = document.querySelector('.search-form');
const searchButton = document.querySelector('.btn-search');

searchButton?.addEventListener('click', (e) => {
    e.preventDefault();
    const destination = searchForm.querySelector('input[type="text"]').value;
    const departureDate = searchForm.querySelectorAll('input[type="date"]')[0].value;
    const returnDate = searchForm.querySelectorAll('input[type="date"]')[1].value;
    const passengers = searchForm.querySelector('select').value;
    
    if (!destination) {
        showAlert('Por favor, ingresa un destino', 'warning');
        return;
    }
    
    if (!departureDate) {
        showAlert('Por favor, selecciona la fecha de salida', 'warning');
        return;
    }
    
    // Simulate search functionality
    showAlert(`Buscando vuelos a ${destination} para ${passengers}...`, 'info');
    
    // In a real application, this would send the data to a server
    console.log({
        destination,
        departureDate,
        returnDate,
        passengers
    });
});

// Contact form functionality
const contactForm = document.querySelector('.contact-form form');
contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const phone = contactForm.querySelector('input[type="tel"]').value;
    const queryType = contactForm.querySelector('select').value;
    const message = contactForm.querySelector('textarea').value;
    
    if (!name || !email || !queryType || !message) {
        showAlert('Por favor, completa todos los campos obligatorios', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert('Por favor, ingresa un email válido', 'error');
        return;
    }
    
    // Simulate form submission
    showAlert('¡Mensaje enviado exitosamente! Te contactaremos pronto.', 'success');
    contactForm.reset();
    
    // In a real application, this would send the data to a server
    console.log({
        name,
        email,
        phone,
        queryType,
        message
    });
});

// Package detail buttons
const packageButtons = document.querySelectorAll('.btn-package');
packageButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        const packageTitle = button.closest('.package-card').querySelector('h3').textContent;
        showPackageModal(packageTitle, index);
    });
});

// Destination card interactions
const destinationCards = document.querySelectorAll('.destination-card');
destinationCards.forEach(card => {
    card.addEventListener('click', () => {
        const destination = card.querySelector('h3').textContent;
        const price = card.querySelector('.destination-price').textContent;
        showDestinationModal(destination, price);
    });
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('loading');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.destination-card, .package-card, .service-card, .testimonial-card').forEach(el => {
    observer.observe(el);
});

// Counter animation for statistics
const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        let current = 0;
        const increment = target / 50;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                if (counter.textContent.includes('+')) {
                    counter.textContent = Math.floor(current) + '+';
                } else if (counter.textContent.includes('K')) {
                    counter.textContent = (Math.floor(current / 1000)) + 'K+';
                } else {
                    counter.textContent = Math.floor(current) + '+';
                }
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = counter.textContent; // Keep original format
            }
        };
        
        updateCounter();
    });
};

// Trigger counter animation when hero stats are visible
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statsObserver.observe(heroStats);
}

// Utility Functions
function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.innerHTML = `
        <div class="alert-content">
            <span class="alert-message">${message}</span>
            <button class="alert-close">&times;</button>
        </div>
    `;
    
    document.body.appendChild(alert);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 5000);
    
    // Close button functionality
    const closeButton = alert.querySelector('.alert-close');
    closeButton.addEventListener('click', () => {
        alert.remove();
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showPackageModal(packageTitle, index) {
    const packages = [
        {
            title: 'Europa Clásica',
            duration: '15 días / 14 noches',
            cities: ['París', 'Roma', 'Madrid', 'Londres', 'Ámsterdam'],
            includes: ['Vuelos incluidos', 'Hoteles 4 estrellas', 'Desayunos', 'Guía especializado', 'Traslados aeropuerto'],
            price: '$2,999',
            description: 'Descubre las capitales más emblemáticas de Europa en este increíble tour que combina historia, cultura y gastronomía.'
        },
        {
            title: 'Aventura Asiática',
            duration: '12 días / 11 noches',
            cities: ['Bangkok', 'Ho Chi Minh', 'Siem Reap', 'Hanoi'],
            includes: ['Vuelos incluidos', 'Hoteles boutique', 'Todas las comidas', 'Actividades incluidas', 'Guías locales'],
            price: '$2,199',
            description: 'Sumérgete en la cultura asiática con este tour que te llevará por los destinos más fascinantes del sudeste asiático.'
        },
        {
            title: 'Sudamérica Mágica',
            duration: '10 días / 9 noches',
            cities: ['Lima', 'Cusco', 'La Paz', 'Santiago'],
            includes: ['Vuelos incluidos', 'Hoteles 3-4 estrellas', 'Media pensión', 'Excursiones', 'Entrada a Machu Picchu'],
            price: '$1,799',
            description: 'Explora las maravillas de Sudamérica, desde Machu Picchu hasta el Salar de Uyuni.'
        }
    ];
    
    const packageData = packages[index] || packages[0];
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${packageData.title}</h2>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <div class="package-details">
                    <p><strong>Duración:</strong> ${packageData.duration}</p>
                    <p><strong>Ciudades incluidas:</strong> ${packageData.cities.join(', ')}</p>
                    <p><strong>Descripción:</strong> ${packageData.description}</p>
                    
                    <h3>¿Qué incluye?</h3>
                    <ul>
                        ${packageData.includes.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                    
                    <div class="modal-price">
                        <span class="price-label">Precio por persona:</span>
                        <span class="price-value">${packageData.price}</span>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" onclick="requestQuote('${packageData.title}')">Solicitar Cotización</button>
                <button class="btn btn-secondary modal-close-btn">Cerrar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeButtons = modal.querySelectorAll('.modal-close, .modal-close-btn');
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            modal.remove();
        });
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function showDestinationModal(destination, price) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${destination}</h2>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <p>Descubre ${destination} con nuestros paquetes especializados.</p>
                <p><strong>Precio desde:</strong> ${price}</p>
                <p>¡Contáctanos para más información y reserva tu aventura!</p>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" onclick="requestQuote('${destination}')">Solicitar Información</button>
                <button class="btn btn-secondary modal-close-btn">Cerrar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeButtons = modal.querySelectorAll('.modal-close, .modal-close-btn');
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            modal.remove();
        });
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function requestQuote(packageName) {
    // Close any open modals
    document.querySelectorAll('.modal').forEach(modal => modal.remove());
    
    // Scroll to contact section
    const contactSection = document.getElementById('contacto');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        
        // Pre-fill the contact form
        setTimeout(() => {
            const messageTextarea = contactForm?.querySelector('textarea');
            const selectElement = contactForm?.querySelector('select');
            
            if (messageTextarea) {
                messageTextarea.value = `Hola, estoy interesado en obtener más información sobre ${packageName}. ¿Podrían enviarme detalles y precios?`;
            }
            
            if (selectElement) {
                selectElement.value = 'cotizacion';
            }
        }, 1000);
    }
    
    showAlert(`Te ayudaremos con información sobre ${packageName}. Por favor completa el formulario.`, 'info');
}

// Add CSS for modals and alerts
const additionalStyles = `
    .modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    }
    
    .modal-content {
        background: white;
        border-radius: 20px;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        margin: 20px;
        animation: slideInUp 0.3s ease;
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 2rem;
        border-bottom: 1px solid #e2e8f0;
    }
    
    .modal-header h2 {
        margin: 0;
        color: #1f2937;
    }
    
    .modal-close {
        font-size: 2rem;
        cursor: pointer;
        color: #64748b;
        line-height: 1;
    }
    
    .modal-close:hover {
        color: #1f2937;
    }
    
    .modal-body {
        padding: 2rem;
    }
    
    .modal-body h3 {
        color: #1f2937;
        margin: 1.5rem 0 1rem 0;
    }
    
    .modal-body ul {
        list-style: none;
        padding: 0;
    }
    
    .modal-body li {
        padding: 0.25rem 0;
        color: #64748b;
    }
    
    .modal-body li::before {
        content: '✓';
        color: #10b981;
        font-weight: bold;
        margin-right: 0.5rem;
    }
    
    .modal-price {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 2rem 0;
        padding: 1rem;
        background: #f8fafc;
        border-radius: 10px;
    }
    
    .price-label {
        font-weight: 600;
        color: #64748b;
    }
    
    .price-value {
        font-size: 2rem;
        font-weight: 700;
        color: #ef4444;
    }
    
    .modal-footer {
        padding: 2rem;
        border-top: 1px solid #e2e8f0;
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
    }
    
    .alert {
        position: fixed;
        top: 100px;
        right: 20px;
        min-width: 300px;
        z-index: 10001;
        animation: slideInRight 0.3s ease;
    }
    
    .alert-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    }
    
    .alert-info .alert-content {
        background: #dbeafe;
        color: #1e40af;
        border-left: 4px solid #2563eb;
    }
    
    .alert-success .alert-content {
        background: #dcfce7;
        color: #166534;
        border-left: 4px solid #16a34a;
    }
    
    .alert-warning .alert-content {
        background: #fef3c7;
        color: #92400e;
        border-left: 4px solid #f59e0b;
    }
    
    .alert-error .alert-content {
        background: #fee2e2;
        color: #b91c1c;
        border-left: 4px solid #ef4444;
    }
    
    .alert-close {
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        color: inherit;
        opacity: 0.7;
    }
    
    .alert-close:hover {
        opacity: 1;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @media (max-width: 768px) {
        .modal-content {
            margin: 10px;
            max-height: 90vh;
        }
        
        .modal-header,
        .modal-body,
        .modal-footer {
            padding: 1.5rem;
        }
        
        .modal-footer {
            flex-direction: column;
        }
        
        .alert {
            left: 20px;
            right: 20px;
            min-width: auto;
        }
        
        .price-value {
            font-size: 1.5rem;
        }
    }
`;

// Add the additional styles to the document
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Alma Viajera - Landing page loaded successfully!');
    
    // Add loading animation to visible elements
    const visibleElements = document.querySelectorAll('.hero-content, .search-form');
    visibleElements.forEach(el => {
        el.classList.add('loading');
    });
});
