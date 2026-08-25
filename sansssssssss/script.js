/* =========================================================
   SANSKAR PUROHIT — PORTFOLIO INTERACTIONS
========================================================= */

const FORM_ENDPOINT = "https://formspree.io/f/mwlewjqy";

document.addEventListener("DOMContentLoaded", () => {
    initializeLoader();
    initializeTyping();
    initializeHeroVideo();
    initializeNavbar();
    initializeMobileMenu();
    initializeTheme();
    initializeSettingsPanel();
    initializeScrollReveal();
    initializeParticles();
    initializeCursor();
    initializeScrollProgress();
    initializeProjectFilter();
    initializeBackToTop();
    initializeCurrentYear();
    initializeContactForm();
    initializeActiveNavigation();
    initializeCardTilt();
});

/* Loader */
function initializeLoader() {
    const loader = document.getElementById("pageLoader");
    if (!loader) return;

    window.addEventListener("load", () => {
        window.setTimeout(() => loader.classList.add("hidden"), 500);
    });
}

/* Hero typing */
function initializeTyping() {
    const element = document.getElementById("typingText");
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const phrases = [
        "2nd Year B.Tech Computer Science / AI-ML Student",
        "Software Development Enthusiast",
        "AI & Data Explorer",
        "Problem Solver",
        "Future AI Engineer"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
        const phrase = phrases[phraseIndex];

        if (!deleting) {
            charIndex += 1;
            element.textContent = phrase.slice(0, charIndex);

            if (charIndex === phrase.length) {
                deleting = true;
                window.setTimeout(tick, 1700);
                return;
            }
        } else {
            charIndex -= 1;
            element.textContent = phrase.slice(0, charIndex);

            if (charIndex === 0) {
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            }
        }

        window.setTimeout(tick, deleting ? 32 : 58);
    };

    tick();
}

/* Hero background video */
function initializeHeroVideo() {
    const video = document.querySelector(".hero-video");
    if (!video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMotionPreference = () => {
        if (reduceMotion.matches) {
            video.pause();
            video.removeAttribute("autoplay");
        } else {
            video.play().catch(() => {
                /* Autoplay can be blocked until user interaction; poster covers this. */
            });
        }
    };

    syncMotionPreference();
    reduceMotion.addEventListener?.("change", syncMotionPreference);
}

/* Theme + font preferences */
function initializeTheme() {
    const root = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle?.querySelector(".theme-icon");
    const themeLabel = themeToggle?.querySelector(".theme-toggle-label");
    const themeOptions = document.querySelectorAll("[data-theme-choice]");
    const fontOptions = document.querySelectorAll("[data-font]");

    const allowedThemes = ["dark", "light"];
    const allowedFonts = ["Inter", "Poppins", "Roboto", "Montserrat", "Space Grotesk"];

    const savedTheme = localStorage.getItem("portfolio-theme");
    const savedFont = localStorage.getItem("portfolio-font");

    const applyTheme = theme => {
        const nextTheme = allowedThemes.includes(theme) ? theme : "dark";
        root.dataset.theme = nextTheme;
        localStorage.setItem("portfolio-theme", nextTheme);

        if (themeToggle) {
            const lightMode = nextTheme === "light";
            themeToggle.setAttribute("aria-pressed", String(lightMode));
            themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark mode" : "Switch to light mode");
            if (themeIcon) themeIcon.textContent = lightMode ? "☾" : "☼";
            if (themeLabel) themeLabel.textContent = lightMode ? "Dark" : "Light";
        }

        themeOptions.forEach(option => {
            option.classList.toggle("active", option.dataset.themeChoice === nextTheme);
        });

        window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: { theme: nextTheme } }));
    };

    const applyFont = font => {
        const nextFont = allowedFonts.includes(font) ? font : "Inter";
        root.dataset.font = nextFont;
        localStorage.setItem("portfolio-font", nextFont);
        fontOptions.forEach(option => {
            option.classList.toggle("active", option.dataset.font === nextFont);
        });
    };

    applyTheme(savedTheme || root.dataset.theme || "dark");
    applyFont(savedFont || root.dataset.font || "Inter");

    themeToggle?.addEventListener("click", () => {
        applyTheme(root.dataset.theme === "light" ? "dark" : "light");
    });

    themeOptions.forEach(option => {
        option.addEventListener("click", () => applyTheme(option.dataset.themeChoice));
    });

    fontOptions.forEach(option => {
        option.addEventListener("click", () => applyFont(option.dataset.font));
    });
}

