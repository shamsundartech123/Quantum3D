document.querySelectorAll('.nav-links a, .nav-cta, .hero-actions a').forEach(link => {
    link.addEventListener('click', event => {
        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            event.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.hero, .section, .product-card, .quote-card, .contact-panel').forEach(element => {
    observer.observe(element);
});

const form = document.querySelector('.contact-form');
if (form) {
    const messageBox = document.createElement('p');
    messageBox.className = 'form-message';
    form.appendChild(messageBox);

    form.addEventListener('submit', async event => {
        event.preventDefault();

        const button = form.querySelector('button');
        if (button) {
            button.disabled = true;
            button.textContent = 'Sending...';
        }

        const formData = new FormData(form);
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    Accept: 'application/json'
                }
            });

            const result = await response.json();
            if (result.success) {
                messageBox.textContent = 'Message sent successfully. Thank you!';
                messageBox.classList.remove('error');
                messageBox.classList.add('success');
                form.reset();
            } else {
                messageBox.textContent = 'Could not send your message. Please try again.';
                messageBox.classList.remove('success');
                messageBox.classList.add('error');
            }
        } catch (error) {
            messageBox.textContent = 'Submission failed. Please check your connection and try again.';
            messageBox.classList.remove('success');
            messageBox.classList.add('error');
        }

        if (button) {
            button.disabled = false;
            button.textContent = 'Send Message';
        }
    });
}