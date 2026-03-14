// ========================================
// ElektroSavdo - Premium JavaScript
// Electricity Trading Platform
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initScrollToTop();
    initAnimations();
    initPriceSimulation();
    initFormValidation();
    initCounterAnimation();
});

// ========================================
// Navbar Scroll Effect
// ========================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ========================================
// Mobile Menu Toggle
// ========================================
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navButtons = document.querySelector('.nav-buttons');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            // Create mobile menu if it doesn't exist
            let mobileMenu = document.querySelector('.mobile-menu');
            
            if (!mobileMenu) {
                mobileMenu = document.createElement('div');
                mobileMenu.className = 'mobile-menu';
                mobileMenu.innerHTML = `
                    <div class="mobile-menu-content">
                        <ul class="mobile-nav-links">
                            <li><a href="#home">Bosh Sahifa</a></li>
                            <li><a href="#services">Xizmatlar</a></li>
                            <li><a href="#pricing">Narxlar</a></li>
                            <li><a href="#about">Biz Haqimizda</a></li>
                            <li><a href="#contact">Aloqa</a></li>
                        </ul>
                        <div class="mobile-nav-buttons">
                            <button class="btn-login">Kirish</button>
                            <button class="btn-register">Ro'yxatdan O'tish</button>
                        </div>
                    </div>
                `;
                document.body.appendChild(mobileMenu);
                
                // Add close button
                const closeBtn = document.createElement('div');
                closeBtn.className = 'mobile-menu-close';
                closeBtn.innerHTML = '<i class="fas fa-times"></i>';
                closeBtn.addEventListener('click', () => {
                    mobileMenu.classList.remove('active');
                    document.body.style.overflow = '';
                });
                mobileMenu.appendChild(closeBtn);
                
                // Add click outside to close
                mobileMenu.addEventListener('click', function(e) {
                    if (e.target === mobileMenu) {
                        mobileMenu.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                });
            }
            
            mobileMenu.classList.toggle('active');
            
            if (mobileMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }
}

// ========================================
// Smooth Scroll
// ========================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                
                const target = document.querySelector(href);
                
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ========================================
// Scroll to Top Button
// ========================================
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ========================================
// Scroll Animations
// ========================================
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Add animation classes to elements
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.classList.add('fade-in');
        
        // Stagger animation for cards
        const cards = section.querySelectorAll('.service-card, .pricing-card');
        cards.forEach((card, cardIndex) => {
            card.style.transitionDelay = `${cardIndex * 0.1}s`;
        });
        
        observer.observe(section);
    });
    
    // Observe individual elements
    const animatedElements = document.querySelectorAll(
        '.service-card, .pricing-card, .about-feature, .contact-item'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// ========================================
// Price Simulation (Real-time updates)
// ========================================
function initPriceSimulation() {
    const priceElement = document.querySelector('.card-price');
    const changeElement = document.querySelector('.card-change');
    const chartBars = document.querySelectorAll('.chart-bar');
    
    if (priceElement && changeElement) {
        // Simulate price changes every 3 seconds
        setInterval(function() {
            // Generate random price change
            const currentPrice = 450;
            const change = (Math.random() * 20 - 10).toFixed(2);
            const newPrice = (currentPrice + parseFloat(change)).toFixed(0);
            
            // Update price
            priceElement.textContent = `${newPrice} so'm`;
            
            // Update change indicator
            const isPositive = parseFloat(change) >= 0;
            
            if (isPositive) {
                changeElement.className = 'card-change positive';
                changeElement.innerHTML = `<i class="fas fa-arrow-up"></i><span>+${Math.abs(change).toFixed(1)}%</span>`;
            } else {
                changeElement.className = 'card-change negative';
                changeElement.innerHTML = `<i class="fas fa-arrow-down"></i><span>-${Math.abs(change).toFixed(1)}%</span>`;
            }
            
            // Update chart bars with random heights
            chartBars.forEach(bar => {
                const randomHeight = Math.floor(Math.random() * 60) + 30;
                bar.style.height = `${randomHeight}%`;
            });
        }, 3000);
    }
}

// ========================================
// Form Validation
// ========================================
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            // Validate
            let isValid = true;
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--danger)';
                } else {
                    input.style.borderColor = 'var(--glass-border)';
                }
                
                // Email validation
                if (input.type === 'email' && input.value) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value)) {
                        isValid = false;
                        input.style.borderColor = 'var(--danger)';
                    }
                }
            });
            
            if (isValid) {
                // Show success message
                showNotification('Xabar muvaffaqiyatli yuborildi!', 'success');
                form.reset();
            } else {
                showNotification('Iltimos, barcha maydonlarni to\'ldiring!', 'error');
            }
        });
    });
}