/* Settings drawer */
function initializeSettingsPanel() {
    const panel = document.getElementById("settingsPanel");
    const toggle = document.getElementById("settingsToggle");
    const closeButton = document.getElementById("settingsClose");
    const backdrop = document.getElementById("settingsBackdrop");

    if (!panel || !toggle || !closeButton || !backdrop) return;

    const setOpen = open => {
        panel.classList.toggle("open", open);
        panel.setAttribute("aria-hidden", String(!open));
        toggle.setAttribute("aria-expanded", String(open));
        backdrop.hidden = !open;
        document.body.classList.toggle("settings-open", open);
        if (open) closeButton.focus();
    };

    toggle.addEventListener("click", () => {
        setOpen(!panel.classList.contains("open"));
    });

    closeButton.addEventListener("click", () => setOpen(false));
    backdrop.addEventListener("click", () => setOpen(false));

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && panel.classList.contains("open")) {
            setOpen(false);
            toggle.focus();
        }
    });
}

/* Navbar */
function initializeNavbar() {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;

    const update = () => navbar.classList.toggle("scrolled", window.scrollY > 35);
    window.addEventListener("scroll", update, { passive: true });
    update();
}

/* Mobile menu */
function initializeMobileMenu() {
    const menu = document.getElementById("mobileMenu");
    const navigation = document.getElementById("navigation");
    if (!menu || !navigation) return;

    const close = () => {
        navigation.classList.remove("open");
        menu.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-label", "Open navigation menu");
        document.body.classList.remove("menu-open");
    };

    menu.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        menu.classList.toggle("open", isOpen);
        menu.setAttribute("aria-expanded", String(isOpen));
        menu.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        document.body.classList.toggle("menu-open", isOpen);
    });

    navigation.querySelectorAll(".nav-link, .nav-github").forEach(link => link.addEventListener("click", close));

    window.addEventListener("resize", () => {
        if (window.innerWidth > 860) close();
    });
}

/* Active navigation */
function initializeActiveNavigation() {
    const links = [...document.querySelectorAll(".nav-link")];
    const sections = [...document.querySelectorAll("main section[id]")];
    if (!links.length || !sections.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

    sections.forEach(section => observer.observe(section));
}

/* Scroll reveal */
function initializeScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
        elements.forEach(el => el.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12 });

    elements.forEach(element => observer.observe(element));
}

/* Cursor glow */
function initializeCursor() {
    const glow = document.getElementById("cursorGlow");
    if (!glow || window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let mouseX = -300;
    let mouseY = -300;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener("mousemove", event => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        glow.style.opacity = "1";
    }, { passive: true });

    const animate = () => {
        currentX += (mouseX - currentX) * 0.09;
        currentY += (mouseY - currentY) * 0.09;
        glow.style.left = `${currentX}px`;
        glow.style.top = `${currentY}px`;
        requestAnimationFrame(animate);
    };

    animate();
}

/* Scroll progress */
function initializeScrollProgress() {
    const progress = document.getElementById("scrollProgress");
    if (!progress) return;

    let ticking = false;

    const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
        ticking = false;
    };

    window.addEventListener("scroll", () => {
        if (!ticking) {
            requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });

    update();
}

/* Lightweight particles */
function initializeParticles() {
    const canvas = document.getElementById("particleCanvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];

    const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.max(14, Math.min(Math.floor((width * height) / 38000), 42));
        particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 1.05 + .22,
            vx: (Math.random() - .5) * .14,
            vy: (Math.random() - .5) * .14,
            a: Math.random() * .13 + .03
        }));
    };

    let particleColor = "201,106,62";

    const updateParticleColor = () => {
        particleColor = document.documentElement.dataset.theme === "light"
            ? "176,82,44"
            : "201,106,62";
    };

    window.addEventListener("portfolio-theme-change", updateParticleColor);
    updateParticleColor();

    const draw = () => {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < -5) p.x = width + 5;
            if (p.x > width + 5) p.x = -5;
            if (p.y < -5) p.y = height + 5;
            if (p.y > height + 5) p.y = -5;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${particleColor},${p.a})`;
            ctx.fill();
        });

        requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize, { passive: true });
    resize();
    draw();
}

/* Project filtering */
function initializeProjectFilter() {
    const buttons = document.querySelectorAll(".filter-btn");
    const projects = document.querySelectorAll(".project-card");
    if (!buttons.length || !projects.length) return;

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;

            buttons.forEach(btn => btn.classList.toggle("active", btn === button));

            projects.forEach(project => {
                const shouldShow = filter === "all" || project.dataset.category === filter;
                project.classList.toggle("hidden", !shouldShow);
            });
        });
    });
}

/* Subtle desktop card tilt */
function initializeCardTilt() {
    if (window.innerWidth < 900 || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return;

    const cards = document.querySelectorAll(".skill-card, .project-card, .education-card, .achievement-card");

    cards.forEach(card => {
        card.addEventListener("mousemove", event => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - .5;
            const y = (event.clientY - rect.top) / rect.height - .5;
            card.style.transform = `perspective(1000px) rotateX(${y * -2.2}deg) rotateY(${x * 2.2}deg) translateY(-4px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}

