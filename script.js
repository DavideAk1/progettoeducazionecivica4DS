document.addEventListener("DOMContentLoaded", () => {
    const animatedElements = document.querySelectorAll(".animate-on-scroll");

    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => scrollObserver.observe(element));
});

// Inizializzazione Effetto 3D (Vanilla Tilt)
document.addEventListener("DOMContentLoaded", () => {
    const welcomeScreen = document.getElementById("welcome-screen");
    const siteContent = document.getElementById("site-content");

    if (welcomeScreen && siteContent && document.documentElement.classList.contains("has-welcome-screen")) {
        const startButton = document.getElementById("welcome-start");
        const skipButton = document.getElementById("welcome-skip");
        const status = document.getElementById("welcome-status");
        const bloomImage = document.getElementById("rose-bloom");
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let bloomStarted = false;
        let introFinished = false;
        let completionTimer;

        welcomeScreen.hidden = false;
        siteContent.inert = true;
        siteContent.setAttribute("aria-hidden", "true");

        if (reducedMotion) {
            startButton.textContent = "Entra nel sito";
        }

        function enterSite(roseHasBloomed = false) {
            if (introFinished) {
                return;
            }

            introFinished = true;
            window.clearTimeout(completionTimer);
            welcomeScreen.classList.remove("is-previewing", "is-loading");
            if (roseHasBloomed) {
                bloomImage.src = "rosa-sbocciata.png";
                welcomeScreen.classList.add("is-blooming");
            } else {
                welcomeScreen.classList.remove("is-blooming");
            }
            welcomeScreen.classList.add("is-leaving");

            window.setTimeout(() => {
                welcomeScreen.hidden = true;
                document.documentElement.classList.remove("has-welcome-screen");
                siteContent.inert = false;
                siteContent.removeAttribute("aria-hidden");

                if (!reducedMotion) {
                    siteContent.classList.add("is-revealing");
                    window.setTimeout(() => siteContent.classList.remove("is-revealing"), 2300);
                }

                const mainContent = siteContent.querySelector("main");
                if (mainContent) {
                    mainContent.focus({ preventScroll: true });
                }
            }, reducedMotion ? 0 : 750);
        }

        function startBloom() {
            if (introFinished || bloomStarted) {
                return;
            }

            if (reducedMotion) {
                enterSite();
                return;
            }

            bloomStarted = true;
            welcomeScreen.classList.remove("is-previewing");
            welcomeScreen.classList.add("is-loading");
            startButton.disabled = true;
            status.textContent = "Stiamo per entrare nel sito.";

            bloomImage.addEventListener("load", () => {
                if (introFinished) {
                    return;
                }

                welcomeScreen.classList.remove("is-loading");
                welcomeScreen.classList.add("is-blooming");
                bloomImage.hidden = false;
                completionTimer = window.setTimeout(() => enterSite(true), 3400);
            }, { once: true });

            bloomImage.addEventListener("error", () => {
                if (introFinished) {
                    return;
                }

                bloomStarted = false;
                bloomImage.removeAttribute("src");
                startButton.disabled = false;
                startButton.textContent = "Riprova";
                welcomeScreen.classList.remove("is-loading");
                status.textContent = "L'animazione non è disponibile. Puoi entrare subito nel sito.";
            }, { once: true });

            bloomImage.src = "rosa-sboccia.gif";
        }

        startButton.addEventListener("click", startBloom);
        skipButton.addEventListener("click", () => enterSite());
        startButton.addEventListener("pointerenter", () => {
            if (!bloomStarted && !introFinished) {
                welcomeScreen.classList.add("is-previewing");
            }
        });
        startButton.addEventListener("pointerleave", () => {
            if (!bloomStarted && !introFinished) {
                welcomeScreen.classList.remove("is-previewing");
            }
        });

        welcomeScreen.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                enterSite();
                return;
            }

            if (event.key === "Tab") {
                const focusableButtons = startButton.disabled ? [skipButton] : [startButton, skipButton];
                const firstButton = focusableButtons[0];
                const lastButton = focusableButtons[focusableButtons.length - 1];

                if (startButton.disabled && event.shiftKey && document.activeElement === startButton) {
                    event.preventDefault();
                    skipButton.focus();
                } else if (event.shiftKey && document.activeElement === firstButton) {
                    event.preventDefault();
                    lastButton.focus();
                } else if (!event.shiftKey && document.activeElement === lastButton) {
                    event.preventDefault();
                    firstButton.focus();
                }
            }
        });

        startButton.focus({ preventScroll: true });
    }

    const overlay = document.querySelector(".page-transition-overlay");
    
    // 1. Dissolvenza in entrata all'avvio della pagina
    if (overlay) {
        setTimeout(() => {
            overlay.style.opacity = "0";
        }, 100);
    }

    // 2. Gestione dei link per la transizione in uscita
    const links = document.querySelectorAll("a");
    links.forEach(link => {
        // Evita il blocco se il link apre una nuova scheda o è un'ancora (#)
        if (link.hostname === window.location.hostname && !link.getAttribute("href").startsWith("#")) {
            link.addEventListener("click", (e) => {
                e.preventDefault(); // Ferma il caricamento istantaneo
                const targetUrl = link.href;

                if (overlay) {
                    overlay.classList.add("is-exiting");
                    
                    // Attendi la fine dell'animazione CSS (500ms) prima di cambiare pagina
                    setTimeout(() => {
                        window.location.href = targetUrl;
                    }, 500);
                } else {
                    window.location.href = targetUrl;
                }
            });
        }
    });

    // 3. Animazioni al caricamento (Intersection Observer)
    const animatedElements = document.querySelectorAll(".animate-on-scroll");
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => scrollObserver.observe(element));

