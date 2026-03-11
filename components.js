/**
 * NexaTech — Component Loader
 * Fetches shared HTML components (header, footer) and injects them into the page.
 */

const ComponentLoader = {
    /**
     * Load an HTML component from the components/ directory
     * @param {string} name - Component name (e.g., 'header', 'footer')
     * @param {HTMLElement} target - Target element to inject into
     */
    async load(name, target) {
        try {
            const response = await fetch(`components/${name}.html`);
            if (!response.ok) throw new Error(`Failed to load component: ${name}`);
            const html = await response.text();
            target.innerHTML = html;
        } catch (error) {
            console.warn(`Component "${name}" could not be loaded:`, error.message);
        }
    },

    /**
     * Auto-load all components with data-component attribute
     */
    async loadAll() {
        const targets = document.querySelectorAll('[data-component]');
        const promises = Array.from(targets).map(target => {
            const name = target.getAttribute('data-component');
            return this.load(name, target);
        });
        await Promise.all(promises);

        // After all components are loaded, set active nav link
        this.setActiveNavLink();
    },

    /**
     * Highlight the current page's nav link
     */
    setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('active');
            }
        });
    }
};
