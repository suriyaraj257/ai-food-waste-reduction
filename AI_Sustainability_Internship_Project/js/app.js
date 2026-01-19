/**
 * FoodSaver AI - Application JavaScript
 * Campus Food Waste Intelligence System
 * 1M1B x IBM SkillsBuild AI for Sustainability Internship
 */

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavigation();
    initParticles();
    initScrollAnimations();
    initCounters();
    initDemo();
    setDefaultDate();
});

// Loader
function initLoader() {
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 2200);
    });
}

// Navigation
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 100;
        sections.forEach(section => {
            const id = section.getAttribute('id');
            const offset = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPos >= offset && scrollPos < offset + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// Particles
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section-header, .about-card, .stakeholder, .stat-item, .gap-item, .feature-item, .reason-card, .user-card, .workflow-step, .approach-card, .rai-card, .impact-category, .phase-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add animation class
    const style = document.createElement('style');
    style.textContent = '.animate-in { opacity: 1 !important; transform: translateY(0) !important; }';
    document.head.appendChild(style);
}

// Animated Counters
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// Set Default Date
function setDefaultDate() {
    const dateInput = document.getElementById('demo-date');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.value = tomorrow.toISOString().split('T')[0];
    }
}

// Demo Section
function initDemo() {
    const form = document.getElementById('prediction-form');
    const attendanceSlider = document.getElementById('demo-attendance');
    const attendanceValue = document.getElementById('attendance-value');
    const resultsContainer = document.getElementById('prediction-results');

    if (attendanceSlider && attendanceValue) {
        attendanceSlider.addEventListener('input', () => {
            attendanceValue.textContent = attendanceSlider.value + ' students';
        });
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            generatePrediction();
        });
    }
}

function generatePrediction() {
    const resultsContainer = document.getElementById('prediction-results');
    const date = document.getElementById('demo-date').value;
    const attendance = parseInt(document.getElementById('demo-attendance').value);
    const weather = document.getElementById('demo-weather').value;
    const event = document.getElementById('demo-event').value;
    
    // Get selected menu items
    const menuItems = [];
    document.querySelectorAll('.checkbox-group input:checked').forEach(cb => {
        menuItems.push(cb.value);
    });

    // Show loading
    resultsContainer.innerHTML = `
        <div class="results-placeholder">
            <div class="placeholder-icon" style="animation: pulse 1s infinite;">🧠</div>
            <p>AI analyzing patterns...</p>
        </div>
    `;

    // Simulate AI processing
    setTimeout(() => {
        const prediction = calculatePrediction(attendance, weather, event, menuItems, date);
        displayResults(prediction);
    }, 1500);
}

function calculatePrediction(attendance, weather, event, menuItems, date) {
    // Base consumption factors (kg per 100 students)
    const baseFactors = {
        rice: 5.0,
        dal: 4.0,
        curry: 4.2,
        roti: 3.5,
        curd: 2.8
    };

    // Weather modifiers
    const weatherMods = {
        sunny: { rice: 0.95, dal: 1.0, curry: 0.98, roti: 1.0, curd: 1.15 },
        cloudy: { rice: 1.0, dal: 1.0, curry: 1.0, roti: 1.0, curd: 0.95 },
        rainy: { rice: 1.1, dal: 1.05, curry: 1.08, roti: 1.05, curd: 0.8 },
        hot: { rice: 0.9, dal: 0.95, curry: 0.92, roti: 0.95, curd: 1.25 }
    };

    // Event modifiers
    const eventMods = {
        none: 1.0,
        exam: 0.75,
        fest: 1.35,
        'holiday-prev': 0.65,
        sports: 1.2
    };

    // Day of week modifier
    const dayOfWeek = new Date(date).getDay();
    const dayMods = [0.7, 0.92, 0.98, 1.0, 1.02, 0.95, 0.75]; // Sun-Sat

    const predictions = {};
    const insights = [];
    let totalQuantity = 0;

    menuItems.forEach(item => {
        const base = (baseFactors[item] || 4) * (attendance / 100);
        const weatherMod = weatherMods[weather][item] || 1;
        const eventMod = eventMods[event];
        const dayMod = dayMods[dayOfWeek];
        
        let quantity = base * weatherMod * eventMod * dayMod;
        quantity = Math.round(quantity * 10) / 10;
        
        const confidence = (0.75 + Math.random() * 0.2).toFixed(2);
        
        predictions[item] = { quantity, confidence };
        totalQuantity += quantity;
    });

    // Generate insights
    if (event === 'exam') {
        insights.push('Exam day: Expected 25% lower footfall');
    } else if (event === 'fest') {
        insights.push('College fest: Prepare 35% extra');
    } else if (event === 'holiday-prev') {
        insights.push('Day before holiday: Many students leave early');
    }

    if (weather === 'hot' || weather === 'sunny') {
        insights.push('Warm weather: Increase curd/cold items');
    } else if (weather === 'rainy') {
        insights.push('Rainy day: Hot meals preferred, reduce cold items');
    }

    if (dayOfWeek === 0 || dayOfWeek === 6) {
        insights.push('Weekend: Lower attendance expected');
    }

    if (insights.length === 0) {
        insights.push('Normal day: Follow standard preparation');
    }

    // Calculate waste risk
    let wasteRisk = 'Low';
    if (event === 'fest' || attendance > 1500) {
        wasteRisk = 'Medium';
    }
    if (event === 'holiday-prev' || dayOfWeek === 0) {
        wasteRisk = 'Low';
    }

    // Estimated savings
    const savings = Math.round((totalQuantity * 0.15) * 35);

    return { predictions, insights, wasteRisk, savings, totalQuantity };
}

function displayResults(data) {
    const resultsContainer = document.getElementById('prediction-results');
    const itemEmojis = { rice: '🍚', dal: '🍲', curry: '🥘', roti: '🫓', curd: '🥛' };
    const itemNames = { rice: 'Rice', dal: 'Dal', curry: 'Vegetable Curry', roti: 'Roti', curd: 'Curd Rice' };

    let predictionsHTML = '';
    for (const [item, pred] of Object.entries(data.predictions)) {
        predictionsHTML += `
            <div class="pred-item">
                <span class="pred-name">${itemEmojis[item] || '🍽️'} ${itemNames[item] || item}</span>
                <span class="pred-quantity">${pred.quantity} kg</span>
                <span class="pred-confidence">${Math.round(pred.confidence * 100)}% conf.</span>
            </div>
        `;
    }

    let insightsHTML = data.insights.map(i => `<li>${i}</li>`).join('');

    resultsContainer.innerHTML = `
        <div class="result-summary">
            <div class="result-box highlight">
                <span class="result-label">Total Quantity</span>
                <span class="result-value">${data.totalQuantity.toFixed(1)} kg</span>
            </div>
            <div class="result-box">
                <span class="result-label">Waste Risk</span>
                <span class="result-value ${data.wasteRisk === 'Medium' ? 'warning' : ''}">${data.wasteRisk}</span>
            </div>
            <div class="result-box">
                <span class="result-label">Estimated Savings</span>
                <span class="result-value">₹${data.savings}</span>
            </div>
            <div class="result-box highlight">
                <span class="result-label">AI Confidence</span>
                <span class="result-value">High</span>
            </div>
        </div>
        
        <div class="predictions-list">
            <h4>📋 Recommended Quantities</h4>
            ${predictionsHTML}
        </div>
        
        <div class="insights-box">
            <h4>💡 AI Insights</h4>
            <ul>${insightsHTML}</ul>
        </div>
    `;
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