/* Back to top */
function initializeBackToTop() {
    const button = document.getElementById("backToTop");
    if (!button) return;

    const update = () => button.classList.toggle("show", window.scrollY > 650);
    window.addEventListener("scroll", update, { passive: true });
    button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    update();
}

/* Year */
function initializeCurrentYear() {
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
}

/* Real contact form via Formspree */
function initializeContactForm() {
    const form = document.getElementById("contactForm");
    const button = document.getElementById("submitButton");
    const status = document.getElementById("formStatus");

    if (!form || !button || !status) return;

    const nameInput = document.getElementById("visitorName");
    const emailInput = document.getElementById("visitorEmail");
    const subjectInput = document.getElementById("visitorSubject");
    const messageInput = document.getElementById("visitorMessage");

    if (!nameInput || !emailInput || !subjectInput || !messageInput) {
        console.error("Contact form fields are missing.");
        return;
    }

    form.action = FORM_ENDPOINT;
    form.method = "POST";

    const setStatus = (message, type = "") => {
        status.textContent = message;
        status.className = `form-status ${type}`.trim();
        status.hidden = !message;
    };

    const setFieldError = (input, hasError) => {
        input.classList.toggle("input-error", hasError);
        if (hasError) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
    };

    const clearErrors = () => {
        [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
            setFieldError(input, false);
        });
    };

    const validEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        input.addEventListener("input", () => {
            setFieldError(input, false);
            if (status.classList.contains("error")) setStatus("");
        });
    });

    form.addEventListener("submit", async event => {
        event.preventDefault();

        clearErrors();
        setStatus("");

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        let hasError = false;

        if (name.length < 2) {
            setFieldError(nameInput, true);
            hasError = true;
        }

        if (!validEmail(email)) {
            setFieldError(emailInput, true);
            hasError = true;
        }

        if (subject.length < 2) {
            setFieldError(subjectInput, true);
            hasError = true;
        }

        if (message.length < 10) {
            setFieldError(messageInput, true);
            hasError = true;
        }

        if (hasError) {
            setStatus("Please check the highlighted fields and try again.", "error");
            return;
        }

        const originalLabel = button.querySelector(".submit-label");
        const originalText = originalLabel ? originalLabel.textContent : "Send Message";

        button.disabled = true;
        button.setAttribute("aria-busy", "true");
        if (originalLabel) originalLabel.textContent = "Sending…";
        setStatus("Sending your message…", "loading");

        try {
            const formData = new FormData(form);

            // Lets you reply directly to the visitor from your email.
            formData.set("_replyto", email);

            // Gives the received email a useful subject line.
            formData.set("_subject", `Portfolio Contact: ${subject}`);

            const response = await fetch(FORM_ENDPOINT, {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json"
                }
            });

            let result = {};
            try {
                result = await response.json();
            } catch (_) {
                result = {};
            }

            if (!response.ok) {
                const detail = Array.isArray(result.errors)
                    ? result.errors.map(error => error.message).join(" ")
                    : "";
                throw new Error(detail || "Form submission failed.");
            }

            form.reset();
            clearErrors();
            setStatus("Message sent successfully. Thanks for reaching out!", "success");

            window.setTimeout(() => {
                if (status.classList.contains("success")) setStatus("");
            }, 7000);
        } catch (error) {
            console.error("Contact form error:", error);
            setStatus("Something went wrong. Please try again or email me directly.", "error");
        } finally {
            button.disabled = false;
            button.removeAttribute("aria-busy");
            if (originalLabel) originalLabel.textContent = originalText;
        }
    });
}

/* Console */
console.log("%cSANSKAR PUROHIT", "color:#b0522c;font-size:22px;font-weight:700;");
console.log("%cB.Tech CSE • AI/ML • SOFTWARE • DATA", "color:#a9adb5;font-size:12px;");
console.log("%cPortfolio system initialized.", "color:#7d838c;font-size:12px;");
