/* =========================================================
   LIANA SOLUTION
   GLOBAL JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* -----------------------------------------------------
       ELEMENT REFERENCES
    ----------------------------------------------------- */

    const siteHeader = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const backTop = document.getElementById("backTop");

    /* -----------------------------------------------------
       STICKY HEADER
    ----------------------------------------------------- */

    const handleHeaderScroll = () => {
        if (!siteHeader) return;

        if (window.scrollY > 30) {
            siteHeader.classList.add("scrolled");
        } else {
            siteHeader.classList.remove("scrolled");
        }

        if (backTop) {
            if (window.scrollY > 500) {
                backTop.classList.add("show");
            } else {
                backTop.classList.remove("show");
            }
        }
    };

    window.addEventListener("scroll", handleHeaderScroll, {
        passive: true
    });

    handleHeaderScroll();

    /* -----------------------------------------------------
       MOBILE MENU
    ----------------------------------------------------- */

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        const menuLinks = navMenu.querySelectorAll("a");

        menuLinks.forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );
            });
        });

        document.addEventListener("click", event => {

            const clickedInside =
                navMenu.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInside) {
                navMenu.classList.remove("open");
                menuToggle.classList.remove("active");
            }
        });
    }

    /* -----------------------------------------------------
       BACK TO TOP
    ----------------------------------------------------- */

    if (backTop) {

        backTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    /* -----------------------------------------------------
       SCROLL REVEAL
    ----------------------------------------------------- */

    const revealElements =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) return;

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);
                    });
                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -40px 0px"
                }
            );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("revealed");
        });
    }

    /* -----------------------------------------------------
       HEART / FAVOURITE BUTTONS
    ----------------------------------------------------- */

    const heartButtons =
        document.querySelectorAll(".heart-btn");

    heartButtons.forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();
            event.stopPropagation();

            button.classList.toggle("saved");

            const icon = button.querySelector("i");

            if (!icon) return;

            if (button.classList.contains("saved")) {

                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");

            } else {

                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");
            }
        });
    });

    /* -----------------------------------------------------
       SCOOTER FILTER
    ----------------------------------------------------- */

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const catalogueCards =
        document.querySelectorAll(".catalogue-card");

    if (filterButtons.length && catalogueCards.length) {

        filterButtons.forEach(button => {

            button.addEventListener("click", () => {

                const filter =
                    button.dataset.filter;

                filterButtons.forEach(btn => {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                catalogueCards.forEach(card => {

                    const category =
                        card.dataset.category;

                    const shouldShow =
                        filter === "all" ||
                        category === filter;

                    if (shouldShow) {

                        card.classList.remove("hidden");

                        requestAnimationFrame(() => {
                            card.style.animation =
                                "catalogueIn 0.4s ease";
                        });

                    } else {

                        card.classList.add("hidden");
                    }
                });
            });
        });
    }

    /* -----------------------------------------------------
       SCOOTER DETAILS MODAL
    ----------------------------------------------------- */

    const detailsModal =
        document.getElementById("detailsModal");

    const modalClose =
        document.getElementById("modalClose");

    const detailsButtons =
        document.querySelectorAll(".details-btn");

    const modalName =
        document.getElementById("modalName");

    const modalPrice =
        document.getElementById("modalPrice");

    const modalRange =
        document.getElementById("modalRange");

    const modalBattery =
        document.getElementById("modalBattery");

    const modalSpeed =
        document.getElementById("modalSpeed");

    const modalCharge =
        document.getElementById("modalCharge");

    const modalEnquire =
        document.querySelector(".modal-enquire");

    const openModal = button => {

        if (!detailsModal) return;

        const data = button.dataset;

        if (modalName) {
            modalName.textContent = data.name || "";
        }

        if (modalPrice) {
            modalPrice.textContent = data.price || "";
        }

        if (modalRange) {
            modalRange.textContent = data.range || "";
        }

        if (modalBattery) {
            modalBattery.textContent = data.battery || "";
        }

        if (modalSpeed) {
            modalSpeed.textContent = data.speed || "";
        }

        if (modalCharge) {
            modalCharge.textContent = data.charge || "";
        }

        if (modalEnquire) {

            const scooter =
                encodeURIComponent(data.name || "");

            modalEnquire.href =
                `contact.html?scooter=${scooter}`;
        }

        detailsModal.classList.add("active");

        document.body.classList.add("modal-open");
    };

    const closeModal = () => {

        if (!detailsModal) return;

        detailsModal.classList.remove("active");

        document.body.classList.remove("modal-open");
    };

    detailsButtons.forEach(button => {

        button.addEventListener("click", () => {
            openModal(button);
        });
    });

    if (modalClose) {
        modalClose.addEventListener("click", closeModal);
    }

    if (detailsModal) {

        detailsModal.addEventListener("click", event => {

            if (event.target === detailsModal) {
                closeModal();
            }
        });
    }

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeModal();
        }
    });

    /* -----------------------------------------------------
       CONTACT FORM
    ----------------------------------------------------- */

    const callbackForm =
        document.getElementById("callbackForm");

    if (callbackForm) {

        const nameInput =
            document.getElementById("name");

        const phoneInput =
            document.getElementById("phone");

        const emailInput =
            document.getElementById("email");

        const scooterSelect =
            document.getElementById("scooter");

        const messageInput =
            document.getElementById("message");

        const successMessage =
            document.getElementById("successMessage");

        const closeSuccess =
            document.getElementById("closeSuccess");

        const submitButton =
            document.getElementById("submitButton");

        const charCount =
            document.getElementById("charCount");

        /* -------------------------------------------------
           PREFILL SCOOTER FROM URL
        ------------------------------------------------- */

        const params =
            new URLSearchParams(window.location.search);

        const scooterFromUrl =
            params.get("scooter");

        if (scooterFromUrl && scooterSelect) {

            const optionExists =
                Array.from(scooterSelect.options)
                    .some(option =>
                        option.value === scooterFromUrl
                    );

            if (optionExists) {
                scooterSelect.value = scooterFromUrl;
            }
        }

        /* -------------------------------------------------
           PHONE INPUT
        ------------------------------------------------- */

        if (phoneInput) {

            phoneInput.addEventListener("input", () => {

                phoneInput.value =
                    phoneInput.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
            });
        }

        /* -------------------------------------------------
           CHARACTER COUNTER
        ------------------------------------------------- */

        if (messageInput && charCount) {

            const updateCount = () => {

                charCount.textContent =
                    messageInput.value.length;
            };

            messageInput.addEventListener(
                "input",
                updateCount
            );

            updateCount();
        }

        /* -------------------------------------------------
           VALIDATION HELPERS
        ------------------------------------------------- */

        const setError = (
            input,
            errorElement,
            message
        ) => {

            if (input) {
                input.closest(".form-group")
                    ?.classList.add("invalid");
            }

            if (errorElement) {
                errorElement.textContent = message;
            }
        };

        const clearError = (
            input,
            errorElement
        ) => {

            if (input) {
                input.closest(".form-group")
                    ?.classList.remove("invalid");
            }

            if (errorElement) {
                errorElement.textContent = "";
            }
        };

        const validateName = () => {

            const value =
                nameInput?.value.trim();

            const error =
                document.getElementById("nameError");

            if (!value) {
                setError(
                    nameInput,
                    error,
                    "Please enter your name."
                );
                return false;
            }

            if (value.length < 2) {
                setError(
                    nameInput,
                    error,
                    "Please enter a valid name."
                );
                return false;
            }

            clearError(nameInput, error);
            return true;
        };

        const validatePhone = () => {

            const value =
                phoneInput?.value.trim();

            const error =
                document.getElementById("phoneError");

            const phonePattern =
                /^[6-9]\d{9}$/;

            if (!value) {
                setError(
                    phoneInput,
                    error,
                    "Please enter your phone number."
                );
                return false;
            }

            if (!phonePattern.test(value)) {
                setError(
                    phoneInput,
                    error,
                    "Enter a valid 10-digit mobile number."
                );
                return false;
            }

            clearError(phoneInput, error);
            return true;
        };

        const validateEmail = () => {

            const value =
                emailInput?.value.trim();

            const error =
                document.getElementById("emailError");

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!value) {
                setError(
                    emailInput,
                    error,
                    "Please enter your email."
                );
                return false;
            }

            if (!emailPattern.test(value)) {
                setError(
                    emailInput,
                    error,
                    "Please enter a valid email."
                );
                return false;
            }

            clearError(emailInput, error);
            return true;
        };

        /* -------------------------------------------------
           LIVE VALIDATION
        ------------------------------------------------- */

        nameInput?.addEventListener(
            "blur",
            validateName
        );

        phoneInput?.addEventListener(
            "blur",
            validatePhone
        );

        emailInput?.addEventListener(
            "blur",
            validateEmail
        );

        nameInput?.addEventListener(
            "input",
            () => {
                if (nameInput.value.trim()) {
                    clearError(
                        nameInput,
                        document.getElementById("nameError")
                    );
                }
            }
        );

        phoneInput?.addEventListener(
            "input",
            () => {
                if (/^[6-9]\d{9}$/.test(phoneInput.value)) {
                    clearError(
                        phoneInput,
                        document.getElementById("phoneError")
                    );
                }
            }
        );

        emailInput?.addEventListener(
            "input",
            () => {
                if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
                    clearError(
                        emailInput,
                        document.getElementById("emailError")
                    );
                }
            }
        );

        /* -------------------------------------------------
           FORM SUBMIT
        ------------------------------------------------- */

        callbackForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();

                const validName =
                    validateName();

                const validPhone =
                    validatePhone();

                const validEmail =
                    validateEmail();

                if (
                    !validName ||
                    !validPhone ||
                    !validEmail
                ) {

                    const firstInvalid =
                        callbackForm.querySelector(
                            ".invalid input"
                        );

                    firstInvalid?.focus();

                    return;
                }

                if (submitButton) {

                    submitButton.classList.add("loading");

                    const buttonText =
                        submitButton.querySelector("span");

                    const buttonIcon =
                        submitButton.querySelector("i");

                    if (buttonText) {
                        buttonText.textContent =
                            "Submitting...";
                    }

                    if (buttonIcon) {
                        buttonIcon.className =
                            "fa-solid fa-spinner";
                    }
                }

                setTimeout(() => {

                    if (submitButton) {
                        submitButton.classList.remove("loading");

                        const buttonText =
                            submitButton.querySelector("span");

                        const buttonIcon =
                            submitButton.querySelector("i");

                        if (buttonText) {
                            buttonText.textContent =
                                "Request Submitted";
                        }

                        if (buttonIcon) {
                            buttonIcon.className =
                                "fa-solid fa-check";
                        }
                    }

                    if (successMessage) {
                        successMessage.classList.add("show");
                    }

                    callbackForm.reset();

                    if (charCount) {
                        charCount.textContent = "0";
                    }

                    setTimeout(() => {

                        if (submitButton) {

                            const buttonText =
                                submitButton.querySelector("span");

                            const buttonIcon =
                                submitButton.querySelector("i");

                            if (buttonText) {
                                buttonText.textContent =
                                    "Request a Callback";
                            }

                            if (buttonIcon) {
                                buttonIcon.className =
                                    "fa-solid fa-arrow-right";
                            }
                        }

                    }, 3000);

                }, 850);
            }
        );

        /* -------------------------------------------------
           CLOSE SUCCESS MESSAGE
        ------------------------------------------------- */

        closeSuccess?.addEventListener(
            "click",
            () => {
                successMessage?.classList.remove("show");
            }
        );
    }

    /* -----------------------------------------------------
       SMOOTH INTERNAL LINKS
    ----------------------------------------------------- */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const headerHeight =
                siteHeader?.offsetHeight || 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                10;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });
        });
    });

    /* -----------------------------------------------------
       ACTIVE NAV FOR SAME-PAGE HASH
    ----------------------------------------------------- */

    const currentPath =
        window.location.pathname
            .split("/")
            .pop() || "index.html";

    document.querySelectorAll(
        ".nav-link"
    ).forEach(link => {

        const href =
            link.getAttribute("href");

        if (!href) return;

        if (
            href === currentPath ||
            (currentPath === "" &&
             href === "index.html")
        ) {
            link.classList.add("active");
        }
    });

    /* -----------------------------------------------------
       ADD DYNAMIC CATALOGUE ANIMATION
    ----------------------------------------------------- */

    const dynamicStyle =
        document.createElement("style");

    dynamicStyle.textContent = `
        @keyframes catalogueIn {
            from {
                opacity: 0;
                transform: translateY(12px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;

    document.head.appendChild(dynamicStyle);

    /* -----------------------------------------------------
       IMAGE FALLBACK
    ----------------------------------------------------- */

    document.querySelectorAll("img").forEach(image => {

        image.addEventListener("error", () => {

            image.style.display = "none";

            const parent =
                image.parentElement;

            if (parent) {
                parent.classList.add("image-fallback");
            }
        });
    });

});
