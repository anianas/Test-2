(function() {
  const dropdown = document.getElementById('servicesDropdown');
  const dropdownMenu = document.getElementById('servicesMenu');
  const modalOverlay = document.getElementById('modalOverlay');
  const openModalBtn = document.getElementById('openModalBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');

  let isDropdownOpen = false;

  // ---------- Dropdown ----------
  const toggleDropdown = (e) => {
    e.preventDefault();
    isDropdownOpen = !isDropdownOpen;
    dropdownMenu.classList.toggle('show', isDropdownOpen);
  };

  const closeDropdown = (e) => {
    if (!dropdown.contains(e.target)) {
      dropdownMenu.classList.remove('show');
      isDropdownOpen = false;
    }
  };

  dropdown.addEventListener('click', toggleDropdown);
  document.addEventListener('click', closeDropdown);

  dropdown.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDropdown(e);
    }
    if (e.key === 'Escape') {
      dropdownMenu.classList.remove('show');
      isDropdownOpen = false;
      dropdown.focus();
    }
  });

  // ---------- Modal ----------
  const openModal = () => {
    modalOverlay.classList.add('show');
    modalOverlay.querySelector('.modal').focus();
  };

  const closeModal = () => {
    modalOverlay.classList.remove('show');
    openModalBtn.focus();
  };

  openModalBtn.addEventListener('click', openModal);
  closeModalBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('show')) {
      closeModal();
    }
  });
})();
