/* =====================================================
   CalcHub — main.js
   Shared components: header, footer, utilities, FAQ
===================================================== */
(function () {
  'use strict';

  /* ---------- Depth detection ---------- */
  const depth = parseInt(document.documentElement.dataset.depth || '0', 10);
  const R = '../'.repeat(depth);   // root-relative prefix

  /* ---------- Active nav ---------- */
  const p = window.location.pathname.replace(/\\/g, '/');
  function act(seg) { return p.includes('/' + seg + '/') ? ' class="active"' : ''; }

  /* =====================================================
     HEADER
  ===================================================== */
  const headerHTML = `
<header class="site-header" role="banner">
  <div class="container">
    <div class="header-inner">
      <a href="${R}index.html" class="logo">Calc<span>Hub</span></a>
      <nav class="main-nav" role="navigation" aria-label="Main navigation">
        <ul>
          <li><a href="${R}finance/index.html"${act('finance')}>Finance</a></li>
          <li><a href="${R}math/index.html"${act('math')}>Math</a></li>
          <li><a href="${R}health/index.html"${act('health')}>Health</a></li>
          <li><a href="${R}tools/index.html"${act('tools')}>Tools</a></li>
          <li><a href="${R}blog/index.html"${act('blog')}>Blog</a></li>
        </ul>
      </nav>
      <button class="hamburger" id="ch-hamburger" aria-label="Toggle menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="ch-mobile-menu" role="navigation" aria-label="Mobile navigation">
  <ul>
    <li><a href="${R}finance/index.html">💰 Finance Calculators</a></li>
    <li><a href="${R}math/index.html">📐 Math Calculators</a></li>
    <li><a href="${R}health/index.html">❤️ Health Calculators</a></li>
    <li><a href="${R}tools/index.html">🔧 Tools</a></li>
    <li><a href="${R}blog/index.html">📝 Blog</a></li>
    <li><a href="${R}about.html">About Us</a></li>
    <li><a href="${R}contact.html">Contact</a></li>
  </ul>
</div>`;

  /* =====================================================
     FOOTER
  ===================================================== */
  const yr = new Date().getFullYear();
  const footerHTML = `
<footer class="site-footer" role="contentinfo">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="${R}index.html" class="logo">Calc<span>Hub</span></a>
        <p>Free online calculators for finance, math, health &amp; more. Fast, accurate, and always free.</p>
      </div>
      <div class="footer-col">
        <h4>Finance</h4>
        <ul>
          <li><a href="${R}finance/emi-calculator.html">EMI Calculator</a></li>
          <li><a href="${R}finance/sip-calculator.html">SIP Calculator</a></li>
          <li><a href="${R}finance/fd-calculator.html">FD Calculator</a></li>
          <li><a href="${R}finance/gst-calculator.html">GST Calculator</a></li>
          <li><a href="${R}finance/compound-interest-calculator.html">Compound Interest</a></li>
          <li><a href="${R}finance/income-tax-calculator.html">Income Tax</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Math &amp; Health</h4>
        <ul>
          <li><a href="${R}math/percentage-calculator.html">Percentage</a></li>
          <li><a href="${R}math/age-calculator.html">Age Calculator</a></li>
          <li><a href="${R}math/profit-loss-calculator.html">Profit &amp; Loss</a></li>
          <li><a href="${R}health/bmi-calculator.html">BMI Calculator</a></li>
          <li><a href="${R}health/bmr-calculator.html">BMR Calculator</a></li>
          <li><a href="${R}tools/scientific-calculator.html">Scientific Calc</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="${R}about.html">About Us</a></li>
          <li><a href="${R}contact.html">Contact</a></li>
          <li><a href="${R}blog/index.html">Blog</a></li>
          <li><a href="${R}privacy-policy.html">Privacy Policy</a></li>
          <li><a href="${R}disclaimer.html">Disclaimer</a></li>
          <li><a href="${R}terms-and-conditions.html">Terms &amp; Conditions</a></li>
          <li><a href="${R}sitemap.html">Sitemap</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${yr} CalcHub &mdash; All rights reserved &bull; Results are for informational purposes only.</p>
    </div>
  </div>
</footer>`;

  /* ---------- Inject ---------- */
  const hEl = document.getElementById('site-header');
  const fEl = document.getElementById('site-footer');
  if (hEl) hEl.outerHTML = headerHTML;
  if (fEl) fEl.outerHTML = footerHTML;

  /* ---------- Mobile menu toggle ---------- */
  document.addEventListener('click', function (e) {
    const btn  = document.getElementById('ch-hamburger');
    const menu = document.getElementById('ch-mobile-menu');
    if (!btn || !menu) return;
    if (e.target.closest('#ch-hamburger')) {
      const open = menu.classList.toggle('open');
      btn.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    } else if (!e.target.closest('#ch-mobile-menu')) {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- FAQ accordion ---------- */
  document.addEventListener('click', function (e) {
    const q = e.target.closest('.faq-question');
    if (!q) return;
    q.classList.toggle('open');
    const ans = q.nextElementSibling;
    if (ans && ans.classList.contains('faq-answer')) ans.classList.toggle('show');
  });

  /* =====================================================
     GLOBAL UTILITIES (attached to window for inline scripts)
  ===================================================== */

  /** Format number with Indian-style commas */
  window.fmtNum = function (n) {
    n = Math.round(n * 100) / 100;
    return new Intl.NumberFormat('en-IN').format(n);
  };

  /** Format as Indian Rupees */
  window.fmtINR = function (n) {
    return '₹ ' + new Intl.NumberFormat('en-IN').format(Math.round(n));
  };

  /** Convert large numbers to readable form */
  window.fmtReadable = function (n) {
    if (n >= 1e7) return (n / 1e7).toFixed(2) + ' Cr';
    if (n >= 1e5) return (n / 1e5).toFixed(2) + ' L';
    return fmtNum(n);
  };

  /** Safe parseFloat – 0 if NaN */
  window.sf = function (v) { const n = parseFloat(v); return isNaN(n) ? 0 : n; };

  /** Validate form inputs. inputs = [{id, min?, max?, label?}] */
  window.validateForm = function (inputs) {
    let ok = true;
    inputs.forEach(function (cfg) {
      const el  = document.getElementById(cfg.id);
      const err = document.getElementById(cfg.id + '-err');
      if (!el) return;
      el.classList.remove('is-error');
      if (err) { err.textContent = ''; err.classList.remove('show'); }

      const raw = el.value.trim();
      const val = parseFloat(raw);
      let msg = '';

      if (raw === '' || isNaN(val))         msg = (cfg.label || 'This field') + ' is required.';
      else if (cfg.min !== undefined && val < cfg.min) msg = 'Minimum value: ' + cfg.min;
      else if (cfg.max !== undefined && val > cfg.max) msg = 'Maximum value: ' + cfg.max;

      if (msg) {
        el.classList.add('is-error');
        if (err) { err.textContent = msg; err.classList.add('show'); }
        ok = false;
      }
    });
    return ok;
  };

  /** Show / hide the result section */
  window.showResult = function (id) {
    const el = document.getElementById(id || 'result-section');
    if (el) el.classList.add('show');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  window.hideResult = function (id) {
    const el = document.getElementById(id || 'result-section');
    if (el) el.classList.remove('show');
  };

  /** Set inner text of an element safely */
  window.setText = function (id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  /** Set HTML of an element safely */
  window.setHTML = function (id, val) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = val;
  };

  /** Reset a form by id */
  window.resetCalcForm = function (formId, resultId) {
    const form = document.getElementById(formId);
    if (form) {
      form.querySelectorAll('input, select').forEach(function (el) { el.value = el.defaultValue || ''; el.classList.remove('is-error'); });
      form.querySelectorAll('.error-msg').forEach(function (el) { el.classList.remove('show'); });
    }
    hideResult(resultId);
  };

})();
