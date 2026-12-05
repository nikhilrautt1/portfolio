(function () {
    'use strict';

    /* 1. MOBILE NAVIGATION TOGGLE */
    const navToggle = document.querySelector('.nav-toggle');
    const navLinksContainer = document.querySelector('.nav-links');

    if (navToggle && navLinksContainer) {
        navToggle.addEventListener('click', function () {
            const isOpen = navLinksContainer.classList.toggle('is-open');
            navToggle.classList.toggle('is-open', isOpen);
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinksContainer.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinksContainer.classList.remove('is-open');
                navToggle.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* 2. STICKY NAVBAR ACTIVE SCROLL SPY */
    const navLinks = document.querySelectorAll('.nav-link');
    const observedSections = document.querySelectorAll(
        'main > section#home, main > section#about, main > section#education, main > section#skills, main > section#projects, main > section#contact'
    );

    if (observedSections.length && navLinks.length && 'IntersectionObserver' in window) {
        const spyObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    const activeId = entry.target.getAttribute('id');
                    navLinks.forEach(function (link) {
                        const isMatch = link.getAttribute('href') === '#' + activeId;
                        link.classList.toggle('active', isMatch);
                    });
                });
            },
            {
                rootMargin: '-35% 0px -55% 0px',
                threshold: 0
            }
        );

        observedSections.forEach(function (sec) {
            spyObserver.observe(sec);
        });
    }

    /* 3. INTERACTIVE RESUME PREVIEW MODAL */
    const openResumeBtn = document.getElementById('open-resume-btn');
    const resumeModal = document.getElementById('resume-modal');
    const resumeCloseBtn = document.getElementById('resume-modal-close');
    let lastResumeTrigger = null;

    function openResumeModal(triggerEl) {
        if (!resumeModal) return;
        lastResumeTrigger = triggerEl || document.activeElement;
        resumeModal.hidden = false;
        requestAnimationFrame(function () {
            resumeModal.classList.add('is-open');
        });
        document.body.style.overflow = 'hidden';
        if (resumeCloseBtn) resumeCloseBtn.focus();
    }

    function closeResumeModal() {
        if (!resumeModal || resumeModal.hidden) return;
        resumeModal.classList.remove('is-open');
        document.body.style.overflow = '';
        setTimeout(function () {
            resumeModal.hidden = true;
            if (lastResumeTrigger && typeof lastResumeTrigger.focus === 'function') {
                lastResumeTrigger.focus();
            }
        }, 200);
    }

    if (openResumeBtn) {
        openResumeBtn.addEventListener('click', function () {
            openResumeModal(openResumeBtn);
        });
    }

    if (resumeCloseBtn) {
        resumeCloseBtn.addEventListener('click', closeResumeModal);
    }

    if (resumeModal) {
        resumeModal.addEventListener('click', function (event) {
            if (event.target === resumeModal) {
                closeResumeModal();
            }
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && resumeModal && !resumeModal.hidden) {
            closeResumeModal();
        }
    });

    /* 5. NAVBAR SCROLL-PROGRESS LINE */
    const scrollProgressEl = document.getElementById('scroll-progress');
    if (scrollProgressEl) {
        function updateScrollProgress() {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const percent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
            scrollProgressEl.style.width = percent.toFixed(2) + '%';
        }
        window.addEventListener('scroll', updateScrollProgress, { passive: true });
        window.addEventListener('resize', updateScrollProgress, { passive: true });
        updateScrollProgress();
    }

    /* 6. HERO ROLE SWITCHER */
    const heroRoleEl = document.getElementById('hero-role');
    if (heroRoleEl) {
        const roles = [
            'Information Technology Engineering Student',
            'Full-Stack Web Developer',
            'Problem Solver'
        ];
        let roleIndex = 0;

        setInterval(function () {
            heroRoleEl.classList.add('is-fading');
            setTimeout(function () {
                roleIndex = (roleIndex + 1) % roles.length;
                heroRoleEl.textContent = roles[roleIndex];
                heroRoleEl.classList.remove('is-fading');
            }, 350);
        }, 3000);
    }

    /* 7. INTERACTIVE SKILL CARD HIGHLIGHTS (TAP/CLICK ON MOBILE) */
    const skillCards = document.querySelectorAll('.skill-card');
    if (skillCards.length) {
        skillCards.forEach(function (card) {
            card.addEventListener('click', function () {
                const wasActive = card.classList.contains('is-active');
                skillCards.forEach(function (c) {
                    c.classList.remove('is-active');
                });
                if (!wasActive) {
                    card.classList.add('is-active');
                }
            });
        });
    }

    /* 8. SUBTLE SCROLL-REVEAL ANIMATIONS */
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length) {
        if ('IntersectionObserver' in window) {
            const revealObserver = new IntersectionObserver(
                function (entries, observer) {
                    entries.forEach(function (entry) {
                        if (!entry.isIntersecting) return;
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    });
                },
                {
                    threshold: 0.12,
                    rootMargin: '0px 0px -30px 0px'
                }
            );

            revealElements.forEach(function (el) {
                revealObserver.observe(el);
            });
        } else {
            revealElements.forEach(function (el) {
                el.classList.add('is-visible');
            });
        }
    }
})();
