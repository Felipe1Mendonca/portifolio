(function () {
  'use strict';

  const interestButtons = Array.from(document.querySelectorAll('[data-interest]'));
  const portfolioCards = Array.from(document.querySelectorAll('.portfolio-card'));
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const statusText = document.getElementById('status-text');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailValueEl = document.getElementById('contact-email-value');
  const copyFeedbackEl = document.getElementById('copy-feedback');
  const revealSections = Array.from(document.querySelectorAll('.reveal-section'));

  let activeInterest = null;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    revealSections.forEach((section) => observer.observe(section));
  } else {
    revealSections.forEach((section) => section.classList.add('is-visible'));
  }

  function renderState() {
    const hasInterest = activeInterest !== null;
    if (resetFiltersBtn) {
      resetFiltersBtn.classList.toggle('hidden', !hasInterest);
    }

    interestButtons.forEach((btn) => {
      const id = btn.getAttribute('data-interest');
      btn.setAttribute('aria-pressed', String(activeInterest === id));
    });

    let highlightedCount = 0;

    portfolioCards.forEach((card) => {
      const relatedList = (card.getAttribute('data-related-interests') || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const isMatch = hasInterest && relatedList.includes(activeInterest);
      card.classList.toggle('hidden', false);
      card.classList.toggle('is-highlighted', isMatch);
      card.classList.toggle('is-dimmed', hasInterest && !isMatch);

      if (isMatch) {
        highlightedCount += 1;
      }
    });

    if (statusText) {
      if (hasInterest) {
        const selectedBtn = interestButtons.find((b) => b.getAttribute('data-interest') === activeInterest);
        const label = selectedBtn ? selectedBtn.querySelector('span:last-child').textContent.trim() : activeInterest;
        statusText.textContent = `Destacando ${highlightedCount} item${highlightedCount === 1 ? '' : 's'} relacionado${highlightedCount === 1 ? '' : 's'} a: ${label}.`;
      } else {
        statusText.textContent = 'Clique em um interesse para destacar itens relacionados.';
      }
    }
  }

  interestButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const clickedId = btn.getAttribute('data-interest');
      activeInterest = activeInterest === clickedId ? null : clickedId;
      renderState();
    });
  });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      activeInterest = null;
      renderState();
    });
  }

  if (copyEmailBtn && emailValueEl && copyFeedbackEl) {
    copyEmailBtn.addEventListener('click', () => {
      const emailAddress = (emailValueEl.textContent || '').trim();
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(emailAddress).then(
          () => {
            copyFeedbackEl.textContent = 'E-mail copiado para a área de transferência.';
            window.setTimeout(() => { copyFeedbackEl.textContent = ''; }, 3000);
          },
          () => fallbackCopy(emailAddress)
        );
      } else {
        fallbackCopy(emailAddress);
      }
    });
  }

  function fallbackCopy(emailAddress) {
    const tempInput = document.createElement('textarea');
    tempInput.value = emailAddress;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'absolute';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (err) {
      copied = false;
    }

    document.body.removeChild(tempInput);
    copyFeedbackEl.textContent = copied
      ? 'E-mail copiado para a área de transferência.'
      : 'Selecione e copie o endereço exibido acima.';

    window.setTimeout(() => {
      copyFeedbackEl.textContent = '';
    }, 3000);
  }

  renderState();
})();
