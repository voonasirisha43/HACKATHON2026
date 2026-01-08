document.addEventListener('DOMContentLoaded', () => {

    // --- Enhanced Particle System with Magic Effects ---
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');

    let particlesArray = [];
    let floatingOrbs = [];
    let cursorTrail = [];
    let mouse = { x: null, y: null };

    // Track mouse position
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;

        // Create sparkle trail
        if (Math.random() < 0.3) {
            cursorTrail.push(new Sparkle(e.x, e.y));
        }
    });

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Enhanced Particle with mouse interaction
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.baseX = this.x;
            this.baseY = this.y;
            this.speedX = (Math.random() * 0.5) - 0.25;
            this.speedY = (Math.random() * 0.5) - 0.25;
            this.density = (Math.random() * 30) + 1;

            // Magic colors - gold, purple, cyan
            const colors = [
                'rgba(238, 186, 48, ',
                'rgba(176, 38, 255, ',
                'rgba(0, 240, 255, ',
                'rgba(255, 255, 255, '
            ];
            this.colorBase = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            // Mouse interaction
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            let forceDirectionX = dx / distance;
            let forceDirectionY = dy / distance;
            let maxDistance = 150;
            let force = (maxDistance - distance) / maxDistance;
            let directionX = forceDirectionX * force * this.density;
            let directionY = forceDirectionY * force * this.density;

            if (distance < maxDistance) {
                this.x -= directionX;
                this.y -= directionY;
            } else {
                if (this.x !== this.baseX) {
                    let dx = this.x - this.baseX;
                    this.x -= dx / 10;
                }
                if (this.y !== this.baseY) {
                    let dy = this.y - this.baseY;
                    this.y -= dy / 10;
                }
            }

            this.x += this.speedX;
            this.y += this.speedY;

            // Wrap around screen
            if (this.x > canvas.width) this.baseX = this.x = 0;
            if (this.x < 0) this.baseX = this.x = canvas.width;
            if (this.y > canvas.height) this.baseY = this.y = 0;
            if (this.y < 0) this.baseY = this.y = canvas.height;
        }

        draw() {
            // Add glow effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.colorBase + this.opacity + ')';
            ctx.fillStyle = this.colorBase + this.opacity + ')';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    // Floating Magical Orbs
    class MagicOrb {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 15 + 10;
            this.speedX = (Math.random() * 0.8) - 0.4;
            this.speedY = (Math.random() * 0.8) - 0.4;
            this.hue = Math.random() * 360;
            this.pulseSpeed = Math.random() * 0.02 + 0.01;
            this.pulse = 0;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.pulse += this.pulseSpeed;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            const pulseFactor = Math.sin(this.pulse) * 0.3 + 0.7;
            const currentSize = this.size * pulseFactor;

            // Outer glow
            const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, currentSize);
            gradient.addColorStop(0, `hsla(${this.hue}, 100%, 70%, 0.4)`);
            gradient.addColorStop(0.5, `hsla(${this.hue}, 100%, 50%, 0.2)`);
            gradient.addColorStop(1, `hsla(${this.hue}, 100%, 30%, 0)`);

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(this.x, this.y, currentSize * 2, 0, Math.PI * 2);
            ctx.fill();

            // Inner bright core
            ctx.fillStyle = `hsla(${this.hue}, 100%, 90%, 0.6)`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, currentSize * 0.3, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Cursor Sparkle Trail
    class Sparkle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 2;
            this.speedY = (Math.random() - 0.5) * 2;
            this.life = 100;
            this.colors = ['#eeba30', '#b026ff', '#00f0ff', '#ffffff'];
            this.color = this.colors[Math.floor(Math.random() * this.colors.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.life -= 2;
            this.size *= 0.98;
        }

        draw() {
            ctx.save();
            ctx.shadowBlur = 5;
            ctx.shadowColor = this.color;
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.life / 100;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    function initParticles() {
        particlesArray = [];
        const numberOfParticles = (canvas.width * canvas.height) / 10000;
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }

        // Create magical orbs
        floatingOrbs = [];
        for (let i = 0; i < 8; i++) {
            floatingOrbs.push(new MagicOrb());
        }
    }
    initParticles();

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Animate and draw all particles
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }

        // Animate floating orbs
        for (let i = 0; i < floatingOrbs.length; i++) {
            floatingOrbs[i].update();
            floatingOrbs[i].draw();
        }

        // Animate cursor trail
        for (let i = cursorTrail.length - 1; i >= 0; i--) {
            cursorTrail[i].update();
            cursorTrail[i].draw();

            if (cursorTrail[i].life <= 0) {
                cursorTrail.splice(i, 1);
            }
        }

        requestAnimationFrame(animateParticles);
    }
    animateParticles();


    // --- Mobile Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });


    // --- House Data & Modals ---
    const houseData = {
        gryffindor: {
            name: 'Gryffindor',
            color: '#ae0001',
            crest: '🦁',
            ideas: [
                { title: 'Disaster Rescue Magic App', desc: 'Real-time coordination for disaster relief teams.', tech: 'Flutter, Firebase, Maps API' },
                { title: 'Emergency Spell Simulator', desc: 'VR training for first responders.', tech: 'Unity, C#, Oculus SDK' },
                { title: 'Hero Mission Tracker', desc: 'Gamified volunteering platform.', tech: 'React, Node.js, MongoDB' }
            ]
        },
        hufflepuff: {
            name: 'Hufflepuff',
            color: '#ecb939',
            crest: '🦡',
            ideas: [
                { title: 'Magical Task Scheduler', desc: 'Fair workload distribution for teams.', tech: 'Vue.js, Python Flask' },
                { title: 'Potion Supply Manager', desc: 'Inventory management for community pantries.', tech: 'Java, Spring Boot, SQL' },
                { title: 'Community Help Platform', desc: 'Connecting neighbors for mutual aid.', tech: 'React Native, Expo' }
            ]
        },
        ravenclaw: {
            name: 'Ravenclaw',
            color: '#222f5b',
            crest: '🦅',
            ideas: [
                { title: 'Spell Learning Platform', desc: 'AI-powered adaptive learning system.', tech: 'Next.js, OpenAI API' },
                { title: 'Wizard Quiz Arena', desc: 'Real-time multiplayer knowledge battle.', tech: 'Socket.io, Express, Redis' },
                { title: 'Smart Study Planner', desc: 'Optimizes study schedules using algorithms.', tech: 'Python, Pandas, React' }
            ]
        },
        slytherin: {
            name: 'Slytherin',
            color: '#2a623d',
            crest: '🐍',
            ideas: [
                { title: 'Resource Optimization Tool', desc: 'Maximize efficiency in supply chains.', tech: 'Go, PostgreSQL, Docker' },
                { title: 'Strategy Puzzle Game', desc: 'Complex problem-solving challenges.', tech: 'Godot Engine, GDScript' },
                { title: 'Competitive Rank System', desc: 'Leaderboard logic for competitive events.', tech: 'Elixir, Phoenix' }
            ]
        },
        open: {
            name: 'Open Innovation House',
            color: '#b026ff',
            crest: '🔮',
            isSpecial: true,
            ideas: [
                { title: 'AI-powered Campus Assistant', desc: 'Chatbot for student services.', tech: 'RAG, LangChain' },
                { title: 'Smart City Solution', desc: 'IoT based monitoring for urban areas.', tech: 'IoT, Arduino, MQTT' },
                { title: 'Mental Health Support App', desc: 'Anonymous support and tracking.', tech: 'Mobile App, Secure Backend' },
                { title: 'Blockchain Certification', desc: 'Verifiable digital certificates.', tech: 'Solidity, Ethereum' },
                { title: 'AR/VR Learning', desc: 'Immersive educational experiences.', tech: 'WebXR, Three.js' }
            ]
        }
    };

    const modal = document.getElementById('modal-container');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal');
    const houseCards = document.querySelectorAll('.house-card');
    const openBtn = document.getElementById('open-oi-modal');

    function openModal(houseKey) {
        const data = houseData[houseKey];
        if (!data) return;

        const ideasHtml = data.ideas.map(idea => `
            <div class="modal-project-card" style="border-left-color: ${data.color}">
                <div class="modal-project-title">${idea.title}</div>
                <div>${idea.desc}</div>
                <small class="modal-tech-stack">⚡ ${idea.tech}</small>
            </div>
        `).join('');

        modalBody.innerHTML = `
            <div class="modal-house-header">
                <div class="modal-house-crest">${data.crest}</div>
                <h2 style="color: ${data.color}; text-shadow: 0 0 10px ${data.color}40;">${data.name}</h2>
                <p style="color: #aaa; margin-top: 5px;">${data.isSpecial ? 'Break boundaries. Innovate freely.' : 'Suggested Projects'} </p>
            </div>
            <div class="modal-ideas-list">
                ${ideasHtml}
            </div>
        `;

        modal.classList.add('active');
    }

    houseCards.forEach(card => {
        card.addEventListener('click', () => {
            const house = card.getAttribute('data-house');
            openModal(house);
        });
    });

    openBtn.addEventListener('click', () => {
        openModal('open');
    });

    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });


    // --- FAQ Accordion ---
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = item.querySelector('.faq-answer');

            // Close others
            document.querySelectorAll('.faq-item.active').forEach(activeItem => {
                if (activeItem !== item) {
                    activeItem.classList.remove('active');
                    activeItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            item.classList.toggle('active');
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = null;
            }
        });
    });


    // --- Form Submission ---
    const form = document.querySelector('.register-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;

        btn.innerText = '⚡ Casting Spell...';
        btn.style.background = '#4CAF50';

        setTimeout(() => {
            alert('✨ Owl Sent! You have successfully registered.');
            form.reset();
            btn.innerText = originalText;
            btn.style.background = '';
        }, 1500);
    });


    // --- Scroll Reveal Magic ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');

                // Add staggered animation to children
                const children = entry.target.querySelectorAll('.house-card, .timeline-item, .rule-card, .faq-item');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.animation = `fadeInUp 0.6s ease-out forwards`;
                        child.style.opacity = '1';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section, .oi-card').forEach(section => {
        observer.observe(section);
    });

    // Add initial hidden state
    document.querySelectorAll('.house-card, .timeline-item, .rule-card, .faq-item').forEach(item => {
        item.style.opacity = '0';
    });

});
