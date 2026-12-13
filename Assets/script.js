const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open navigation');
    });
});

const sections = document.querySelectorAll('main section[id]');
const pageLinks = document.querySelectorAll('.nav-links a');

function highlightNavigation() {
    let current = 'home';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 160) {
            current = section.id;
        }
    });
    pageLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}

window.addEventListener('scroll', highlightNavigation, { passive: true });
highlightNavigation();

const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

document.querySelectorAll('.project-details-button').forEach(button => {
    button.addEventListener('click', () => {
        const template = document.getElementById(button.dataset.details);
        const projectInfo = button.closest('.project-info') || button.closest('.featured-copy');
        const projectTitle = projectInfo ? projectInfo.querySelector('h3') : null;
        const panel = document.getElementById(button.getAttribute('aria-controls'));

        if (!(template instanceof HTMLTemplateElement) || !projectTitle || !panel) {
            throw new Error(`Project details are missing for "${button.dataset.details}".`);
        }

        const isOpen = button.getAttribute('aria-expanded') === 'true';
        document.querySelectorAll('.project-details-button').forEach(trigger => {
            trigger.setAttribute('aria-expanded', 'false');
            trigger.textContent = 'Details';
        });
        document.querySelectorAll('.project-details-display').forEach(detailsPanel => {
            detailsPanel.hidden = true;
            detailsPanel.replaceChildren();
        });

        if (isOpen) {
            return;
        }

        const heading = document.createElement('div');
        heading.className = 'project-detail-heading';
        const title = document.createElement('h3');
        title.textContent = projectTitle.textContent;
        const closeButton = document.createElement('button');
        closeButton.className = 'project-details-close';
        closeButton.type = 'button';
        closeButton.textContent = 'Close details';
        closeButton.addEventListener('click', () => {
            panel.hidden = true;
            panel.replaceChildren();
            button.setAttribute('aria-expanded', 'false');
            button.textContent = 'Details';
            button.focus();
        });
        heading.append(title, closeButton);
        panel.replaceChildren(heading, template.content.cloneNode(true));
        panel.hidden = false;
        button.setAttribute('aria-expanded', 'true');
        button.textContent = 'Hide details';
    });
});
