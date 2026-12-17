// Keep the page usable if an animation CDN is unavailable.
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  const motion = gsap.matchMedia();
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    // Initialize smooth scrolling only when its library is available.
    if (window.Lenis) {
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // Page reading progress indicator.
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progress);
    gsap.to(progress, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.2 }
    });

    // Premium navigation entrance, with each link arriving in sequence.
    gsap.from('.navbar .logo, .nav-links a, .navbar > .btn-outline', {
      y: -10,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      delay: 0.12,
      ease: 'power3.out'
    });

    // Hero entrance and pinned zoom/fade.
    gsap.from('.hero-content > *', {
      y: 28,
      opacity: 0,
      duration: 0.9,
      stagger: 0.14,
      ease: 'power3.out'
    });

    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: 1
      }
    });

    heroTl
      .to('.hero-bg', { scale: 1.22, ease: 'none' }, 0)
      .to('.hero-content', { y: -60, opacity: 0, ease: 'none' }, 0)
      .to('.scroll-cue', { y: 24, opacity: 0, ease: 'none' }, 0);

    // Reveal section headings with a small, staggered rise.
    gsap.utils.toArray('.section-header').forEach((header) => {
      gsap.from(header.children, {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: header, start: 'top 86%', toggleActions: 'play none none reverse' }
      });
    });

    // Stagger service cards with a gentle rotation and glass-clear reveal.
    gsap.from('.service-card', {
      y: 55,
      rotateX: 5,
      filter: 'blur(12px)',
      opacity: 0,
      duration: 0.85,
      stagger: 0.18,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.cards-grid',
        start: 'top 82%',
        toggleActions: 'play none none reverse'
      }
    });

    // Let the visit cards and FAQ rows resolve from soft, frosted glass as they enter.
    gsap.utils.toArray('.ritual-step, .faq-list details').forEach((item, index) => {
      gsap.from(item, {
        y: 34,
        opacity: 0,
        filter: 'blur(10px)',
        duration: 0.8,
        delay: (index % 3) * 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          toggleActions: 'play none none reverse'
        }
      });
    });

    // Craft photo parallax and badge pop-in.
    gsap.to('.craft-frame', {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: { trigger: '.craft', start: 'top bottom', end: 'bottom top', scrub: 0.6 }
    });
    gsap.from('.craft-badge', {
      y: 24,
      scale: 0.92,
      opacity: 0,
      duration: 0.7,
      ease: 'back.out(1.5)',
      scrollTrigger: { trigger: '.craft-frame', start: 'top 75%', toggleActions: 'play none none reverse' }
    });

    // Craft copy, then its individual checklist items.
    gsap.from('.reveal-left', {
      x: -45,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.craft-grid', start: 'top 80%', toggleActions: 'play none none reverse' }
    });
    gsap.from('.reveal-right', {
      x: 45,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.craft-grid', start: 'top 80%', toggleActions: 'play none none reverse' }
    });
    gsap.from('.craft-list li', {
      x: 20,
      opacity: 0,
      duration: 0.55,
      stagger: 0.14,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.craft-list', start: 'top 88%', toggleActions: 'play none none reverse' }
    });

    // CTA content and footer details arrive in sequence.
    gsap.from('.cta-box > *', {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.cta-box', start: 'top 82%', toggleActions: 'play none none reverse' }
    });
    gsap.from('.footer-bottom > *', {
      y: 22,
      opacity: 0,
      duration: 0.65,
      stagger: 0.18,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.footer-bottom', start: 'top 92%', toggleActions: 'play none none reverse' }
    });
  });
}
