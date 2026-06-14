'use strict';
document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const desktopNav = document.getElementById('desktop-nav');
    const mobileNavLinks = document.getElementById('mobile-nav-links');

    // 1. Fetch Navigation Data
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            renderNav(data);
        })
        .catch(error => console.error('Error loading navigation:', error));

    // 2. Render Navigation Items
    function renderNav(data) {
        if (!data || !Array.isArray(data)) return;

        // Desktop Render
        desktopNav.innerHTML = data.map(item => `
            <li>
                <a href="#" class="nav-link flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#7C3AED] transition-colors">
                    <i data-lucide="${item.icon}" class="w-4 h-4"></i>
                    ${item.label}
                </a>
            </li>
        `).join('');

        // Mobile Render
        mobileNavLinks.innerHTML = data.map(item => `
            <a href="#" class="flex items-center gap-3 p-3 text-gray-700 hover:bg-[#F5F3FF] hover:text-[#7C3AED] rounded-xl transition-all">
                <i data-lucide="${item.icon}" class="w-5 h-5"></i>
                <span class="font-medium">${item.label}</span>
            </a>
        `).join('');

        // Refresh Lucide Icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // 3. Mobile Menu Toggle Logic
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.contains('active');
            
            if (isOpen) {
                mobileMenu.classList.remove('active');
                setTimeout(() => mobileMenu.classList.add('hidden'), 300);
            } else {
                mobileMenu.classList.remove('hidden');
                // Small delay to trigger CSS animation
                setTimeout(() => mobileMenu.classList.add('active'), 10);
            }

            menuToggle.setAttribute('aria-expanded', String(!isOpen));
            menuToggle.querySelector('.menu-icon')?.classList.toggle('hidden');
            menuToggle.querySelector('.close-icon')?.classList.toggle('hidden');
        });
    }

    // 4. Sticky Header Effect on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});