// 4. Gestione del Tema (Chiaro/Scuro) - ULTIMO TENTATIVO COMPLETO
    const themeToggleBtn = document.getElementById("theme-toggle");
    if (themeToggleBtn) {
        const savedTheme = localStorage.getItem("theme");

        // Configurazione iniziale all'avvio
        if (savedTheme === "light") {
            document.documentElement.setAttribute("data-theme", "light");
        } else {
            document.documentElement.removeAttribute("data-theme"); // Forza il buio di default
        }

        themeToggleBtn.addEventListener("click", () => {
            // Se la pagina è in modalità chiara, rimuoviamo tutto e torna notte
            if (document.documentElement.getAttribute("data-theme") === "light") {
                document.documentElement.removeAttribute("data-theme");
                localStorage.setItem("theme", "dark");
            } else {
                // Altrimenti attiviamo la modalità chiara
                document.documentElement.setAttribute("data-theme", "light");
                localStorage.setItem("theme", "light");
            }
        });
    }

    // 5. Inizializzazione Effetto 3D (Vanilla Tilt)
    let tiltInitialized = false;
    function initializeTilt() {
        if (tiltInitialized) {
            return;
        }

        if (typeof VanillaTilt !== "undefined" && document.querySelectorAll(".card").length > 0) {
            VanillaTilt.init(document.querySelectorAll(".card"), {
                max: 7,
                speed: 400,
                glare: true,
                "max-glare": 0.15,
                scale: 1.02
            });
            tiltInitialized = true;
        }
    }
    initializeTilt();
    window.addEventListener("load", initializeTilt, { once: true });
    // 5. GESTIONE SLIDER IMMAGINI (CAROSELLO INTERATTIVO)
    const track = document.querySelector(".slider-track");
    const nextBtn = document.querySelector(".next-btn");
    const prevBtn = document.querySelector(".prev-btn");
    const slides = document.querySelectorAll(".slide");

    if (track && nextBtn && prevBtn && slides.length > 0) {
        let currentIndex = 0;
        const totalSlides = slides.length;

        function updateSlider() {
            const amountToMove = -(currentIndex * (100 / totalSlides));
            track.style.transform = `translateX(${amountToMove}%)`;
        }

        nextBtn.addEventListener("click", () => {
            if (currentIndex < totalSlides - 1) {
                currentIndex++;
            } else {
                currentIndex = 0; 
            }
            updateSlider();
        });

        prevBtn.addEventListener("click", () => {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = totalSlides - 1; 
            }
            updateSlider();
        });
    }
});
