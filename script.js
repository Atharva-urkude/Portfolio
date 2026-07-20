// --- LOADING ANIMATION LOGIC ---
document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader-wrapper');
    const wave = document.getElementById('wave');
    const percentText = document.getElementById('loading-percent');
    
    let progress = 0;
    
    // Simulate loading
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 3) + 1;
        if (progress > 100) progress = 100;
        
        percentText.innerText = progress;
        
        // Map progress (0-100) to wave bottom position (-160% to -10%)
        const waveHeight = -160 + (progress * 1.5); 
        wave.style.bottom = `${waveHeight}%`;
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }, 600);
        }
    }, 30);
});

// 4-Layer Wave Logic inside Cards
document.querySelectorAll('.card').forEach(card => {
    const waveBox = document.createElement('div');
    waveBox.className = 'wave-overlay';
    waveBox.innerHTML = `
        <div class="wave-layer layer-1"></div>
        <div class="wave-layer layer-2"></div>
        <div class="wave-layer layer-3"></div>
        <div class="wave-layer layer-4"></div>
    `;
    card.appendChild(waveBox);
});

// Simple SPA Routing Logic
function router(pageId) {
    document.querySelectorAll('.page-section').forEach(el => {
        el.classList.remove('active');
        setTimeout(() => { if(!el.classList.contains('active')) el.style.display = 'none'; }, 400);
    });
    const target = document.getElementById(pageId);
    target.style.display = 'block';
    setTimeout(() => target.classList.add('active'), 50);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Fullscreen Menu Toggle
function toggleMenu() {
    document.querySelector('.hamburger').classList.toggle('open');
    document.getElementById('fullscreen-menu').classList.toggle('active');
}

function downloadCV() {
    alert("Starting download for Atharva_Urkude_CV.pdf");
}

// Parallax Effect for Background Orb
document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const bgOrb = document.getElementById('parallax-orb');
    const moveX = (clientX - window.innerWidth / 2) * 0.05;
    const moveY = (clientY - window.innerHeight / 2) * 0.05;
    bgOrb.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// Live Local Time Display
setInterval(() => {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    const el = document.querySelector('.time-display');
    if(el) el.innerText = timeString;
}, 1000);

// Intersection Observers for Scroll Animations
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Terminal Typing Effect
                if (entry.target.classList.contains('code-terminal-card')) {
                    const lines = entry.target.querySelectorAll('.code-line');
                    lines.forEach((line, index) => setTimeout(() => line.classList.add('typed'), index * 300));
                }
                
                // Progress Bar Fill Effect
                if (entry.target.classList.contains('figma-card')) {
                    const bars = entry.target.querySelectorAll('.skill-bar-fill');
                    bars.forEach(bar => void bar.offsetWidth); 
                }
                
                // Number Counter Animation
                if (entry.target.classList.contains('stats-card')) {
                     const counters = entry.target.querySelectorAll('.counter');
                     counters.forEach(counter => {
                         const target = +counter.getAttribute('data-target');
                         let current = 0;
                         const increment = target / 75;
                         const updateCounter = () => {
                             current += increment;
                             if(current < target) {
                                 counter.innerText = Math.ceil(current) + "+";
                                 setTimeout(updateCounter, 20);
                             } else {
                                 counter.innerText = target + "+";
                             }
                         };
                         updateCounter();
                     });
                     observer.unobserve(entry.target);
                }
            }
        });
    }, { threshold: 0.15 });
    
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});