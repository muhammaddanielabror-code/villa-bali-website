/**
 * UI Interactions
 * Modal, villa details, and DOM manipulations
 */

// Modal state
let currentModalVilla = null;

// Initialize UI interactions
function initUI() {
    // Modal backdrop click
    const modal = document.getElementById('villa-modal');
    const modalBackdrop = modal?.querySelector('.modal-backdrop');
    const modalClose = modal?.querySelector('.modal-close');

    modalBackdrop?.addEventListener('click', closeVillaModal);
    modalClose?.addEventListener('click', closeVillaModal);

    // ESC key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeVillaModal();
        }
    });

    // Initialize date inputs with min date
    initDateInputs();

    // Initialize form validation
    initFormValidation();
}

// Open villa modal
function openVillaModal(villaId) {
    const villa = getVillaById(villaId);
    if (!villa) return;

    currentModalVilla = villa;
    const modal = document.getElementById('villa-modal');
    const modalBody = document.getElementById('modal-body');

    if (!modal || !modalBody) return;

    // Build modal content
    modalBody.innerHTML = buildVillaModalContent(villa);

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Pre-select villa in contact form
    const villaSelect = document.getElementById('villa-select');
    if (villaSelect) {
        villaSelect.value = villaId;
    }
}

// Close villa modal
function closeVillaModal() {
    const modal = document.getElementById('villa-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    currentModalVilla = null;
}

// Build villa modal content
function buildVillaModalContent(villa) {
    return `
        <div class="villa-modal-header">
            <div class="villa-modal-image" id="modal-3d-container">
                <!-- 3D preview will be rendered here -->
            </div>
            <div class="villa-modal-info">
                <div class="villa-modal-location">📍 ${villa.location}</div>
                <h2 class="villa-modal-title">${villa.name}</h2>
                <div class="villa-modal-price">
                    ${villa.priceDisplay} <span>/ night</span>
                </div>
                <p class="villa-modal-description">${villa.description}</p>
                <div class="villa-modal-features">
                    ${villa.features.map(f => `<span>✓ ${f}</span>`).join('')}
                </div>
                <div class="villa-modal-cta">
                    <a href="https://wa.me/6285143405661?text=${encodeURIComponent(`Hi, I'm interested in ${villa.name} (${villa.location})`)}" target="_blank" class="btn btn-primary">
                        💬 WhatsApp Us
                    </a>
                    <button class="btn btn-secondary" onclick="scrollToContact()">
                        Send Inquiry
                    </button>
                </div>
            </div>
        </div>
        <div class="villa-modal-gallery">
            <h4>Gallery</h4>
            <div class="gallery-grid">
                ${generateGalleryItems()}
            </div>
        </div>
    `;
}

function generateGalleryItems() {
    let items = '';
    for (let i = 0; i < 8; i++) {
        items += `<div class="gallery-item" style="background: linear-gradient(135deg, hsl(${30 + i * 15}, 40%, 70%), hsl(${40 + i * 15}, 50%, 60%));"></div>`;
    }
    return items;
}

function scrollToContact() {
    closeVillaModal();
    setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            const offsetTop = contactSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }, 300);
}

// Initialize date inputs
function initDateInputs() {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');

    if (!checkinInput || !checkoutInput) return;

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    checkinInput.setAttribute('min', today);
    checkoutInput.setAttribute('min', today);

    // Update checkout min date when checkin changes
    checkinInput.addEventListener('change', () => {
        const checkinDate = new Date(checkinInput.value);
        checkinDate.setDate(checkinDate.getDate() + 1);
        const minCheckout = checkinDate.toISOString().split('T')[0];
        checkoutInput.setAttribute('min', minCheckout);

        if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
            checkoutInput.value = minCheckout;
        }
    });
}

// Form validation
function initFormValidation() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = '#e74c3c';
            } else {
                field.style.borderColor = '';
            }
        });

        // Email validation
        const emailField = form.querySelector('#email');
        if (emailField && emailField.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
                isValid = false;
                emailField.style.borderColor = '#e74c3c';
            }
        }

        if (isValid) {
            // Show success message
            showFormSuccess(form);
        }
    });
}

function showFormSuccess(form) {
    // Create success message
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div style="font-size: 4rem; margin-bottom: 20px;">✅</div>
            <h3 style="margin-bottom: 10px;">Inquiry Sent Successfully!</h3>
            <p style="color: #666; margin-bottom: 20px;">We'll get back to you within 24 hours.</p>
            <button class="btn btn-primary" onclick="this.closest('.form-success').remove(); document.getElementById('contact-form').reset();">
                Send Another
            </button>
        </div>
    `;
    successDiv.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: white;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--radius-xl);
        z-index: 10;
    `;

    form.style.position = 'relative';
    form.appendChild(successDiv);

    // Remove after delay for demo (in production, server would respond)
    setTimeout(() => {
        successDiv.remove();
        form.reset();
    }, 5000);
}

// Initialize mini 3D preview in modal (optional enhancement)
function initModal3DPreview() {
    // This would render a small 3D scene in the modal
    // For simplicity, we'll skip this for now
}

// Navbar mobile menu enhancement
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (!navToggle || !navMenu) return;

    // Animate hamburger to X
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
    });
}

// Smooth scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show notification toast
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#25D366' : type === 'error' ? '#e74c3c' : '#333'};
        color: white;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;

    document.body.appendChild(toast);

    // Auto remove after 4 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 4000);
}

// Share functionality
function shareWebsite() {
    if (navigator.share) {
        navigator.share({
            title: 'Villa Bali - Luxury Villa Rentals',
            text: 'Discover luxury villas in Bali!',
            url: window.location.href
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href);
        showToast('Link copied to clipboard!', 'success');
    }
}

// Export functions
window.openVillaModal = openVillaModal;
window.closeVillaModal = closeVillaModal;
window.scrollToContact = scrollToContact;
window.initUI = initUI;
window.showToast = showToast;
window.shareWebsite = shareWebsite;

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
