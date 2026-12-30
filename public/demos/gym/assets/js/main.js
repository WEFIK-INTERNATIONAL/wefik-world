/* No libraries. Every feature switches itself on only when its markup is on the page. */
(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /* Mobile menu */
  const toggle = $('[data-nav-toggle]');
  const nav = $('[data-nav]');
  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
  }

  /* Filters: buttons with data-filter="value" show items whose data-tags contains that value */
  $$('[data-filter-group]').forEach((group) => {
    const target = $(group.dataset.filterGroup);
    if (!target) return;
    const items = $$('[data-tags]', target);
    const empty = $('[data-filter-empty]', target);
    group.addEventListener('click', (event) => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      const value = button.dataset.filter;
      $$('[data-filter]', group).forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      let shown = 0;
      items.forEach((item) => {
        const match = value === 'all' || item.dataset.tags.split(' ').includes(value);
        item.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
    });
  });

  /* Two-way price switch: elements with data-price-a and data-price-b */
  $$('[data-price-switch]').forEach((group) => {
    group.addEventListener('click', (event) => {
      const button = event.target.closest('[data-price]');
      if (!button) return;
      $$('[data-price]', group).forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      $$('[data-price-a]').forEach((el) => {
        el.textContent = button.dataset.price === 'b' ? el.dataset.priceB : el.dataset.priceA;
      });
    });
  });

  /* Opening hours: data-hours='{"1":["06:00","22:00"], ...}' where 0 is Sunday */
  $$('[data-hours]').forEach((el) => {
    const hours = JSON.parse(el.dataset.hours);
    const now = new Date();
    const today = hours[now.getDay()];
    const minutes = now.getHours() * 60 + now.getMinutes();
    const toMinutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
    const isOpen = Boolean(today) && minutes >= toMinutes(today[0]) && minutes < toMinutes(today[1]);
    el.textContent = isOpen ? 'Open now, until ' + today[1] : 'Closed right now';
    el.classList.toggle('is-open', isOpen);
    const row = $('[data-day="' + now.getDay() + '"]');
    if (row) row.classList.add('is-today');
  });

  /* Dates in the past cannot be picked */
  $$('input[type="date"][data-from-today]').forEach((input) => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    input.min = now.toISOString().slice(0, 10);
  });

  /*
   * Forms. Two ways to receive messages:
   *   data-endpoint="https://..."  sends the form to a form service or your own server
   *   data-mailto="you@site.com"   opens the visitor's email app with the message filled in
   */
  $$('form[data-form]').forEach((form) => {
    const status = $('[data-form-status]', form);
    const say = (text, isError) => {
      status.textContent = text;
      status.classList.toggle('is-error', Boolean(isError));
    };

    form.setAttribute('novalidate', '');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      let firstInvalid = null;
      $$('input, select, textarea', form).forEach((field) => {
        const ok = field.checkValidity();
        const message = field.id && $('#' + field.id + '-error', form);
        field.setAttribute('aria-invalid', String(!ok));
        if (message) message.textContent = ok ? '' : field.validationMessage;
        if (!ok && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        say('Please check the highlighted fields.', true);
        return;
      }

      const data = new FormData(form);
      if (form.dataset.endpoint) {
        const button = $('[type="submit"]', form);
        button.disabled = true;
        say('Sending…');
        try {
          const response = await fetch(form.dataset.endpoint, {
            method: 'POST',
            body: data,
            headers: { Accept: 'application/json' },
          });
          if (!response.ok) throw new Error('Request failed');
          form.reset();
          say('Thank you. We will reply soon.');
        } catch (error) {
          say('That did not send. Please call us instead.', true);
        } finally {
          button.disabled = false;
        }
        return;
      }

      const lines = Array.from(data.entries()).map(([key, value]) => key + ': ' + value);
      window.location.href =
        'mailto:' + form.dataset.mailto +
        '?subject=' + encodeURIComponent(form.dataset.subject || 'Website enquiry') +
        '&body=' + encodeURIComponent(lines.join('\n'));
      say('Your email app should open with the message ready to send.');
    });
  });

  /* Current year in the footer */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
