function toggleMenu() {
            const menu = document.querySelector(".menu-links");
            const icon = document.querySelector(".hamburger-icon");

            if (menu.classList.contains("max-h-0")) {
                menu.classList.remove("max-h-0");
                menu.classList.add("max-h-[300px]", "border", "p-4");
            } else {
                menu.classList.add("max-h-0");
                menu.classList.remove("max-h-[300px]", "border", "p-4");
            }

            icon.classList.toggle("open");
            const spans = icon.querySelectorAll("span");
            if (icon.classList.contains("open")) {
                spans[0].classList.add("rotate-45", "translate-y-2.5");
                spans[1].classList.add("opacity-0");
                spans[2].classList.add("-rotate-45", "-translate-y-2.5");
            } else {
                spans[0].classList.remove("rotate-45", "translate-y-2.5");
                spans[1].classList.remove("opacity-0");
                spans[2].classList.remove("-rotate-45", "-translate-y-2.5");
            }
        }

        document.addEventListener("DOMContentLoaded", function () {
            const reveals = document.querySelectorAll(".reveal");
            const backToTopBtn = document.getElementById("backToTop");

            const handleScroll = () => {
                const windowHeight = window.innerHeight;
                const elementVisible = 150;

                // Reveal animations
                reveals.forEach((reveal) => {
                    const elementTop = reveal.getBoundingClientRect().top;
                    if (elementTop < windowHeight - elementVisible) {
                        reveal.classList.add("active");
                    }
                });

                // Back to Top Button visibility
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add("show");
                } else {
                    backToTopBtn.classList.remove("show");
                }
            };

            window.addEventListener("scroll", handleScroll);
            handleScroll(); // Trigger once on load
        });

        // Smooth Scroll to Top
        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }