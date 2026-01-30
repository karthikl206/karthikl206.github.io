// ================================
// INITIALIZE AFTER DOM LOAD
// ================================
document.addEventListener("DOMContentLoaded", function () {

    // ================================
    // PARTICLES BACKGROUND
    // ================================
    if (typeof particlesJS !== "undefined") {
        particlesJS("particles-js", {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: "#38bdf8" },
                shape: { type: "circle" },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#38bdf8",
                    opacity: 0.4,
                    width: 1
                },
                move: { enable: true, speed: 2 }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" },
                    resize: true
                },
                modes: {
                    repulse: { distance: 100, duration: 0.4 },
                    push: { particles_nb: 4 }
                }
            },
            retina_detect: true
        });
    }

    // ================================
    // FADE-IN OBSERVER
    // ================================
    const fadeElements = document.querySelectorAll(".fade");

    const fadeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    fadeElements.forEach(el => fadeObserver.observe(el));

    // ================================
    // GLITCH EFFECT
    // ================================
    const glitchText = document.querySelector(".glitch");
    if (glitchText) {
        setInterval(() => {
            glitchText.classList.toggle("glitch-active");
        }, 3000);
    }

    // ================================
    // SKILL ORBIT ROTATION
    // ================================
    const orbitRing = document.querySelector(".orbit-ring");
    if (orbitRing) {
        let rotation = 0;
        setInterval(() => {
            rotation += 0.3;
            orbitRing.style.transform = `rotate(${rotation}deg)`;
        }, 30);
    }

    // ================================
    // COUNTER ANIMATION (FIXED)
    // ================================
    const counters = document.querySelectorAll(".stat-number");

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute("data-target");
                let count = 0;
                const speed = target / 100;

                const update = () => {
                    if (count < target) {
                        count += speed;
                        counter.innerText = Math.ceil(count);
                        requestAnimationFrame(update);
                    } else {
                        counter.innerText = target;
                    }
                };

                update();
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // ================================
    // DATA WAVE CANVAS
    // ================================
    const canvas = document.getElementById("data-wave");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let waveTime = 0;

        function drawWave() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 2;
            ctx.beginPath();

            for (let x = 0; x < canvas.width; x++) {
                const y =
                    canvas.height / 2 +
                    Math.sin((x + waveTime) * 0.01) * 40;
                ctx.lineTo(x, y);
            }

            ctx.stroke();
            waveTime += 2;
            requestAnimationFrame(drawWave);
        }

        drawWave();
    }

    // ================================
    // TIMELINE STAGGER ANIMATION
    // ================================
    const timelineItems = document.querySelectorAll(".timeline-item");

    const timelineObserver = new IntersectionObserver(entries => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateX(0)";
            }
        });
    }, { threshold: 0.2 });

    timelineItems.forEach((item, index) => {
        item.style.opacity = "0";
        item.style.transform = "translateX(-50px)";
        item.style.transition = "all 0.6s ease";
        timelineObserver.observe(item);
    });

    // ================================
    // SKILL PROGRESS BARS (FIXED)
    // ================================
    const progressBars = document.querySelectorAll(".skill-progress");

    const progressObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute("data-width");
                bar.style.width = width + "%";
                progressObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => {
        bar.style.width = "0%";
        bar.style.transition = "width 1.5s ease";
        progressObserver.observe(bar);
    });

    // ================================
    // PROJECT MODALS (UPDATED)
    // ================================
    const projectCards = document.querySelectorAll(".project-card");
    const modals = document.querySelectorAll(".modal");

    projectCards.forEach(card => {
        card.addEventListener("click", function () {
            const targetId = this.getAttribute("data-target");
            if (!targetId) return;

            const modal = document.getElementById(targetId);
            if (modal) modal.style.display = "block";
        });
    });

    modals.forEach(modal => {
        const closeBtn = modal.querySelector(".close");
        if (closeBtn) {
            closeBtn.addEventListener("click", () => {
                modal.style.display = "none";
            });
        }

        window.addEventListener("click", e => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    });

});
// TAB SWITCH SYSTEM
function openTab(tabId) {
    document.querySelectorAll(".tab-content").forEach(tab => {
        tab.classList.remove("active");
    });

    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active");
    event.target.classList.add("active");
}
const radarCanvas = document.getElementById("skillRadar");

if (radarCanvas) {
    const ctx = radarCanvas.getContext("2d");

    const labels = ["Python", "Java", "SQL", "ML", "Backend"];
    const values = [95, 88, 92, 90, 85];

    const centerX = 200;
    const centerY = 200;
    const radius = 120;
    const points = values.length;

    let animationProgress = 0;

    function drawRadar() {
        ctx.clearRect(0, 0, 400, 400);

        ctx.beginPath();

        for (let i = 0; i < points; i++) {
            const angle = (Math.PI * 2 / points) * i;
            const valueRadius =
                (values[i] / 100) * radius * animationProgress;

            const x = centerX + valueRadius * Math.cos(angle - Math.PI / 2);
            const y = centerY + valueRadius * Math.sin(angle - Math.PI / 2);

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.closePath();
        ctx.fillStyle = "rgba(56,189,248,0.3)";
        ctx.fill();
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.stroke();

        if (animationProgress < 1) {
            animationProgress += 0.02;
            requestAnimationFrame(drawRadar);
        }
    }

    drawRadar();
}


document.querySelectorAll(".skill-card").forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * 10;
        const rotateY = ((x / rect.width) - 0.5) * -10;

        card.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0)";
    });
});
