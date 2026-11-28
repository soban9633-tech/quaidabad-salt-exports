// =========================================================
// QUAIDABAD SALT EXPORTS — INTERACTIVE B2B FUNCTIONALITY
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = window.innerWidth > 960;

  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Subtle Floating Crystal Salt Particles in Hero (Desktop Only for Fast Mobile Scroll)
  const particlesWrap = document.getElementById('saltParticles');
  if (particlesWrap && !prefersReducedMotion && isDesktop) {
    const count = 9;
    for (let i = 0; i < count; i += 1) {
      const crystal = document.createElement('span');
      crystal.className = 'salt-particle';
      const size = 5 + Math.random() * 5;
      crystal.style.width = `${size}px`;
      crystal.style.height = `${size}px`;
      crystal.style.left = `${6 + Math.random() * 88}%`;
      crystal.style.top = `${56 + Math.random() * 34}%`;
      crystal.style.animationDelay = `${(Math.random() * 4).toFixed(2)}s`;
      crystal.style.animationDuration = `${(7 + Math.random() * 4).toFixed(2)}s`;
      particlesWrap.appendChild(crystal);
    }
  }

  // 3. Sticky Navbar, Active Links & rAF-Throttled Scroll (Zero Layout Thrash)
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links > a.nav-link');
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const rocksParallaxEl = document.querySelector('[data-parallax-rocks]');
  let sectionOffsets = [];
  let scrollTicking = false;

  const cacheSectionOffsets = () => {
    sectionOffsets = sections.map((sec) => ({
      id: sec.getAttribute('id'),
      top: sec.offsetTop - 160,
    }));
  };

  const updateScrollUI = () => {
    scrollTicking = false;
    const y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('is-scrolled', y > 24);
    }

    let currentId = 'home';
    for (let i = 0; i < sectionOffsets.length; i += 1) {
      if (y >= sectionOffsets[i].top) {
        currentId = sectionOffsets[i].id;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });

    if (rocksParallaxEl && isDesktop && !prefersReducedMotion) {
      const rect = rocksParallaxEl.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const shift = (rect.top - window.innerHeight / 2) * 0.035;
        rocksParallaxEl.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      }
    }
  };

  const onScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  };

  cacheSectionOffsets();
  window.addEventListener('resize', cacheSectionOffsets, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  updateScrollUI();

  // 3b. About Us Scroll-Reveal & Sequential Feature Icons
  const aboutSection = document.getElementById('about');
  const aboutFeatures = document.querySelectorAll('.about-feature');

  if (aboutSection) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      aboutSection.classList.add('is-visible');
      aboutFeatures.forEach((f) => f.classList.add('is-shown'));
    } else {
      const aboutObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              aboutSection.classList.add('is-visible');
              aboutFeatures.forEach((feat, idx) => {
                window.setTimeout(() => {
                  feat.classList.add('is-shown');
                }, idx * 140);
              });
              aboutObserver.unobserve(aboutSection);
            }
          });
        },
        { threshold: 0.2 }
      );
      aboutObserver.observe(aboutSection);
    }
  }

  // 3c. Manufacturing & Quality GSAP ScrollTrigger Animations
  const qualitySection = document.getElementById('quality');
  if (qualitySection && !prefersReducedMotion && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    window.gsap.registerPlugin(window.ScrollTrigger);

    const tl = window.gsap.timeline({
      scrollTrigger: {
        trigger: qualitySection,
        start: 'top 75%',
        once: true,
      },
    });

    tl.from('.quality-label, .quality-luxury__heading, .quality-luxury__desc', {
      y: 22,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power2.out',
    })
      .from('.quality-feature-item, .quality-cta-wrap', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
      }, '-=0.45')
      .from('.quality-factory-wrap', {
        opacity: 0,
        y: 24,
        duration: 0.85,
        ease: 'power2.out',
      }, '-=0.55')
      .from('.qc-circle', {
        x: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.16,
        ease: 'power2.out',
      }, '-=0.65');

    // Subtle parallax on foreground salt rocks (desktop only)
    if (isDesktop) {
      window.gsap.to('[data-parallax-quality-rocks]', {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: qualitySection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }

  // 4. Mobile Menu (with scroll lock) & Keyboard/Touch Products Dropdown
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navLinks');
  const productsDropdown = document.getElementById('productsDropdown');
  const dropdownTrigger = productsDropdown ? productsDropdown.querySelector('.nav-dropdown__trigger') : null;

  const setMobileMenuState = (open) => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open && productsDropdown) {
      productsDropdown.classList.remove('is-open');
      if (dropdownTrigger) dropdownTrigger.setAttribute('aria-expanded', 'false');
    }
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      setMobileMenuState(!navMenu.classList.contains('is-open'));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setMobileMenuState(false);
      });
    });
  }

  if (dropdownTrigger && productsDropdown) {
    dropdownTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = productsDropdown.classList.toggle('is-open');
      dropdownTrigger.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!productsDropdown.contains(e.target)) {
        productsDropdown.classList.remove('is-open');
        dropdownTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        productsDropdown.classList.remove('is-open');
        dropdownTrigger.setAttribute('aria-expanded', 'false');
        if (navMenu && navMenu.classList.contains('is-open')) {
          setMobileMenuState(false);
        }
      }
    });
  }

  // 5. Product Details Modal (Verified Specs Only) & Products Animations
  const productDetails = {
    edible: {
      tag: 'CULINARY & FOOD GRADE',
      title: 'Edible Himalayan Pink Salt',
      desc: 'Natural Himalayan pink salt available in different grain sizes for culinary and food industry applications.',
      specs: [
        ['Available Grain Sizes', 'Extra Fine, Fine, Coarse & Grinder Crystals'],
        ['Packaging Options', 'Bulk Sacks (25kg / 50kg), 1MT Jumbo Bags & Retail Packs'],
        ['Custom Packaging', 'Available for Private Label & OEM Buyers'],
        ['Export Delivery', 'FOB Karachi / CIF Worldwide'],
      ],
    },
    industrial: {
      tag: 'INDUSTRIAL & COMMERCIAL',
      title: 'Industrial Salt',
      desc: 'Salt solutions for industrial processing and commercial applications, available according to buyer requirements.',
      specs: [
        ['Available Grades', 'Fine, Crushed & Natural Rock Salt Grades'],
        ['Packaging Options', '25kg / 50kg PP Woven Sacks & 1MT FIBC Jumbo Bags'],
        ['Custom Packaging', 'Available per Buyer Specifications'],
        ['Export Delivery', 'Full Container Loads Worldwide'],
      ],
    },
    lamps: {
      tag: 'DECORATIVE & LIFESTYLE',
      title: 'Himalayan Salt Lamps',
      desc: 'Beautiful natural Himalayan salt lamps for decorative, lifestyle and wholesale markets.',
      specs: [
        ['Available Shapes', 'Natural Rock & Hand-Carved Geometric Shapes'],
        ['Base Options', 'Wooden Bases with Export Electrical Fittings'],
        ['Packaging Options', 'Protective Individual Boxes & Export Cartons'],
        ['Custom Packaging', 'OEM Branding Available for Wholesale Orders'],
      ],
    },
    'animal-lick': {
      tag: 'LIVESTOCK & ANIMAL CARE',
      title: 'Animal Lick Salt',
      desc: 'Natural salt lick products available in different sizes and shapes for livestock and animal care markets.',
      specs: [
        ['Available Shapes', 'Natural Rock, Cylindrical & Compressed Block Shapes'],
        ['Mounting Options', 'Center-Drilled with Natural Hanging Rope'],
        ['Packaging Options', 'Shrink-Wrapped Cartons on Export Pallets'],
        ['Custom Packaging', 'Private Label & Wholesale Palletizing Available'],
      ],
    },
    'bath-spa': {
      tag: 'BATH & PERSONAL CARE',
      title: 'Bath & Spa Salt',
      desc: 'Natural Himalayan salt products for bath, spa and personal care applications.',
      specs: [
        ['Grain Sizes', 'Fine Bath Grain, Coarse Crystals & Natural Chunks'],
        ['Packaging Options', 'Bulk Liner Bags, Jars & Stand-Up Pouches'],
        ['Custom Packaging', 'Private Label & Custom Labeling Available'],
        ['Export Delivery', 'FOB Karachi / CIF Worldwide'],
      ],
    },
    'bricks-tiles': {
      tag: 'ARCHITECTURAL & COMMERCIAL',
      title: 'Salt Bricks & Tiles',
      desc: 'Natural Himalayan salt bricks and tiles for decorative, architectural and commercial applications.',
      specs: [
        ['Formats', 'Rectangular Salt Bricks & Polished Salt Tiles'],
        ['Surface Finish', 'Smooth Cut or Natural Textured Finish'],
        ['Packaging Options', 'Foam-Protected Export Cartons & Wooden Crates'],
        ['Custom Sizing', 'Cut to Buyer Specifications on Request'],
      ],
    },
    bulk: {
      tag: 'WHOLESALE EXPORT SUPPLY',
      title: 'Bulk Himalayan Salt',
      desc: 'Bulk Himalayan salt supply for international importers, wholesalers and commercial buyers.',
      specs: [
        ['Product Forms', 'Raw Salt Rocks, Crushed & Sifted Grades'],
        ['Packaging Options', '25kg / 50kg Sacks & 1MT FIBC Jumbo Bags'],
        ['Shipping Modes', '20ft & 40ft Container Loads'],
        ['Port of Loading', 'Karachi Port (FOB / CIF)'],
      ],
    },
    'private-label': {
      tag: 'CUSTOM OEM PACKAGING',
      title: 'Private Label Packaging',
      desc: 'Customized packaging and private label solutions designed around buyer and market requirements.',
      specs: [
        ['Retail Formats', 'Stand-Up Pouches, Kraft Bags, Glass Jars & Grinders'],
        ['Carton Options', 'Custom Printed Retail Boxes & Master Cartons'],
        ['Branding Support', 'Coordinated Label Design & Barcode Placement'],
        ['Export Delivery', 'FOB Karachi / CIF Worldwide'],
      ],
    },
  };

  // 5b. 3D Coverflow Product Carousel Slider
  const coverflowWrapper = document.getElementById('coverflowWrapper');
  const coverflowCards = Array.from(document.querySelectorAll('.coverflow-card'));
  const coverflowDotsWrap = document.getElementById('coverflowDots');
  const coverflowPrev = document.getElementById('coverflowPrev');
  const coverflowNext = document.getElementById('coverflowNext');
  const coverflowAutoplayBtn = document.getElementById('coverflowAutoplay');

  if (coverflowCards.length && coverflowDotsWrap) {
    let activeIdx = 2; // Default: Himalayan Salt Lamps
    let isAutoplayPaused = prefersReducedMotion;
    let autoplayTimer = null;
    const total = coverflowCards.length;
    const dots = [];

    coverflowCards.forEach((card, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'coverflow-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Show ${card.getAttribute('data-product-name')}`);
      dot.addEventListener('click', () => {
        goToSlide(idx);
        pauseAutoplay();
      });
      coverflowDotsWrap.appendChild(dot);
      dots.push(dot);

      card.addEventListener('click', (e) => {
        if (e.target.closest('.js-view-product')) return;
        const pos = card.getAttribute('data-pos');
        if (pos !== '0' && pos !== 'hidden') {
          goToSlide(idx);
          pauseAutoplay();
        }
      });
    });

    const renderCoverflow = () => {
      coverflowCards.forEach((card, i) => {
        let diff = (i - activeIdx + total) % total;
        if (diff > total / 2) diff -= total;
        let pos = 'hidden';
        if (diff === 0) pos = '0';
        else if (diff === -1) pos = '-1';
        else if (diff === 1) pos = '1';
        else if (diff === -2) pos = '-2';
        else if (diff === 2) pos = '2';

        card.setAttribute('data-pos', pos);
        card.setAttribute('aria-hidden', pos === '0' ? 'false' : 'true');
      });

      dots.forEach((d, i) => {
        const isActive = i === activeIdx;
        d.classList.toggle('is-active', isActive);
        d.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    };

    const goToSlide = (idx) => {
      activeIdx = (idx + total) % total;
      renderCoverflow();
    };

    const startAutoplay = () => {
      if (isAutoplayPaused || prefersReducedMotion) return;
      window.clearInterval(autoplayTimer);
      autoplayTimer = window.setInterval(() => {
        goToSlide(activeIdx + 1);
      }, 5500);
    };

    const pauseAutoplay = () => {
      window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    };

    const updateAutoplayBtn = () => {
      if (!coverflowAutoplayBtn) return;
      coverflowAutoplayBtn.setAttribute('aria-pressed', isAutoplayPaused ? 'true' : 'false');
      coverflowAutoplayBtn.setAttribute('aria-label', isAutoplayPaused ? 'Resume automatic slideshow' : 'Pause automatic slideshow');
      coverflowAutoplayBtn.innerHTML = isAutoplayPaused
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
    };

    if (coverflowPrev) {
      coverflowPrev.addEventListener('click', () => {
        goToSlide(activeIdx - 1);
        pauseAutoplay();
      });
    }
    if (coverflowNext) {
      coverflowNext.addEventListener('click', () => {
        goToSlide(activeIdx + 1);
        pauseAutoplay();
      });
    }
    if (coverflowAutoplayBtn) {
      updateAutoplayBtn();
      coverflowAutoplayBtn.addEventListener('click', () => {
        isAutoplayPaused = !isAutoplayPaused;
        updateAutoplayBtn();
        if (isAutoplayPaused) pauseAutoplay();
        else startAutoplay();
      });
    }

    if (coverflowWrapper) {
      coverflowWrapper.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          goToSlide(activeIdx - 1);
          pauseAutoplay();
        } else if (e.key === 'ArrowRight') {
          goToSlide(activeIdx + 1);
          pauseAutoplay();
        }
      });
      coverflowWrapper.addEventListener('mouseenter', pauseAutoplay);
      coverflowWrapper.addEventListener('mouseleave', startAutoplay);
      coverflowWrapper.addEventListener('focusin', pauseAutoplay);
      coverflowWrapper.addEventListener('focusout', startAutoplay);

      let dragStartX = null;
      coverflowWrapper.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        dragStartX = e.clientX;
      });
      coverflowWrapper.addEventListener('pointerup', (e) => {
        if (dragStartX === null) return;
        const delta = e.clientX - dragStartX;
        dragStartX = null;
        if (Math.abs(delta) > 42) {
          goToSlide(delta > 0 ? activeIdx - 1 : activeIdx + 1);
          pauseAutoplay();
        }
      });
    }

    // Sync navbar dropdown product selection with Coverflow active slide
    document.querySelectorAll('.js-filter-product').forEach((link) => {
      link.addEventListener('click', () => {
        const name = link.getAttribute('data-product');
        const foundIdx = coverflowCards.findIndex((c) => c.getAttribute('data-product-name') === name);
        if (foundIdx !== -1) {
          goToSlide(foundIdx);
          pauseAutoplay();
        }
      });
    });

    renderCoverflow();
    startAutoplay();
  }

  const modal = document.getElementById('productModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalQuoteBtn = document.getElementById('modalQuoteBtn');
  const modalWhatsappBtn = document.getElementById('modalWhatsappBtn');
  const quoteProductSelect = document.getElementById('qProduct');
  const quoteSection = document.getElementById('quote');
  let activeModalProduct = '';

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  const openProductModal = (id) => {
    const item = productDetails[id];
    if (!item || !modal) return;
    activeModalProduct = item.title;
    modalTag.textContent = item.tag;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
    modalSpecs.innerHTML = item.specs
      .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
      .join('');
    if (modalWhatsappBtn) {
      const msg = encodeURIComponent(
        `Hello Quaidabad Salt Exports, I would like to inquire about ${item.title}.`
      );
      modalWhatsappBtn.href = `https://wa.me/923001234567?text=${msg}`;
    }
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  document.querySelectorAll('.js-view-product').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProductModal(btn.getAttribute('data-product-id'));
    });
  });

  document.querySelectorAll('.js-filter-product').forEach((link) => {
    link.addEventListener('click', () => {
      const productName = link.getAttribute('data-product');
      if (quoteProductSelect && productName) {
        quoteProductSelect.value = productName;
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  if (modalQuoteBtn) {
    modalQuoteBtn.addEventListener('click', () => {
      closeModal();
      if (quoteProductSelect && activeModalProduct) {
        quoteProductSelect.value = activeModalProduct;
      }
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // 6. Interactive Global Export Map Regions & GSAP Scroll Animations
  const regionData = {
    'north-america': {
      title: 'North America',
      desc: 'FOB Karachi & CIF Container Supply — Food, Retail & Bulk Salt',
    },
    'south-america': {
      title: 'South America',
      desc: 'Direct Bulk Rock Salt & Private Label Container Shipments',
    },
    europe: {
      title: 'Europe & United Kingdom',
      desc: 'CIF Rotterdam, Hamburg & Felixstowe — Culinary & Spa Salt',
    },
    africa: {
      title: 'Africa',
      desc: 'Wholesale 25kg/50kg Sacks & Industrial Salt Supply',
    },
    asia: {
      title: 'Asia & Middle East',
      desc: 'Rapid Sea Freight for Food, Livestock Licks & Wellness Lamps',
    },
    australia: {
      title: 'Australia & Oceania',
      desc: 'Mixed 20ft FCL Containers for Retail, Spa & Equestrian Markets',
    },
  };

  const mapHubs = document.querySelectorAll('.map-hub');
  const expRoutes = document.querySelectorAll('.exp-route');
  const tooltipTitle = document.getElementById('tooltipTitle');
  const tooltipDesc = document.getElementById('tooltipDesc');

  const activateHub = (hub) => {
    const key = hub.getAttribute('data-region');
    const data = regionData[key];
    if (!data) return;

    mapHubs.forEach((h) => h.classList.remove('is-active'));
    hub.classList.add('is-active');

    expRoutes.forEach((r) => {
      r.classList.toggle('is-active', r.getAttribute('data-route') === key);
    });

    if (tooltipTitle) tooltipTitle.textContent = data.title;
    if (tooltipDesc) tooltipDesc.textContent = data.desc;
  };

  mapHubs.forEach((hub) => {
    hub.addEventListener('mouseenter', () => activateHub(hub));
    hub.addEventListener('click', () => activateHub(hub));
    hub.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateHub(hub);
      }
    });
  });

  const exportSection = document.getElementById('export');
  if (exportSection && !prefersReducedMotion && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    const expTl = window.gsap.timeline({
      scrollTrigger: {
        trigger: exportSection,
        start: 'top 75%',
        once: true,
      },
    });

    expTl
      .from('.export-label, .export-luxury__heading, .export-luxury__desc', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
      })
      .from('.export-service-card, .export-cta-wrap', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
      }, '-=0.45')
      .from('.export-world-wrap', {
        opacity: 0,
        duration: 0.85,
        ease: 'power2.out',
      }, '-=0.6')
      .from('.export-panorama-wrap', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
      }, '-=0.55')
      .from('.export-features-card', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
      }, '-=0.45');

    // Subtle parallax on mountains (desktop only)
    if (isDesktop) {
      window.gsap.to('[data-parallax-export-mountains]', {
        y: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: exportSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }

  // 6b. Why Choose Us — Particles, 3D Card Tilt & GSAP Scroll Animations
  const whyParticlesWrap = document.getElementById('whyParticles');
  if (whyParticlesWrap && !prefersReducedMotion && isDesktop) {
    for (let i = 0; i < 16; i += 1) {
      const p = document.createElement('span');
      p.className = 'salt-particle';
      const sz = 4 + Math.random() * 5;
      p.style.width = `${sz}px`;
      p.style.height = `${sz}px`;
      p.style.left = `${6 + Math.random() * 88}%`;
      p.style.top = `${14 + Math.random() * 76}%`;
      p.style.animationDelay = `${(Math.random() * 5).toFixed(2)}s`;
      whyParticlesWrap.appendChild(p);
    }
  }

  if (!prefersReducedMotion) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
        card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  const whySection = document.getElementById('why-us');
  if (whySection && !prefersReducedMotion && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    const whyTl = window.gsap.timeline({
      scrollTrigger: {
        trigger: whySection,
        start: 'top 75%',
        once: true,
      },
    });

    whyTl
      .from('.why-brand, .why-label, .why-luxury__heading, .why-luxury__subtitle', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
      })
      .from('.crystal-centerpiece', {
        scale: 0.92,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
      }, '-=0.45')
      .from('.capsule-card--left', {
        x: -44,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power2.out',
      }, '-=0.65')
      .from('.capsule-card--right', {
        x: 44,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power2.out',
      }, '-=0.75');

    // Subtle floating effect on central salt crystal
    window.gsap.to('.crystal-centerpiece', {
      y: -7,
      duration: 3.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Subtle parallax on background mountains (desktop only)
    if (isDesktop) {
      window.gsap.to('[data-parallax-why-mountains]', {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: whySection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }

  // 7. Multi-Select Product Dropdown, Quote Form Validation & GSAP Animations
  const multiSelect = document.getElementById('productMultiSelect');
  const multiBtn = document.getElementById('productMultiBtn');
  const multiMenu = document.getElementById('productMultiMenu');
  const multiLabel = document.getElementById('productMultiLabel');

  const updateMultiLabel = () => {
    if (!multiMenu || !multiLabel) return;
    const checked = Array.from(multiMenu.querySelectorAll('input[type="checkbox"]:checked')).map((c) => c.value);
    multiLabel.textContent = checked.length ? checked.join(', ') : 'Select product(s)';
  };

  if (multiBtn && multiMenu) {
    multiBtn.addEventListener('click', () => {
      const isHidden = multiMenu.hidden;
      multiMenu.hidden = !isHidden;
      multiBtn.setAttribute('aria-expanded', String(isHidden));
    });

    multiMenu.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', updateMultiLabel);
    });

    document.addEventListener('click', (e) => {
      if (multiSelect && !multiSelect.contains(e.target)) {
        multiMenu.hidden = true;
        multiBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Helper to pre-select product from modal or nav dropdown
  const preselectQuoteProduct = (name) => {
    if (!multiMenu || !name) return;
    const targetVal = name === 'Edible Pink Salt' ? 'Edible Himalayan Pink Salt' : name;
    multiMenu.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      if (cb.value === targetVal) cb.checked = true;
    });
    updateMultiLabel();
  };

  if (modalQuoteBtn) {
    modalQuoteBtn.addEventListener('click', () => {
      preselectQuoteProduct(activeModalProduct);
    });
  }

  document.querySelectorAll('.js-filter-product').forEach((link) => {
    link.addEventListener('click', () => {
      preselectQuoteProduct(link.getAttribute('data-product'));
    });
  });

  // GSAP ScrollTrigger for Request a Quote Section
  const quoteLuxury = document.getElementById('quote');
  if (quoteLuxury && !prefersReducedMotion && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    const qTl = window.gsap.timeline({
      scrollTrigger: {
        trigger: quoteLuxury,
        start: 'top 75%',
        once: true,
      },
    });

    qTl
      .from('.quote-brand, .quote-label, .quote-luxury__heading, .quote-luxury__subtitle', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
      })
      .from('.quote-products-visual', {
        x: -44,
        opacity: 0,
        duration: 0.85,
        ease: 'power2.out',
      }, '-=0.45')
      .from('.inquiry-card', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        ease: 'power2.out',
      }, '-=0.7')
      .from('.quote-col--right > div', {
        x: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power2.out',
      }, '-=0.7');

    if (isDesktop) {
      window.gsap.to('[data-parallax-quote-mountains]', {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: quoteLuxury,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }

  const quoteForm = document.getElementById('quoteForm');
  const quoteFeedback = document.getElementById('quoteFeedback');
  const qSubmitBtn = document.getElementById('qSubmitBtn');
  const qSubmitText = document.getElementById('qSubmitText');
  let isSubmitting = false;

  if (quoteForm && quoteFeedback) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const honeypot = document.getElementById('qHoneypot').value;
      if (honeypot) return;

      const fullName = document.getElementById('qName').value.trim();
      const companyName = document.getElementById('qCompany').value.trim();
      const country = document.getElementById('qCountry').value.trim();
      const email = document.getElementById('qEmail').value.trim();
      const phoneDigits = document.getElementById('qWhatsapp').value.replace(/\D/g, '');
      const selectedProducts = multiMenu
        ? Array.from(multiMenu.querySelectorAll('input[type="checkbox"]:checked')).map((c) => c.value)
        : [];
      const quantity = document.getElementById('qQuantity').value.trim();
      const consent = document.getElementById('qConsent').checked;

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!fullName || !companyName || !country || !emailValid || phoneDigits.length < 6 || !selectedProducts.length || !quantity || !consent) {
        quoteFeedback.hidden = false;
        quoteFeedback.className = 'form-feedback is-error';
        quoteFeedback.innerHTML =
          '<strong>Please complete all required fields</strong> (valid email, WhatsApp number, at least one product, quantity, and privacy consent).';
        return;
      }

      isSubmitting = true;
      if (qSubmitBtn) qSubmitBtn.disabled = true;
      if (qSubmitText) qSubmitText.textContent = 'Sending Inquiry...';

      window.setTimeout(() => {
        quoteFeedback.hidden = false;
        quoteFeedback.className = 'form-feedback is-success';
        quoteFeedback.innerHTML =
          '<strong>Thank you for your inquiry!</strong> Our export team will contact you shortly to discuss your requirements.';

        quoteForm.reset();
        updateMultiLabel();
        isSubmitting = false;
        if (qSubmitBtn) qSubmitBtn.disabled = false;
        if (qSubmitText) qSubmitText.innerHTML = 'Submit Inquiry &rarr;';
      }, 650);
    });
  }

  // 8. Footer Newsletter, Legal Modal, Particles & GSAP Scroll Animations
  const nlForm = document.getElementById('newsletterForm');
  const nlFeedback = document.getElementById('nlFeedback');
  const nlSubmitBtn = document.getElementById('nlSubmitBtn');
  const backToTopBtn = document.getElementById('backToTopBtn');

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  if (nlForm && nlFeedback) {
    nlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('nlEmail').value.trim();
      const consent = document.getElementById('nlConsent').checked;

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        nlFeedback.hidden = false;
        nlFeedback.className = 'nl-feedback is-error';
        nlFeedback.textContent = 'Please enter a valid email address.';
        return;
      }

      if (!consent) {
        nlFeedback.hidden = false;
        nlFeedback.className = 'nl-feedback is-error';
        nlFeedback.textContent = 'Please check the consent box to subscribe.';
        return;
      }

      if (nlSubmitBtn) nlSubmitBtn.disabled = true;
      const subject = encodeURIComponent('Newsletter Subscription Request — Quaidabad Salt Exports');
      const body = encodeURIComponent(`Please add ${email} to the Quaidabad Salt Exports newsletter list.`);
      window.location.href = `mailto:info@quaidabadsaltexports.com?subject=${subject}&body=${body}`;
      nlFeedback.hidden = false;
      nlFeedback.className = 'nl-feedback is-success';
      nlFeedback.textContent = 'Opening your email client to confirm your subscription request.';
      if (nlSubmitBtn) nlSubmitBtn.disabled = false;
    });
  }

  // Legal Modals (Privacy Policy / Terms & Conditions)
  document.querySelectorAll('.js-legal-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-legal');
      if (!modal) return;
      activeModalProduct = '';
      modalTag.textContent = 'LEGAL & COMPLIANCE';
      if (type === 'privacy') {
        modalTitle.textContent = 'Privacy Policy';
        modalDesc.textContent =
          'Quaidabad Salt Exports collects business contact details solely to respond to wholesale salt inquiries, prepare export quotations, and share requested product updates.';
        modalSpecs.innerHTML = `
          <tr><th>Data Usage</th><td>Used strictly for B2B export communication and quotation processing.</td></tr>
          <tr><th>Contact</th><td>info@quaidabadsaltexports.com</td></tr>
        `;
      } else {
        modalTitle.textContent = 'Terms & Conditions';
        modalDesc.textContent =
          'All wholesale orders are subject to written Proforma Invoice confirmation, mutually agreed Incoterms (FOB Karachi / CIF), and batch inspection documentation.';
        modalSpecs.innerHTML = `
          <tr><th>Origin</th><td>Quaidabad, District Khushab, Punjab, Pakistan</td></tr>
          <tr><th>Port of Loading</th><td>Karachi Port, Pakistan</td></tr>
        `;
      }
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  const footerParticles = document.getElementById('footerParticles');
  if (footerParticles && !prefersReducedMotion) {
    for (let i = 0; i < 14; i += 1) {
      const sp = document.createElement('span');
      sp.className = 'salt-particle';
      const s = 3 + Math.random() * 5;
      sp.style.width = `${s}px`;
      sp.style.height = `${s}px`;
      sp.style.left = `${5 + Math.random() * 90}%`;
      sp.style.top = `${15 + Math.random() * 75}%`;
      sp.style.animationDelay = `${(Math.random() * 5).toFixed(2)}s`;
      footerParticles.appendChild(sp);
    }
  }

  // Mobile expandable Quick Links / Our Products toggles
  document.querySelectorAll('.js-footer-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (window.innerWidth > 600) return;
      const col = btn.closest('.footer-col');
      if (!col) return;
      const collapsed = col.classList.toggle('is-collapsed');
      btn.setAttribute('aria-expanded', String(!collapsed));
    });
  });

  const footerSection = document.getElementById('footer');
  if (footerSection && !prefersReducedMotion && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    const fTl = window.gsap.timeline({
      scrollTrigger: {
        trigger: footerSection,
        start: 'top 80%',
        once: true,
      },
    });

    fTl
      .to('.footer-wave-stroke, .footer-wave-stroke-bottom', {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: 'power2.out',
      })
      .from('.footer-col', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
      }, '-=0.8')
      .from('.footer-decor--left', {
        x: -36,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.5')
      .from('.footer-decor--right', {
        x: 36,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.8')
      .from('.footer-contact-item', {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
      }, '-=0.5');

    if (isDesktop) {
      window.gsap.to('[data-parallax-footer-mountains]', {
        y: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: footerSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  } else {
    document.querySelectorAll('.footer-wave-stroke, .footer-wave-stroke-bottom').forEach((p) => {
      p.style.strokeDashoffset = '0';
    });
  }

  // 10. Interactive Facility & Product Gallery Lightbox + Scroll Animations
  const galleryItems = [
    {
      src: 'assets/about-mine-facility.jpg',
      title: 'Salt Mountains & Manufacturing Facility',
      desc: 'Himalayan salt mountains and modern salt manufacturing facility landscape.',
    },
    {
      src: 'assets/cat-edible-pink.jpg',
      title: 'Edible Himalayan Pink Salt',
      desc: 'Fine and coarse Himalayan pink salt granules in wooden bowl and glass jar.',
    },
    {
      src: 'assets/cat-lamps.jpg',
      title: 'Himalayan Salt Lamps',
      desc: 'Natural hand-crafted Himalayan pink salt lamps with warm lighting on wooden bases.',
    },
    {
      src: 'assets/cat-private-label.jpg',
      title: 'Private Label Packaging',
      desc: 'Custom kraft pouches, glass grinders, retail jars, and export packaging boxes.',
    },
    {
      src: 'assets/quality-processing.jpg',
      title: 'Modern Salt Processing Facility',
      desc: 'Stainless steel processing machinery, conveyor belt, and hygienic inspection line.',
    },
  ];

  const lightbox = document.getElementById('galleryLightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxCounter = document.getElementById('lightboxCounter');
  let activeGalleryIdx = 0;
  let lastFocusedEl = null;

  const renderLightbox = () => {
    const item = galleryItems[activeGalleryIdx];
    if (!item || !lightboxImg) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxDesc) lightboxDesc.textContent = item.desc;
    if (lightboxCounter) lightboxCounter.textContent = `${activeGalleryIdx + 1} / ${galleryItems.length}`;
  };

  const openLightbox = (idx) => {
    if (!lightbox) return;
    lastFocusedEl = document.activeElement;
    activeGalleryIdx = ((idx % galleryItems.length) + galleryItems.length) % galleryItems.length;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  document.querySelectorAll('.js-gallery-open').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-gallery-index') || '0', 10);
      openLightbox(idx);
    });
  });

  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      activeGalleryIdx = (activeGalleryIdx - 1 + galleryItems.length) % galleryItems.length;
      renderLightbox();
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      activeGalleryIdx = (activeGalleryIdx + 1) % galleryItems.length;
      renderLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') {
      activeGalleryIdx = (activeGalleryIdx - 1 + galleryItems.length) % galleryItems.length;
      renderLightbox();
    } else if (e.key === 'ArrowRight') {
      activeGalleryIdx = (activeGalleryIdx + 1) % galleryItems.length;
      renderLightbox();
    }
  });

  if (lightbox) {
    let touchStartX = null;
    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      if (touchStartX === null) return;
      const delta = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(delta) > 40) {
        activeGalleryIdx = delta > 0
          ? (activeGalleryIdx - 1 + galleryItems.length) % galleryItems.length
          : (activeGalleryIdx + 1) % galleryItems.length;
        renderLightbox();
      }
    });
  }

  const gallerySection = document.getElementById('gallery');
  if (gallerySection && !prefersReducedMotion && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    const gTl = window.gsap.timeline({
      scrollTrigger: {
        trigger: gallerySection,
        start: 'top 76%',
        once: true,
      },
    });

    gTl
      .from('.gallery-emblem, .gallery-label, .gallery-heading, .gallery-subtitle', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
      })
      .from('.gallery-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
      }, '-=0.4')
      .from('.gallery-center-btn', {
        scale: 0.85,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
      }, '-=0.35');
  }
});
