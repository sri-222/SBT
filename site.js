// Count WhatsApp, call and email clicks in Google Analytics.
document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link || typeof gtag !== 'function') return;
    var href = link.getAttribute('href');
    var name = href.indexOf('https://wa.me/') === 0 ? 'whatsapp_click'
        : href.indexOf('tel:') === 0 ? 'call_click'
        : href.indexOf('mailto:') === 0 ? 'email_click' : '';
    if (name) gtag('event', name, { page_path: location.pathname });
});

// Back button: return to where the visitor was on this site; otherwise its link opens the home page.
document.addEventListener('click', function (event) {
    var back = event.target.closest && event.target.closest('a.back');
    if (!back || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (history.length > 1 && document.referrer.indexOf(location.origin + '/') === 0) {
        event.preventDefault();
        history.back();
    }
});
