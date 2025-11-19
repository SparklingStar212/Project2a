// function triggerGoogleTranslate(lang) {
//   const frame = document.querySelector('iframe.goog-te-menu-frame');
//   if (!frame) return; // not loaded yet

//   // Find the hidden Google Translate dropdown
//   const gtSelect = document.querySelector('.goog-te-combo');
//   if (!gtSelect) return;

//   gtSelect.value = lang;  // set the language code
//   gtSelect.dispatchEvent(new Event('change')); // trigger translation
// }

// // Handle your custom dropdown
// document.getElementById('customLangSelect').addEventListener('change', (e) => {
//   triggerGoogleTranslate(e.target.value);
// });

function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    { pageLanguage: 'en', layout: google.translate.TranslateElement.InlineLayout.SIMPLE },
    'google_translate_element'
  );
}

// Wait until Google Translate dropdown is ready
function waitForTranslate() {
  const gtSelect = document.querySelector('.goog-te-combo');
  if (!gtSelect) {
    setTimeout(waitForTranslate, 500); // check every 0.5s
  } else {
    setupCustomDropdown(gtSelect);
  }
}

// Link your custom dropdown to the hidden Google Translate select
function setupCustomDropdown(gtSelect) {
  const customSelect = document.getElementById('customLangSelect');

  customSelect.addEventListener('change', (e) => {
    const lang = e.target.value;
    gtSelect.value = lang;            // set Google Translate to chosen language
    gtSelect.dispatchEvent(new Event('change')); // trigger translation
  });
}

// Load Google Translate script
var script = document.createElement('script');
script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
document.body.appendChild(script);

// Start waiting for the widget to be ready
waitForTranslate();