// ========================================
// Counter Animation
// ========================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
                const suffix = counter.textContent.replace(/[0-9]/g, '');
                let current = 0;
                const increment = target / 50;
                const duration = 2000;
                const stepTime = duration / 50;
                
                const updateCounter = () => {
                    current += increment;
                    
                    if (current < target) {
                        counter.textContent = Math.floor(current).toLocaleString() + suffix;
                        setTimeout(updateCounter, stepTime);
                    } else {
                        counter.textContent = target.toLocaleString() + suffix;
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// ========================================
// Notification System
// ========================================
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles dynamically
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success)' : 'var(--danger)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================================
// Add animation keyframes
// ========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .mobile-menu {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(15, 15, 26, 0.98);
        z-index: 9999;
        display: none;
        align-items: center;
        justify-content: center;
    }
    
    .mobile-menu.active {
        display: flex;
    }
    
    .mobile-menu-content {
        text-align: center;
    }
    
    .mobile-nav-links {
        margin-bottom: 2rem;
    }
    
    .mobile-nav-links li {
        margin: 1.5rem 0;
    }
    
    .mobile-nav-links a {
        font-size: 1.5rem;
        font-weight: 600;
        color: var(--text-light);
    }
    
    .mobile-nav-buttons {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    
    .mobile-nav-buttons button {
        padding: 1rem 2rem;
        border-radius: 50px;
        font-weight: 600;
        font-size: 1rem;
        cursor: pointer;
        transition: var(--transition);
        border: none;
    }
    
    .mobile-nav-buttons .btn-login {
        background: transparent;
        color: var(--text-light);
        border: 1px solid var(--glass-border);
    }
    
    .mobile-nav-buttons .btn-register {
        background: var(--gold-gradient);
        color: var(--primary-dark);
    }
    
    .mobile-menu-close {
        position: absolute;
        top: 20px;
        right: 20px;
        font-size: 2rem;
        color: var(--text-light);
        cursor: pointer;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .notification-content i {
        font-size: 1.25rem;
    }
`;
document.head.appendChild(style);

// ========================================
// Lazy Loading Images (if any)
// ========================================
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// Active Navigation Link
// ========================================
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Initialize active nav link
initActiveNavLink();

// ========================================
// Region Selector for Uzbekistan
// ========================================
const uzbekRegions = [
    { name: "Toshkent shahri", price: 450, code: "TASH" },
    { name: "Toshkent viloyati", price: 420, code: "TASHV" },
    { name: "Samarqand viloyati", price: 380, code: "SAM" },
    { name: "Buxoro viloyati", price: 390, code: "BUX" },
    { name: "Navoiy viloyati", price: 410, code: "NAV" },
    { name: "Qashqadaryo viloyati", price: 370, code: "QASH" },
    { name: "Surxondaryo viloyati", price: 360, code: "SUR" },
    { name: "Farg'ona viloyati", price: 385, code: "FAR" },
    { name: "Andijon viloyati", price: 375, code: "AND" },
    { name: "Namangan viloyati", price: 370, code: "NAM" },
    { name: "Rossiya ( IMPORT)", price: 520, code: "RUS" },
    { name: "Qozog'iston (IMPORT)", price: 480, code: "KAZ" },
    { name: "Tojikiston (IMPORT)", price: 440, code: "TAJ" }
];

function showRegionSelector(action) {
    const modal = document.getElementById('regionModal');
    const actionInput = document.getElementById('selectedAction');
    actionInput.value = action;
    
    if (modal) {
        modal.classList.add('active');
        renderRegions(uzbekRegions);
        document.getElementById('regionSearch').value = '';
    }
}

function closeRegionSelector() {
    const modal = document.getElementById('regionModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function renderRegions(regions) {
    const regionList = document.getElementById('regionList');
    const action = document.getElementById('selectedAction').value;
    const actionText = action === 'buy' ? 'Sotib olish' : 'Sotish';
    
    if (regionList) {
        if (regions.length === 0) {
            regionList.innerHTML = '<div class="no-results">Hech qanday viloyat topilmadi</div>';
            return;
        }
        
        regionList.innerHTML = regions.map(region => `
            <div class="region-item" onclick="selectRegion('${region.name}', ${region.price}, '${action}')">
                <div>
                    <span class="region-name">${region.name}</span>
                </div>
                <div>
                    <span class="region-price">${region.price} so'm/kWh</span>
                    <span class="region-action">${actionText}</span>
                </div>
            </div>
        `).join('');
    }
}

function searchRegions() {
    const searchTerm = document.getElementById('regionSearch').value.toLowerCase();
    const filteredRegions = uzbekRegions.filter(region => 
        region.name.toLowerCase().includes(searchTerm)
    );
    renderRegions(filteredRegions);
}

function selectRegion(regionName, price, action) {
    closeRegionSelector();
    
    const actionText = action === 'buy' ? 'sotib olish' : 'sotish';
    const message = `${regionName} viloyatida elektr energiyasini ${actionText} uchun tanlandingiz!\n\nJoriy narx: ${price} so'm/kWh`;
    
    showNotification(message, 'success');
    
    // Store selected region in localStorage
    localStorage.setItem('selectedRegion', JSON.stringify({
        name: regionName,
        price: price,
        action: action,
        timestamp: new Date().toISOString()
    }));
    
    // Show buy/sell modal based on action
    setTimeout(() => {
        showTradeModal(regionName, price, action);
    }, 500);
}

function showTradeModal(regionName, price, action) {
    const modal = document.createElement('div');
    modal.className = 'region-modal active';
    modal.innerHTML = `
        <div class="region-modal-content">
            <span class="region-close" onclick="this.closest('.region-modal').remove()">&times;</span>
            <h3>${action === 'buy' ? 'Elektr Sotib Olish' : 'Elektr Sotish'}</h3>
            <p>${regionName} viloyati uchun</p>
            
            <div style="text-align: center; margin: 2rem 0;">
                <div style="font-size: 3rem; font-weight: 800; color: var(--gold);">${price} so'm</div>
                <div style="color: var(--text-muted);">1 kWh narxi</div>
            </div>
            
            <div class="form-group">
                <input type="number" id="tradeAmount" placeholder="Miqdor (kWh)" min="1" value="100">
            </div>
            
            <div class="form-group">
                <input type="text" id="tradePhone" placeholder="Telefon raqamingiz" required>
            </div>
            
            <button class="btn-primary" style="width: 100%; margin-top: 1rem;" onclick="processTrade('${regionName}', ${price}, '${action}')">
                <i class="fas fa-${action === 'buy' ? 'shopping-cart' : 'dollar-sign'}"></i>
                ${action === 'buy' ? 'Sotib Olish' : 'Sotish'}
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function processTrade(regionName, price, action) {
    const amount = document.getElementById('tradeAmount').value;
    const phone = document.getElementById('tradePhone').value;
    
    if (!amount || amount <= 0) {
        showNotification('Iltimos, miqdorni kiriting!', 'error');
        return;
    }
    
    if (!phone) {
        showNotification('Iltimos, telefon raqamingizni kiriting!', 'error');
        return;
    }
    
    const total = amount * price;
    const actionText = action === 'buy' ? 'sotib olmoqchi' : 'sotmoqchi';
    
    showNotification(
        `${regionName} uchun ${amount} kWh ${actionText}!\nJami: ${total.toLocaleString()} so'm`,
        'success'
    );
    
    // Close modal
    document.querySelectorAll('.region-modal').forEach(modal => modal.remove());
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('region-modal')) {
        e.target.classList.remove('active');
    }
});
