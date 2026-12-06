const header = document.getElementById("header");
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");
const whatsapp = document.body.dataset.whatsapp;

const closeMenu = () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
};

menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});

nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

document.querySelectorAll(".js-wa").forEach((link) => {
    if (!whatsapp) return;
    const text = encodeURIComponent(link.dataset.msg || "Hola Trazora Studio");
    link.href = `https://wa.me/${whatsapp}?text=${text}`;
    link.target = "_blank";
    link.rel = "noopener";
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    revealObserver.observe(el);
});

const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    button.disabled = true;
    button.textContent = "Enviando...";
    statusText.className = "form__status";
    statusText.textContent = "";

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error();
        form.reset();
        statusText.classList.add("is-ok");
        statusText.textContent = "¡Gracias! Te responderemos en menos de 24 horas.";
    } catch {
        statusText.classList.add("is-error");
        statusText.textContent = "No se pudo enviar. Escríbenos por WhatsApp y te atendemos al momento.";
    } finally {
        button.disabled = false;
        button.textContent = "Enviar mensaje";
    }
});

document.getElementById("year").textContent = new Date().getFullYear();
