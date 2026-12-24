// NovaTech - Interactive Website

document.addEventListener("DOMContentLoaded", () => {

    // Update footer year automatically
    const footer = document.querySelector(".footer-content > span");

    if (footer) {
        footer.textContent =
            `© ${new Date().getFullYear()} NOVATECH. ALL RIGHTS RESERVED.`;
    }

    // Scroll reveal animations
    const revealElements = document.querySelectorAll(
        ".about-content, .service-card, .statement, .contact-panel"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });
    }

    // Smooth navigation feedback
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const target = document.querySelector(link.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

});
