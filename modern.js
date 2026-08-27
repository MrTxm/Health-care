(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    // Public-page mobile navigation. This keeps the project independent of
    // conflicting Bootstrap JavaScript versions used by the original files.
    document.querySelectorAll('.site-navbar').forEach(function (navbar) {
      const targetId = navbar.getAttribute('data-nav-target');
      const menu = targetId ? document.getElementById(targetId) : navbar.querySelector('.navbar-collapse');
      const toggler = navbar.querySelector('.navbar-toggler');
      if (!menu || !toggler) return;

      toggler.addEventListener('click', function () {
        const isOpen = menu.classList.toggle('show');
        toggler.setAttribute('aria-expanded', String(isOpen));
      });

      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          if (window.innerWidth < 992) {
            menu.classList.remove('show');
            toggler.setAttribute('aria-expanded', 'false');
          }
        });
      });
    });

    // Dashboard mobile sidebar.
    document.querySelectorAll('.dashboard-page .sidebar-toggler').forEach(function (button) {
      const sidebarId = button.getAttribute('data-sidebar-target') || 'sidebar';
      const sidebar = document.getElementById(sidebarId);
      if (!sidebar) return;

      button.addEventListener('click', function () {
        const open = sidebar.classList.toggle('mobile-open');
        button.setAttribute('aria-expanded', String(open));
      });

      sidebar.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
          if (window.innerWidth < 768) sidebar.classList.remove('mobile-open');
        });
      });
    });

    // Lightweight dropdown behavior for the original Bootstrap-style controls.
    document.querySelectorAll('[data-toggle="dropdown"]').forEach(function (toggle) {
      toggle.addEventListener('click', function (event) {
        event.preventDefault();
        const menu = toggle.nextElementSibling;
        if (menu && menu.classList.contains('dropdown-menu')) {
          document.querySelectorAll('.dropdown-menu.show').forEach(function (openMenu) {
            if (openMenu !== menu) openMenu.classList.remove('show');
          });
          menu.classList.toggle('show');
          toggle.setAttribute('aria-expanded', String(menu.classList.contains('show')));
        }
      });
    });

    // Close dashboard sidebar when clicking outside it on mobile.
    document.addEventListener('click', function (event) {
      if (window.innerWidth >= 768) return;
      const sidebar = document.querySelector('.dashboard-page .sidebar.mobile-open');
      if (!sidebar) return;
      const toggler = document.querySelector('.dashboard-page .sidebar-toggler');
      if (!sidebar.contains(event.target) && (!toggler || !toggler.contains(event.target))) {
        sidebar.classList.remove('mobile-open');
      }
    });
  });
})();
