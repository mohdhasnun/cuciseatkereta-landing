(function () {
  'use strict';
  var PHONE = '60176993876';
  var CONVERSION_DESTINATION = 'AW-723532476/Mm2cCPKwpIkdELz1gNkC';
  var DEFAULT_MESSAGE = "Hi, saya nak semak harga cucian kereta.\n\nKereta:\nSeat: Fabric / Leather\nMasalah:\n\nSaya akan hantar gambar keadaan seat/interior.";
  var actionInProgress = false;

  function whatsappUrl(message) {
    return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message || DEFAULT_MESSAGE);
  }

  function openWhatsAppWithConversion(message) {
    return gtag_report_conversion(whatsappUrl(message));
  }

  function gtag_report_conversion(destination) {
    // Links keep native target/modifier behavior; forms use callback/timeout navigation.
    if (!destination) {
      try {
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'conversion', { send_to: CONVERSION_DESTINATION });
        }
      } catch (error) { /* Native WhatsApp navigation remains available. */ }
      return true;
    }
    if (actionInProgress) return;
    actionInProgress = true;

    var navigated = false;
    var fallbackTimer;

    function navigateOnce() {
      if (navigated) return;
      navigated = true;
      clearTimeout(fallbackTimer);
      window.location.href = destination;
    }

    fallbackTimer = setTimeout(navigateOnce, 900);

    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', {
          'send_to': CONVERSION_DESTINATION,
          'event_callback': navigateOnce,
          'event_timeout': 800
        });
      } else {
        navigateOnce();
      }
    } catch (error) {
      navigateOnce();
    }

    setTimeout(function () { actionInProgress = false; }, 1500);
  }

  function isWhatsAppLink(anchor) {
    try {
      var host = new URL(anchor.href, window.location.href).hostname.toLowerCase();
      return host === 'wa.me' || host === 'api.whatsapp.com' || host === 'whatsapp.com' || host === 'www.whatsapp.com';
    } catch (error) {
      return false;
    }
  }

  document.addEventListener('click', function (event) {
    var anchor = event.target.closest('a[href]');
    if (!anchor || !isWhatsAppLink(anchor)) return;
    gtag_report_conversion();
  });

  var enquiryForm = document.getElementById('semak-harga');
  if (enquiryForm) {
    var modelField = document.getElementById('quick-model');
    if (modelField) modelField.addEventListener('input', function () { modelField.setCustomValidity(''); });
    enquiryForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var model = document.getElementById('quick-model');
      if (model && !model.value.trim()) {
        model.setCustomValidity('Sila masukkan model kereta.');
        model.reportValidity();
        return;
      }
      if (model) model.setCustomValidity('');
      var plate = document.getElementById('quick-plate');
      var service = document.getElementById('quick-service');
      var issue = document.getElementById('quick-issue');
      var message = 'Hi, saya nak semak harga cucian kereta.\n\n'
        + 'Kereta: ' + (model ? model.value.trim() : '') + '\n'
        + (plate && plate.value.trim() ? 'Nombor plat: ' + plate.value.trim() + '\n' : '')
        + 'Seat: ' + document.getElementById('quick-seat').value + '\n'
        + 'Servis: ' + (service ? service.value : '') + '\n'
        + 'Masalah/keadaan: ' + (issue ? issue.value.trim() : '') + '\n\nSaya akan hantar gambar keadaan seat/interior.';
      openWhatsAppWithConversion(message);
    });
  }

  window.openWhatsAppWithConversion = openWhatsAppWithConversion;
  window.gtag_report_conversion = gtag_report_conversion;
})();
