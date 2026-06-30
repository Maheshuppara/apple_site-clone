document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------------
    // Scroll Animation - Intersection Observer
    // -------------------------------------------------------------
    const animateElements = document.querySelectorAll(".scroll-animate");
    const animateObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animated");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
    });

    animateElements.forEach(element => {
        animateObserver.observe(element);
    });

    // -------------------------------------------------------------
    // Global Header & Desktop Navigation UI Actions
    // -------------------------------------------------------------
    const searchBtn = document.getElementById("search-btn");
    const searchOverlay = document.getElementById("search-overlay");
    const searchInput = document.getElementById("search-input");
    const searchClearBtn = document.getElementById("search-clear-btn");
    const bagBtn = document.getElementById("bag-btn");
    const bagDropdown = document.getElementById("bag-dropdown");
    const globalHeader = document.getElementById("global-header");

    // Search Toggle
    searchBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        bagDropdown.classList.remove("active"); // close bag if open
        searchOverlay.classList.toggle("active");
        
        if (searchOverlay.classList.contains("active")) {
            searchInput.focus();
        }
    });

    // Search Input text handling
    searchInput.addEventListener("input", () => {
        if (searchInput.value.trim().length > 0) {
            searchClearBtn.style.display = "block";
        } else {
            searchClearBtn.style.display = "none";
        }
    });

    searchClearBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchInput.focus();
        searchClearBtn.style.display = "none";
    });

    // Bag Dropdown Toggle
    bagBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        searchOverlay.classList.remove("active"); // close search if open
        bagDropdown.classList.toggle("active");
    });

    // Close Dropdowns on Click Outside
    document.addEventListener("click", (e) => {
        if (!searchOverlay.contains(e.target) && e.target !== searchBtn) {
            searchOverlay.classList.remove("active");
        }
        if (!bagDropdown.contains(e.target) && e.target !== bagBtn) {
            bagDropdown.classList.remove("active");
        }
    });

    // ESC Key to close overlays
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            searchOverlay.classList.remove("active");
            bagDropdown.classList.remove("active");
        }
    });

    // -------------------------------------------------------------
    // Mobile Hamburger Menu Navigation Toggle
    // -------------------------------------------------------------
    const menuToggleBtn = document.getElementById("menu-toggle-btn");
    const mobileNavOverlay = document.getElementById("mobile-nav-overlay");

    menuToggleBtn.addEventListener("click", () => {
        const isOpen = globalHeader.classList.toggle("menu-open");
        mobileNavOverlay.classList.toggle("active");
        
        if (isOpen) {
            document.body.style.overflow = "hidden"; // disable scroll
        } else {
            document.body.style.overflow = ""; // enable scroll
        }
    });

    // Close mobile menu on clicking any navigation link
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");
    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            globalHeader.classList.remove("menu-open");
            mobileNavOverlay.classList.remove("active");
            document.body.style.overflow = "";
        });
    });

    // -------------------------------------------------------------
    // Apple TV+ Carousel Slider Logic
    // -------------------------------------------------------------
    const track = document.getElementById("carousel-track");
    const slides = Array.from(track.children);
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const dotsContainer = document.getElementById("carousel-dots");
    const dots = Array.from(dotsContainer.children);
    
    let currentSlideIndex = 0;
    let slideInterval = null;
    const slideDuration = 5000; // 5 seconds per slide

    const updateCarousel = (targetIndex) => {
        // Handle wrapping limits
        if (targetIndex < 0) {
            targetIndex = slides.length - 1;
        } else if (targetIndex >= slides.length) {
            targetIndex = 0;
        }

        // Shift track transform
        const percentage = -targetIndex * 25; // 4 slides -> 25% each
        track.style.transform = `translateX(${percentage}%)`;

        // Update active classes for slides
        slides.forEach((slide, i) => {
            if (i === targetIndex) {
                slide.classList.add("active");
            } else {
                slide.classList.remove("active");
            }
        });

        // Update active dots
        dots.forEach((dot, i) => {
            if (i === targetIndex) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }
        });

        currentSlideIndex = targetIndex;
    };

    const startSlideShow = () => {
        stopSlideShow();
        slideInterval = setInterval(() => {
            updateCarousel(currentSlideIndex + 1);
        }, slideDuration);
    };

    const stopSlideShow = () => {
        if (slideInterval) {
            clearInterval(slideInterval);
        }
    };

    // TV Slider controls handlers
    nextBtn.addEventListener("click", () => {
        updateCarousel(currentSlideIndex + 1);
        startSlideShow(); // restart interval
    });

    prevBtn.addEventListener("click", () => {
        updateCarousel(currentSlideIndex - 1);
        startSlideShow(); // restart interval
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            updateCarousel(index);
            startSlideShow(); // restart interval
        });
    });

    // Start auto slider on launch
    startSlideShow();

    // Pause slideshow on hover
    const carouselContainer = document.getElementById("carousel-container");
    carouselContainer.addEventListener("mouseenter", stopSlideShow);
    carouselContainer.addEventListener("mouseleave", startSlideShow);

    // -------------------------------------------------------------
    // Mobile Footer Directory Accordion Toggles
    // -------------------------------------------------------------
    const directoryTitles = document.querySelectorAll(".directory-title");
    
    directoryTitles.forEach(title => {
        title.addEventListener("click", () => {
            // Only trigger accordion behavior if window is less than or equal to 768px (mobile viewport)
            if (window.innerWidth <= 768) {
                const parentSection = title.parentElement;
                
                // Toggle active class on current section
                const isActive = parentSection.classList.contains("active");
                
                // Optional: Close other accordions in the same column
                const column = parentSection.parentElement;
                const siblingSections = column.querySelectorAll(".directory-section");
                siblingSections.forEach(sec => sec.classList.remove("active"));

                if (!isActive) {
                    parentSection.classList.add("active");
                }
            }
        });
    });

    // Reset mobile footer section state on window resize
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            const allSections = document.querySelectorAll(".directory-section");
            allSections.forEach(sec => sec.classList.remove("active"));
        }
    });
});
