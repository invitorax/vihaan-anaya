'use strict';

const settings = invitationConfig;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const motionIsOff = () => document.documentElement.classList.contains('motion-paused');
const find = selector => document.querySelector(selector);
const zone = settings.timeZone;

const urlLang = new URLSearchParams(location.search).get('lang');
let currentLang = (urlLang === 'en' || urlLang === 'kn') ? urlLang : (settings.defaultLang || 'kn');

const knWeekdays = ['ಭಾನುವಾರ', 'ಸೋಮವಾರ', 'ಮಂಗಳವಾರ', 'ಬುಧವಾರ', 'ಗುರುವಾರ', 'ಶುಕ್ರವಾರ', 'ಶನಿವಾರ'];
const knMonths = ['ಜನವರಿ', 'ಫೆಬ್ರವರಿ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿಲ್', 'ಮೇ', 'ಜೂನ್', 'ಜುಲೈ', 'ಆಗಸ್ಟ್', 'ಸೆಪ್ಟೆಂಬರ್', 'ಅಕ್ಟೋಬರ್', 'ನವೆಂಬರ್', 'ಡಿಸೆಂಬರ್'];

const enFullDate = new Intl.DateTimeFormat('en-IN', {timeZone: zone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'});
const enWeekday = new Intl.DateTimeFormat('en-IN', {timeZone: zone, weekday: 'long'});
const enEventDate = new Intl.DateTimeFormat('en-IN', {timeZone: zone, day: 'numeric', month: 'long', year: 'numeric'});
const enYear = new Intl.DateTimeFormat('en-IN', {timeZone: zone, year: 'numeric'});
const calendarDay = new Intl.DateTimeFormat('en-CA', {timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit'});
const enMonthOnly = new Intl.DateTimeFormat('en-IN', {timeZone: zone, month: 'long'});
const enTime = new Intl.DateTimeFormat('en-IN', {timeZone: zone, hour: 'numeric', minute: '2-digit'});
const enDay = new Intl.DateTimeFormat('en-IN', {timeZone: zone, day: 'numeric'});
const zPartsFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: zone, year: 'numeric', month: 'numeric', day: 'numeric',
  weekday: 'short', hour: 'numeric', minute: '2-digit', hour12: false
});

function getZonedParts(timestamp) {
  const parts = Object.fromEntries(
    zPartsFormatter.formatToParts(timestamp).filter(p => p.type !== 'literal').map(p => [p.type, p.value])
  );
  const weekdayMap = {Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6};
  const hour24 = Number(parts.hour) % 24;
  return {
    year: parts.year,
    monthIndex: Number(parts.month) - 1,
    day: parts.day,
    weekdayIndex: weekdayMap[parts.weekday] ?? 0,
    hour24,
    minute: parts.minute
  };
}

function formatFullDate(timestamp, lang) {
  if (lang === 'en') return enFullDate.format(timestamp);
  const p = getZonedParts(timestamp);
  return `${knWeekdays[p.weekdayIndex]}, ${p.day} ${knMonths[p.monthIndex]} ${p.year}`;
}

function formatWeekday(timestamp, lang) {
  if (lang === 'en') return enWeekday.format(timestamp);
  return knWeekdays[getZonedParts(timestamp).weekdayIndex];
}

function formatMonth(timestamp, lang) {
  if (lang === 'en') return enMonthOnly.format(timestamp);
  return knMonths[getZonedParts(timestamp).monthIndex];
}

function formatEventDate(timestamp, lang) {
  if (lang === 'en') return enEventDate.format(timestamp);
  const p = getZonedParts(timestamp);
  return `${p.day} ${knMonths[p.monthIndex]} ${p.year}`;
}

function formatEventTime(timestamp, lang) {
  if (lang === 'en') return enTime.format(timestamp) + ' onwards';
  const {hour24, minute} = getZonedParts(timestamp);
  let period = 'ಬೆಳಿಗ್ಗೆ';
  if (hour24 >= 12 && hour24 < 16) period = 'ಮಧ್ಯಾಹ್ನ';
  else if (hour24 >= 16 && hour24 < 19) period = 'ಸಂಜೆ';
  else if (hour24 >= 19 || hour24 < 4) period = 'ರಾತ್ರಿ';
  const hour12 = hour24 % 12 || 12;
  return `${period} ${hour12}:${minute} ರಿಂದ`;
}

const i18n = {
  kn: {
    pageTitleSuffix: 'ವಿವಾಹ ಆಮಂತ್ರಣ',
    ampWord: 'ಮತ್ತು',
    toggleText: 'English',
    toggleAria: 'Switch language to English',
    openBtn: 'ತೆರೆಯಲು ಸ್ಪರ್ಶಿಸಿ',
    skipBtn: 'ಪರಿಚಯ ಬಿಟ್ಟುಬಿಡಿ',
    familyIntro: 'ಕುಟುಂಬದವರ ಆಶೀರ್ವಾದದೊಂದಿಗೆ',
    gettingMarried: 'ದಾಂಪತ್ಯ ಜೀವನಕ್ಕೆ ಕಾಲಿಡುತ್ತಿದ್ದಾರೆ',
    scrollLabel: 'ಕೆಳಗೆ ನೋಡಿ',
    detailsAria: 'ವಿವಾಹ ಆಮಂತ್ರಣ',
    invocation: '॥ ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ ॥',
    invocationLang: 'kn',
    verse: ['ವಕ್ರತುಂಡ ಮಹಾಕಾಯ ಸೂರ್ಯಕೋಟಿ ಸಮಪ್ರಭ ।', 'ನಿರ್ವಿಘ್ನಂ ಕುರು ಮೇ ದೇವ ಸರ್ವಕಾರ್ಯೇಷು ಸರ್ವದಾ ॥'],
    invitationLines: ['ಶ್ರೀ ಗಣೇಶನ ಅನುಗ್ರಹದೊಂದಿಗೆ', 'ತಮ್ಮೆಲ್ಲರ ಸಮ್ಮುಖದಲ್ಲಿ ನಡೆಯಲಿರುವ', 'ಶುಭ ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ಆದರದ ಆಮಂತ್ರಣ'],
    weddingLabel: 'ಶುಭ ವಿವಾಹ',
    dateTba: 'ದಿನಾಂಕವನ್ನು ಶೀಘ್ರದಲ್ಲೇ ತಿಳಿಸಲಾಗುವುದು',
    saveEyebrow: 'ದಿನಾಂಕವನ್ನು ಕಾಯ್ದಿರಿಸಿ',
    saveTitle: 'ದಿನಾಂಕ ನೋಡಲು ಉಜ್ಜಿ',
    scratchHelp: 'ನಿಮ್ಮ ಬೆರಳಿನಿಂದ ಕಾರ್ಡ್ ಅನ್ನು ಉಜ್ಜಿ',
    showDate: 'ದಿನಾಂಕ ತೋರಿಸಿ',
    dateAfter: 'ನಿಮ್ಮೊಂದಿಗೆ ಸಂಭ್ರಮಿಸಲು ನಾವು ಕಾತುರದಿಂದ ಕಾಯುತ್ತಿದ್ದೇವೆ.',
    saveCalendar: 'ದಿನಾಂಕವನ್ನು ಉಳಿಸಿ',
    calendarSummarySuffix: 'ವಿವಾಹ',
    eventsEyebrow: 'ನಮ್ಮೊಂದಿಗೆ ಪಾಲ್ಗೊಳ್ಳಿ',
    eventsTitle: 'ಸಂಭ್ರಮದ ಕಾರ್ಯಕ್ರಮಗಳು',
    dressLabel: 'ಉಡುಪಿನ ಶೈಲಿ',
    viewMap: 'ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ',
    viewMapAria: (name) => `${name} ಸ್ಥಳವನ್ನು ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ`,
    countEyebrow: 'ಕ್ಷಣಗಣನೆ',
    countTitle: 'ನಮ್ಮ ಶಾಶ್ವತ ಬಂಧ',
    countAria: 'ವಿವಾಹದ ಕ್ಷಣಗಣನೆ',
    countUnits: {days: 'ದಿನಗಳು', hours: 'ಗಂಟೆಗಳು', minutes: 'ನಿಮಿಷಗಳು', seconds: 'ಸೆಕೆಂಡುಗಳು'},
    countNote: 'ನಾವು ಒಂದಾಗುವ ಶುಭ ಘಳಿಗೆಯವರೆಗೆ',
    countTba: 'ವಿವಾಹದ ಸಮಯವನ್ನು ಶೀಘ್ರದಲ್ಲೇ ತಿಳಿಸಲಾಗುವುದು',
    countHere: 'ಶುಭ ವಿವಾಹದ ದಿನ ಬಂದಿದೆ',
    galleryEyebrow: 'ಪ್ರೀತಿಯಿಂದ ಸೆರೆಹಿಡಿದ ಕ್ಷಣಗಳು',
    galleryTitle: 'ನಮ್ಮ ಸುಂದರ ಕ್ಷಣಗಳು',
    zoomPhotoAria: 'ಪ್ರಸ್ತುತ ಫೋಟೋವನ್ನು ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ತೆರೆಯಿರಿ',
    prevPhotoAria: 'ಹಿಂದಿನ ಫೋಟೋ',
    nextPhotoAria: 'ಮುಂದಿನ ಫೋಟೋ',
    thumbsAria: 'ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ',
    thumbAria: (n, caption) => `ಫೋಟೋ ${n} ತೋರಿಸಿ: ${caption}`,
    photoDialogAria: 'ಗ್ಯಾಲರಿ ಫೋಟೋ',
    closePhotoAria: 'ಫೋಟೋ ಮುಚ್ಚಿ',
    replyByPrefix: 'ದಯವಿಟ್ಟು ',
    replyBySuffix: ' ರೊಳಗೆ ತಿಳಿಸಿ',
    rsvpTitle: 'ನೀವು ನಮ್ಮೊಂದಿಗೆ ಬರುತ್ತೀರಾ?',
    rsvpIntro: 'ನಿಮ್ಮ ಉಪಸ್ಥಿತಿ ನಮ್ಮ ಸಂಭ್ರಮವನ್ನು ಪೂರ್ಣಗೊಳಿಸುತ್ತದೆ.',
    guestLabel: 'ನಿಮ್ಮ ಹೆಸರು',
    guestPlaceholder: 'ಪೂರ್ಣ ಹೆಸರು',
    phoneLabel: 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ',
    optionalLabel: '(ಐಚ್ಛಿಕ)',
    presenceLegend: 'ನೀವು ಹಾಜರಾಗುತ್ತೀರಾ?',
    acceptLabel: 'ಖುಷಿಯಿಂದ ಬರುತ್ತೇವೆ',
    declineLabel: 'ಕ್ಷಮಿಸಿ, ಬರಲಾಗುತ್ತಿಲ್ಲ',
    partyLabel: 'ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ',
    fewerAria: 'ಒಬ್ಬ ಅತಿಥಿಯನ್ನು ಕಡಿಮೆ ಮಾಡಿ',
    moreAria: 'ಒಬ್ಬ ಅತಿಥಿಯನ್ನು ಸೇರಿಸಿ',
    messageLabel: 'ನಮಗಾಗಿ ಒಂದು ಸಂದೇಶ',
    messagePlaceholder: 'ನಿಮ್ಮ ಆಶೀರ್ವಾದ ಮತ್ತು ಶುಭಾಶಯಗಳು…',
    rsvpSubmit: 'ಹಾಜರಾತಿ ಕಳುಹಿಸಿ',
    copyBoxAria: 'ನಕಲಿಸಲು ಹಾಜರಾತಿ ಸಂದೇಶ',
    rsvpNameError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
    rsvpAcceptText: 'ಖುಷಿಯಿಂದ ಹಾಜರಾಗುತ್ತಾರೆ.',
    rsvpDeclineText: 'ಕ್ಷಮಿಸಿ, ಹಾಜರಾಗಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.',
    rsvpGuestsPrefix: 'ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ: ',
    rsvpPhonePrefix: 'ದೂರವಾಣಿ: ',
    rsvpShared: 'ನಿಮ್ಮ ಆಯ್ಕೆಯ ಆ್ಯಪ್ ಮೂಲಕ ಹಾಜರಾತಿ ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ.',
    rsvpCopied: 'ಹಾಜರಾತಿ ಸಂದೇಶವನ್ನು ನಕಲಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ವಧು-ವರರಿಗೆ ಕಳುಹಿಸಿ.',
    rsvpCopyFallback: 'ಕೆಳಗಿನ ಸಂದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ ನಕಲಿಸಿ ಮತ್ತು ವಧು-ವರರಿಗೆ ಕಳುಹಿಸಿ.',
    thanksEyebrow: 'ಪ್ರೀತಿ ಮತ್ತು ಕೃತಜ್ಞತೆಯೊಂದಿಗೆ',
    thanksTitle: 'ಧನ್ಯವಾದಗಳು',
    thanksLines: ['ನಿಮ್ಮ ಪ್ರೀತಿ ಮತ್ತು ಆಶೀರ್ವಾದಗಳಿಗೆ.', 'ನೀವು ಇಲ್ಲದೆ ನಮ್ಮ', 'ಸಂಭ್ರಮ ಪೂರ್ಣವಾಗುವುದಿಲ್ಲ.'],
    thanksSignoff: 'ಪ್ರೀತಿಯಿಂದ,',
    wishEyebrow: 'ನಿಮ್ಮ ಆಶೀರ್ವಾದ ತಿಳಿಸಿ',
    wishBtn: 'ಆಶೀರ್ವಾದ ಕಳುಹಿಸಿ',
    wishSentBtn: 'ಆಶೀರ್ವಾದ ಕಳುಹಿಸಲಾಗಿದೆ',
    wishNote: 'ಒಂದು ಚಿಟ್ಟೆ ಅದನ್ನು ನಮ್ಮ ಬಳಿಗೆ ತಲುಪಿಸುತ್ತದೆ.',
    blessingQuotes: [
      '“ಪ್ರತಿ ದಿನವೂ ನೀವು ಹೀಗೆಯೇ ಒಬ್ಬರನ್ನೊಬ್ಬರು ಪ್ರೀತಿಸುತ್ತಾ ಬಾಳಿ.”',
      '“ಎರಡು ಮನಸ್ಸುಗಳು, ಒಂದೇ ತೋಟ, ಅನಂತ ಸಂತೋಷದ ಋತುಗಳು.”',
      '“ನಿಮ್ಮ ಪ್ರೀತಿ ಮತ್ತು ಆಶೀರ್ವಾದಗಳು ನಮಗೆ ಅತ್ಯಮೂಲ್ಯ.”'
    ],
    footerCreditBefore: 'ನಮ್ಮ ಆಪ್ತರಿಗಾಗಿ ',
    footerCreditAfter: ' ಪ್ರೀತಿಯಿಂದ ತಯಾರಿಸಲಾಗಿದೆ',
    footerByline: 'ಮೂಲ ಆಮಂತ್ರಣ ವಿನ್ಯಾಸ: ಶುಭ್‌ವೆಡ್ಸ್ (ShubhWeds).',
    replayBtn: 'ಪ್ರವೇಶವನ್ನು ಮತ್ತೆ ನೋಡಿ',
    playMusic: 'ಸಂಗೀತ ಪ್ಲೇ ಮಾಡಿ',
    pauseMusic: 'ಸಂಗೀತ ನಿಲ್ಲಿಸಿ',
    wishDialogTitle: 'ಆಶೀರ್ವಾದ ಬರೆಯಿರಿ',
    wishTextLabel: 'ನಿಮ್ಮ ಸಂದೇಶ',
    closeWishBtn: 'ಮುಚ್ಚಿ',
    wishSubmit: 'ಆಶೀರ್ವಾದ ಹಂಚಿಕೊಳ್ಳಿ',
    wishWhatsappSubmit: 'ವಾಟ್ಸಾಪ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ',
    wishEmptyError: 'ದಯವಿಟ್ಟು ಆಶೀರ್ವಾದದ ಸಂದೇಶ ಬರೆಯಿರಿ.',
    wishCopyFallback: 'ನಿಮ್ಮ ಆಶೀರ್ವಾದವನ್ನು ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ. ದಂಪತಿಗಳೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲು ಅದನ್ನು ನಕಲಿಸಿ.'
  },
  en: {
    pageTitleSuffix: 'Wedding Invitation',
    ampWord: '&',
    toggleText: 'ಕನ್ನಡ',
    toggleAria: 'ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಿ',
    openBtn: 'Tap to open',
    skipBtn: 'Skip intro',
    familyIntro: 'Together with their families',
    gettingMarried: 'Are getting married',
    scrollLabel: 'Scroll',
    detailsAria: 'Wedding invitation',
    invocation: '॥ श्री गणेशाय नमः ॥',
    invocationLang: 'sa',
    verse: ['वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।', 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥'],
    invitationLines: ['With the blessings of Lord Ganesha', 'we request the honour of your presence', 'at the wedding celebration of'],
    weddingLabel: 'Shubh Vivah',
    dateTba: 'Date to be announced',
    saveEyebrow: 'Save the date',
    saveTitle: 'Scratch to Reveal',
    scratchHelp: 'Scratch the card with your finger',
    showDate: 'Reveal date',
    dateAfter: 'We can’t wait to celebrate with you.',
    saveCalendar: 'Save the date',
    calendarSummarySuffix: 'Wedding',
    eventsEyebrow: 'Join us for',
    eventsTitle: 'The Celebrations',
    dressLabel: 'Dress code',
    viewMap: 'View on map',
    viewMapAria: (name) => `View ${name} venue on Maps`,
    countEyebrow: 'Counting down to',
    countTitle: 'Our Forever',
    countAria: 'Wedding countdown',
    countUnits: {days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds'},
    countNote: 'Until we say “I do”',
    countTba: 'Wedding time to be announced',
    countHere: 'The wedding day is here',
    galleryEyebrow: 'Captured with love',
    galleryTitle: 'Our Moments',
    zoomPhotoAria: 'Open current photo full screen',
    prevPhotoAria: 'Previous photo',
    nextPhotoAria: 'Next photo',
    thumbsAria: 'Choose a photo',
    thumbAria: (n, caption) => `Show photo ${n}: ${caption}`,
    photoDialogAria: 'Gallery photo',
    closePhotoAria: 'Close photo',
    replyByPrefix: 'Kindly reply by ',
    replyBySuffix: '',
    rsvpTitle: 'Will You Join Us?',
    rsvpIntro: 'Your presence would make our day complete.',
    guestLabel: 'Your name',
    guestPlaceholder: 'Full name',
    phoneLabel: 'Phone number',
    optionalLabel: '(optional)',
    presenceLegend: 'Will you be there?',
    acceptLabel: 'Joyfully accept',
    declineLabel: 'Regretfully decline',
    partyLabel: 'Number of guests',
    fewerAria: 'One fewer guest',
    moreAria: 'One more guest',
    messageLabel: 'A message for us',
    messagePlaceholder: 'Your blessings & wishes…',
    rsvpSubmit: 'Send RSVP',
    copyBoxAria: 'RSVP message to copy',
    rsvpNameError: 'Please enter your name.',
    rsvpAcceptText: 'joyfully accepts.',
    rsvpDeclineText: 'regrets they cannot attend.',
    rsvpGuestsPrefix: 'Guests: ',
    rsvpPhonePrefix: 'Phone: ',
    rsvpShared: 'RSVP shared using your chosen app.',
    rsvpCopied: 'RSVP copied. Paste it into a message to the couple.',
    rsvpCopyFallback: 'Select and copy your RSVP below, then send it to the couple.',
    thanksEyebrow: 'With love & gratitude',
    thanksTitle: 'Thank You',
    thanksLines: ['for your love and blessings.', 'Our celebration will not', 'be complete without you.'],
    thanksSignoff: 'With love,',
    wishEyebrow: 'Leave us a blessing',
    wishBtn: 'Send a blessing',
    wishSentBtn: 'Blessing sent',
    wishNote: 'A butterfly will carry it up to us.',
    blessingQuotes: [
      '“May you keep choosing each other, every single day.”',
      '“Two souls, one garden, endless seasons of joy.”',
      '“Your love and blessings mean the world to us.”'
    ],
    footerCreditBefore: 'Made with ',
    footerCreditAfter: ' for our people',
    footerByline: 'Original invitation design by ShubhWeds.',
    replayBtn: 'Replay entrance',
    playMusic: 'Play music',
    pauseMusic: 'Pause music',
    wishDialogTitle: 'Leave a blessing',
    wishTextLabel: 'Your message',
    closeWishBtn: 'Close',
    wishSubmit: 'Share blessing',
    wishWhatsappSubmit: 'Continue to WhatsApp',
    wishEmptyError: 'Please write a blessing.',
    wishCopyFallback: 'Your blessing is selected. Copy it to share with the couple.'
  }
};

function t() { return i18n[currentLang]; }
function pick(obj, key) {
  return currentLang === 'kn' && obj[key + 'Kn'] ? obj[key + 'Kn'] : obj[key];
}

const wedding = settings.events.find(event => event.id === settings.weddingEvent);
const weddingTime = Date.parse(wedding?.start);
const invitationDate = Date.parse(settings.invitationDate || wedding?.start);

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const host = /^\d{8,15}$/.test(settings.whatsapp) ? settings.whatsapp : '';
let blessingSent = false;
let quoteIndex = 0;
let current = 0;
let calendarUrl = '';

const film = find('.film');
const open = find('#open');
const skip = find('#skip');
const sound = find('#sound');
const coverTitle = find('#cover-title');
const inviteBody = find('#invitation-body');
const music = find('#score');
const entrance = createEntrance(film);
let entranceRun = 0;

function finishIntro() {
  if (film.dataset.state !== 'playing') return;
  entranceRun++;
  entrance.stop();
  film.dataset.state = 'open';
  open.hidden = skip.hidden = true;
  sound.hidden = inviteBody.hidden = coverTitle.inert = false;
  find('h1').focus({preventScroll: true});
  film.dispatchEvent(new Event('invitation:opened'));
}
function closeIntro() {
  entranceRun++;
  entrance.stop();
  film.dataset.state = 'closed';
  coverTitle.inert = inviteBody.hidden = true;
  open.hidden = open.disabled = false;
  skip.hidden = sound.hidden = true;
  film.dispatchEvent(new Event('invitation:closed'));
}
async function playIntro() {
  if (film.dataset.state !== 'closed' || open.disabled) return;
  const run = ++entranceRun;
  open.disabled = true;
  try {
    if (!motionIsOff()) await entrance.ready;
    if (run !== entranceRun) return;
    film.dataset.state = 'playing';
    skip.hidden = false;
    if (motionIsOff()) { finishIntro(); return; }
    setTimeout(() => { if (run === entranceRun) open.hidden = true; }, 460);
    skip.focus({preventScroll: true});
    entrance.start(finishIntro);
  } catch {
    open.disabled = false;
  }
}
closeIntro();
open.addEventListener('click', playIntro);
skip.addEventListener('click', finishIntro);
music.volume = .48;
sound.addEventListener('click', async () => {
  if (music.paused) {
    try { await music.play(); } catch { return; }
  } else music.pause();
});
function syncMusicLabel() {
  const dict = t();
  sound.setAttribute('aria-pressed', String(!music.paused));
  sound.title = music.paused ? dict.playMusic : dict.pauseMusic;
  sound.setAttribute('aria-label', sound.title);
}
for (const eventName of ['play', 'pause']) music.addEventListener(eventName, syncMusicLabel);

find('#replay').addEventListener('click', () => {
  music.pause();
  closeIntro();
  scrollTo({top: 0, behavior: 'instant'});
  open.focus({preventScroll: true});
});

// Build initial ceremony cards once (details.js enhances with icons, petals, and butterflies)
const illustrations = new Set(['haldi', 'mehendi', 'sangeet', 'wedding']);
for (const event of settings.events) {
  const card = element('article', undefined, 'event');
  card.dataset.eventId = event.id;
  if (illustrations.has(event.id)) {
    const art = element('img');
    art.src = 'assets/ceremonies/function-' + event.id + '.webp';
    art.alt = '';
    art.width = art.height = 640;
    card.append(art);
  } else {
    card.style.gridTemplateColumns = '1fr';
  }
  const details = element('div');
  const dateNode = element('time');
  const start = Date.parse(event.start);
  if (Number.isFinite(start)) {
    dateNode.dateTime = event.start;
    dateNode.append(
      element('span', '', 'event-weekday'),
      Object.assign(element('span', undefined, 'event-date'), {innerHTML: '<span class="line-text"></span>'}),
      Object.assign(element('span', undefined, 'event-time'), {innerHTML: '<span class="line-text"></span>'})
    );
  } else {
    dateNode.textContent = t().dateTba;
  }
  details.append(element('h3', pick(event, 'name')));
  if (event.subtitle) details.append(element('p', pick(event, 'subtitle'), 'event-subtitle'));
  details.append(dateNode);
  if (event.venue) {
    const venueP = element('p', undefined, 'event-venue');
    venueP.append(element('span', '', 'line-text'));
    details.append(venueP);
  }
  if (event.address) details.append(element('p', '', 'event-address'));
  if (event.dress) {
    const dressLabelP = element('p', undefined, 'dress-label');
    dressLabelP.append(element('span', '', 'line-text'));
    details.append(dressLabelP, element('p', '', 'dress'));
  }
  const address = [event.venue, event.address].filter(Boolean).join(', ');
  if (address) {
    const map = element('a', undefined, 'map');
    map.append(element('span', '', 'line-text'));
    map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
    map.target = '_blank';
    map.rel = 'noopener noreferrer';
    details.append(map);
  }
  card.append(details);
  find('#event-list').append(card);
}

// Scratch card
const canvas = find('#scratch');
const ctx = canvas.getContext('2d', {willReadFrequently: true});
const showDate = find('#show-date');
const scratchHelp = find('#scratch-help');
const heartBurst = find('#heart-burst');
if (ctx && Number.isFinite(invitationDate)) {
  canvas.hidden = showDate.hidden = scratchHelp.hidden = false;
  const coat = ctx.createRadialGradient(198, 136, 12, 232, 188, 295);
  coat.addColorStop(0, '#b7c3a1'); coat.addColorStop(.38, '#8d9b76'); coat.addColorStop(.72, '#6a7856'); coat.addColorStop(1, '#4a5938');
  ctx.fillStyle = coat; ctx.fillRect(0, 0, canvas.width, canvas.height);
  let seed = 78132;
  function random() { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296; }
  for (let speck = 0; speck < 6300; speck++) {
    const x = random() * canvas.width, y = random() * canvas.height;
    const size = .5 + random() * 1.65;
    ctx.fillStyle = speck % 5 === 0 ? 'rgba(232,208,148,' + (.2 + random() * .45) + ')' : 'rgba(255,247,205,' + (.17 + random() * .51) + ')';
    ctx.fillRect(x, y, size, size);
  }
  for (let star = 0; star < 26; star++) {
    const x = 35 + random() * (canvas.width - 70), y = 35 + random() * (canvas.height - 70);
    const r = 3.5 + random() * 5.5;
    ctx.fillStyle = 'rgba(255,250,224,' + (.42 + random() * .45) + ')';
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.lineTo(x + r * .22, y - r * .22);
    ctx.lineTo(x + r, y); ctx.lineTo(x + r * .22, y + r * .22);
    ctx.lineTo(x, y + r); ctx.lineTo(x - r * .22, y + r * .22);
    ctx.lineTo(x - r, y); ctx.lineTo(x - r * .22, y - r * .22);
    ctx.closePath(); ctx.fill();
  }
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 73;
  let activePointer;
  let previousPoint;
  let revealed = false;
  let lastProgressCheck = 0;

  function spawnHeartBurst() {
    if (!heartBurst || motionIsOff()) return;
    heartBurst.innerHTML = '';
    const palette = ['#6d7c54', '#c9a667', '#be747f', '#e2a89c'];
    for (let i = 0; i < 16; i++) {
      const node = document.createElement('i');
      const angle = (i / 16) * Math.PI * 2 + (i % 2 ? .15 : -.15);
      const dist = 92 + (i % 4) * 26;
      node.style.setProperty('--tx', (Math.cos(angle) * dist).toFixed(1) + 'px');
      node.style.setProperty('--ty', (Math.sin(angle) * dist).toFixed(1) + 'px');
      node.style.setProperty('--rot', ((i % 2 ? 1 : -1) * (18 + i * 7)) + 'deg');
      node.style.animationDelay = ((i % 4) * 45) + 'ms';
      node.style.color = palette[i % palette.length];
      node.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
      heartBurst.append(node);
    }
  }

  function revealDate() {
    if (revealed) return;
    revealed = true;
    canvas.hidden = scratchHelp.hidden = true;
    showDate.hidden = true;
    find('#date-after').hidden = find('#save-calendar').hidden = false;
    find('#scratch-date').setAttribute('aria-live', 'polite');
    canvas.parentElement.classList.add('date-revealed');
    if (!motionIsOff()) {
      canvas.closest('.scratch-card')?.classList.add('heart-pop');
      spawnHeartBurst();
    }
  }

  function checkCleared() {
    if (revealed) return;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let scratched = 0, total = 0;
    for (let y = 6; y < canvas.height; y += 9) {
      for (let x = 6; x < canvas.width; x += 9) {
        if (pixels[(y * canvas.width + x) * 4 + 3] < 12) scratched++;
        total++;
      }
    }
    if (scratched / total >= .35) revealDate();
  }

  function erase(event) {
    const rect = canvas.getBoundingClientRect();
    const events = event.getCoalescedEvents ? event.getCoalescedEvents() : [event];
    for (const pt of (events.length ? events : [event])) {
      const x = (pt.clientX - rect.left) * canvas.width / rect.width;
      const y = (pt.clientY - rect.top) * canvas.height / rect.height;
      ctx.beginPath();
      ctx.moveTo(previousPoint?.x ?? x + .1, previousPoint?.y ?? y);
      ctx.lineTo(x, y);
      ctx.stroke();
      previousPoint = {x, y};
    }
  }

  canvas.addEventListener('pointerdown', event => {
    if (activePointer !== undefined) return;
    canvas.parentElement.classList.add('scratching');
    activePointer = event.pointerId;
    canvas.setPointerCapture(activePointer);
    erase(event);
  });
  canvas.addEventListener('pointermove', event => {
    if (event.pointerId !== activePointer) return;
    erase(event);
    const now = performance.now();
    if (now - lastProgressCheck > 140) { lastProgressCheck = now; checkCleared(); }
  });
  canvas.addEventListener('lostpointercapture', () => {
    activePointer = previousPoint = undefined;
    checkCleared();
  });
  showDate.addEventListener('click', revealDate);
}

// Countdown
const countdownValues = [...document.querySelectorAll('.clock b')];
let countdownOnscreen = false;
const clockObserver = new IntersectionObserver(([entry]) => { countdownOnscreen = entry.isIntersecting; });
clockObserver.observe(find('.clock'));
let nextTick;
function tick() {
  clearTimeout(nextTick);
  const dict = t();
  if (!Number.isFinite(weddingTime)) {
    find('#count-note').textContent = dict.countTba;
    return;
  }
  const n = Math.max(0, Math.ceil((weddingTime - Date.now()) / 1000));
  const digits = [Math.floor(n / 86400), Math.floor(n / 3600) % 24, Math.floor(n / 60) % 60, n % 60];
  countdownValues.forEach((node, index) => {
    const value = String(digits[index]).padStart(2, '0');
    if (node.textContent === value) return;
    node.textContent = value;
    if (!motionIsOff() && countdownOnscreen && !document.hidden) {
      node.animate([
        {opacity: .2, transform: 'translateY(-.25em)'},
        {opacity: 1, transform: 'translateY(0)'}
      ], {duration: 500, easing: 'cubic-bezier(.2,.7,.2,1)'});
    }
  });
  find('#count-note').textContent = n === 0 ? dict.countHere : dict.countNote;
  if (n > 0 && !document.hidden) nextTick = setTimeout(tick, 1000 - Date.now() % 1000);
}
tick();
document.addEventListener('visibilitychange', tick);
addEventListener('pageshow', tick);

// Gallery
const photo = find('#photo');
const thumbnails = find('#thumbs');
const photoDialog = find('#photo-dialog');
const gallerySection = find('.gallery');
let swipeStart;
let lastSwipe = -Infinity;
let autoTimer = 0;
let pauseUntil = 0;

function updatePhoto(index) {
  const total = settings.photos.length;
  if (!total) return;
  const next = (index + total) % total;
  const item = settings.photos[next];
  const src = item.src;
  const alt = pick(item, 'alt');
  const caption = pick(item, 'caption');
  if (next !== current && !motionIsOff()) {
    const overlay = document.createElement('img');
    overlay.src = src;
    overlay.alt = '';
    overlay.className = 'photo-bleed';
    photo.parentElement.insertBefore(overlay, find('.photo-frame'));
    overlay.addEventListener('animationend', () => {
      photo.src = src;
      photo.alt = alt;
      overlay.remove();
    }, {once: true});
    find('#photo-caption').animate([{opacity: .15}, {opacity: 1}], {duration: 550, easing: 'ease-out'});
  } else {
    photo.src = src;
    photo.alt = alt;
  }
  current = next;
  if (photoDialog.open) {
    const enlarged = find('#enlarged');
    enlarged.src = src;
    enlarged.alt = alt;
    enlarged.classList.remove('is-zoomed');
  }
  find('#photo-caption').textContent = caption;
  find('#photo-number').textContent = (current + 1) + ' / ' + total;
  [...thumbnails.children].forEach((thumb, i) => thumb.setAttribute('aria-current', String(i === current)));
  const dots = [...find('#photo-dots').children];
  dots.forEach((dot, i) => {
    dot.classList.remove('selected');
    if (i === current) { void dot.offsetWidth; dot.classList.add('selected'); }
  });
}

if (settings.photos.length) {
  settings.photos.forEach(({src, caption}, index) => {
    const thumb = element('button');
    thumb.type = 'button';
    thumb.setAttribute('aria-label', t().thumbAria(index + 1, caption));
    const img = element('img');
    img.src = src;
    img.alt = '';
    img.loading = 'lazy';
    thumb.append(img);
    thumb.addEventListener('click', () => { pauseUntil = performance.now() + 8000; updatePhoto(index); });
    thumbnails.append(thumb);
    find('#photo-dots').append(element('i'));
  });
  function scheduleGallery() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      const paused = motionIsOff() || document.hidden || photoDialog.open || !gallerySection.classList.contains('in-view') || performance.now() < pauseUntil;
      gallerySection.classList.toggle('is-paused', paused);
      if (!paused) updatePhoto(current + 1);
    }, 5000);
  }
  find('#previous').addEventListener('click', () => { pauseUntil = performance.now() + 8000; updatePhoto(current - 1); });
  find('#next').addEventListener('click', () => { pauseUntil = performance.now() + 8000; updatePhoto(current + 1); });
  const zoom = find('#zoom-photo');
  zoom.addEventListener('touchstart', event => { swipeStart = event.changedTouches[0].clientX; }, {passive: true});
  zoom.addEventListener('touchend', event => {
    const distance = event.changedTouches[0].clientX - swipeStart;
    if (Math.abs(distance) > 45) { lastSwipe = performance.now(); pauseUntil = performance.now() + 8000; updatePhoto(current + (distance > 0 ? -1 : 1)); }
  }, {passive: true});
  const enlarged = find('#enlarged');
  zoom.addEventListener('click', () => {
    if (performance.now() - lastSwipe < 550) return;
    enlarged.src = settings.photos[current].src;
    enlarged.alt = pick(settings.photos[current], 'alt');
    enlarged.classList.remove('is-zoomed');
    photoDialog.showModal();
  });
  enlarged.addEventListener('click', () => enlarged.classList.toggle('is-zoomed'));
  find('#dialog-prev')?.addEventListener('click', () => updatePhoto(current - 1));
  find('#dialog-next')?.addEventListener('click', () => updatePhoto(current + 1));
  photoDialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') updatePhoto(current - 1);
    else if (e.key === 'ArrowRight') updatePhoto(current + 1);
  });
  find('#close-photo').addEventListener('click', () => photoDialog.close());
  updatePhoto(0);
  scheduleGallery();
} else {
  find('.gallery').hidden = true;
}

function goToWhatsApp(message) {
  location.href = 'https://wa.me/' + host + '?text=' + encodeURIComponent(message);
}

const form = find('#rsvp-form');
const party = find('#party');
const guestCount = find('#guest-count');
const fewer = find('#fewer');
const more = find('#more');
const formStatus = find('#form-status');
const copyBox = find('#rsvp-copy');
party.max = settings.maxGuests;

function updateRsvp() {
  const declining = form.elements.response.value === 'decline';
  guestCount.hidden = party.disabled = declining;
  fewer.disabled = Number(party.value) <= 1;
  more.disabled = Number(party.value) >= Number(party.max);
  formStatus.textContent = '';
  copyBox.hidden = true;
  form.elements.guest.setCustomValidity('');
}
fewer.addEventListener('click', () => { party.stepDown(); updateRsvp(); });
more.addEventListener('click', () => { party.stepUp(); updateRsvp(); });
form.addEventListener('input', updateRsvp);
updateRsvp();

form.addEventListener('submit', async event => {
  event.preventDefault();
  const dict = t();
  const couple = pick(settings, 'firstName') + ' ' + dict.ampWord + ' ' + pick(settings, 'secondName');
  const data = new FormData(form);
  const name = data.get('guest').trim();
  if (!name) {
    form.elements.guest.setCustomValidity(dict.rsvpNameError);
    form.elements.guest.reportValidity();
    return;
  }
  const accepted = data.get('response') === 'accept';
  const lines = [
    couple + ' · ' + dict.pageTitleSuffix,
    name + ' ' + (accepted ? dict.rsvpAcceptText : dict.rsvpDeclineText)
  ];
  if (accepted) lines.push(dict.rsvpGuestsPrefix + data.get('party'));
  if (data.get('phone').trim()) lines.push(dict.rsvpPhonePrefix + data.get('phone').trim());
  if (data.get('message').trim()) lines.push(data.get('message').trim());
  const message = lines.join('\n');
  if (host) { goToWhatsApp(message); return; }
  if (navigator.share && !host) {
    try { await navigator.share({title: couple + ' · RSVP', text: message}); formStatus.textContent = dict.rsvpShared; return; }
    catch (error) { if (error.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(message);
    formStatus.textContent = dict.rsvpCopied;
  } catch {
    copyBox.hidden = false;
    copyBox.value = message;
    copyBox.select();
    formStatus.textContent = dict.rsvpCopyFallback;
  }
});

// Blessings modal
const wishDialog = find('#wish-dialog');
const wishText = find('#wish-text');
const wishStatus = find('#wish-status');
const butterfly = find('#butterfly');
const wishNote = find('#wish-note');
const wishPuff = find('#wish-puff');

function celebrateBlessing() {
  const dict = t();
  if (wishNote) {
    wishNote.textContent = dict.blessingQuotes[quoteIndex++ % dict.blessingQuotes.length];
    if (!motionIsOff()) wishNote.animate([{opacity: 0, transform: 'translateY(6px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 550, easing: 'ease-out'});
  }
  if (wishPuff && !motionIsOff()) {
    wishPuff.innerHTML = '';
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('i');
      const a = (i / 8) * Math.PI * 2;
      const d = 46 + (i % 2) * 22;
      p.style.setProperty('--px', (Math.cos(a) * d).toFixed(1) + 'px');
      p.style.setProperty('--py', (Math.sin(a) * d).toFixed(1) + 'px');
      p.style.setProperty('--pr', ((i % 2 ? 1 : -1) * (40 + i * 18)) + 'deg');
      wishPuff.append(p);
    }
  }
  if (!motionIsOff()) {
    butterfly.hidden = true;
    requestAnimationFrame(() => { requestAnimationFrame(() => { if (!motionIsOff()) butterfly.hidden = false; }); });
  }
}
find('#wish').addEventListener('click', () => wishDialog.showModal());
find('#close-wish').addEventListener('click', () => wishDialog.close());
wishText.addEventListener('input', () => { wishText.setCustomValidity(''); wishStatus.textContent = ''; });
butterfly.addEventListener('animationend', event => {
  if (event.target === butterfly) butterfly.hidden = true;
});
find('#wish-form').addEventListener('submit', async event => {
  event.preventDefault();
  const dict = t();
  const message = wishText.value.trim();
  if (!message) {
    wishText.setCustomValidity(dict.wishEmptyError);
    wishText.reportValidity();
    return;
  }
  if (host) { celebrateBlessing(); setTimeout(() => goToWhatsApp(message), 600); return; }
  try {
    await navigator.clipboard.writeText(message);
    wishDialog.close();
    blessingSent = true;
    find('#wish .wish-label').textContent = dict.wishSentBtn;
    celebrateBlessing();
  } catch {
    wishText.select();
    wishStatus.textContent = dict.wishCopyFallback;
  }
});

// Apply full language state across DOM
function applyLanguage(lang) {
  currentLang = (lang === 'en') ? 'en' : 'kn';
  const dict = t();
  document.documentElement.lang = currentLang;

  const first = pick(settings, 'firstName');
  const second = pick(settings, 'secondName');
  const couple = `${first} ${dict.ampWord} ${second}`;

  document.title = `${couple} · ${dict.pageTitleSuffix}`;

  const langBtn = find('#lang-toggle');
  if (langBtn) {
    find('#lang-toggle-label').textContent = dict.toggleText;
    langBtn.setAttribute('aria-label', dict.toggleAria);
    langBtn.title = dict.toggleAria;
  }

  // Cover & controls
  find('#open span').textContent = dict.openBtn;
  find('#skip').textContent = dict.skipBtn;
  find('#family-intro').textContent = dict.familyIntro;
  find('#cover-first').textContent = first;
  find('#cover-amp').textContent = dict.ampWord;
  find('#cover-second').textContent = second;
  find('#cover-names').setAttribute('aria-label', couple);
  find('#getting-married').textContent = dict.gettingMarried;
  find('#scroll-invite .scroll-label').textContent = dict.scrollLabel;
  syncMusicLabel();

  // Blessing card
  find('#details').setAttribute('aria-label', dict.detailsAria);
  const inv = find('#invocation');
  inv.textContent = dict.invocation;
  inv.lang = dict.invocationLang;
  const verse = find('#verse');
  verse.lang = dict.invocationLang;
  verse.innerHTML = '';
  dict.verse.forEach(line => verse.append(element('span', line)));

  const invLines = find('#invitation-lines');
  invLines.innerHTML = '';
  dict.invitationLines.forEach(line => invLines.append(element('span', line)));

  find('#first-name').textContent = first;
  find('#first-family').textContent = pick(settings, 'firstFamily');
  find('#blessing-amp').textContent = dict.ampWord;
  find('#second-name').textContent = second;
  find('#second-family').textContent = pick(settings, 'secondFamily');
  find('#wedding-label').textContent = dict.weddingLabel;

  const venueText = pick(settings, 'invitationVenue') || [pick(wedding || {}, 'venue'), pick(wedding || {}, 'address')].filter(Boolean).join(' · ');
  for (const selector of ['#invitation-venue', '#footer-venue']) {
    find(selector).textContent = venueText;
  }

  if (Number.isFinite(invitationDate)) {
    const displayStart = settings.invitationDate || wedding.start;
    const formattedFull = formatFullDate(invitationDate, currentLang);
    for (const selector of ['#invitation-date', '#footer-date']) {
      const dateNode = find(selector);
      dateNode.dateTime = displayStart;
      dateNode.textContent = formattedFull;
    }
    const cardDate = find('#scratch-date');
    cardDate.dateTime = displayStart;
    cardDate.setAttribute('aria-label', formattedFull);
    cardDate.innerHTML = '';
    cardDate.append(
      element('span', formatWeekday(invitationDate, currentLang), 'card-weekday'),
      element('b', enDay.format(invitationDate)),
      element('span', formatMonth(invitationDate, currentLang), 'card-month'),
      element('span', enYear.format(invitationDate), 'card-year')
    );
    const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const isoDate = calendarDay.formatToParts(invitationDate).filter(part => part.type !== 'literal').map(part => [part.type, part.value]);
    const dateParts = Object.fromEntries(isoDate);
    const escapeCalendar = value => String(value).replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');
    const calendar = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//Save the Date//EN', 'BEGIN:VEVENT',
      'UID:' + encodeURIComponent(settings.firstName + '-' + settings.secondName) + '-' + dateParts.year + dateParts.month + dateParts.day + '@invitation.local',
      'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + dateParts.year + dateParts.month + dateParts.day,
      'SUMMARY:' + escapeCalendar(couple + ' ' + dict.calendarSummarySuffix),
      'LOCATION:' + escapeCalendar(venueText || ''),
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    if (calendarUrl) URL.revokeObjectURL(calendarUrl);
    calendarUrl = URL.createObjectURL(new Blob([calendar], {type: 'text/calendar;charset=utf-8'}));
    find('#save-calendar').href = calendarUrl;
  } else {
    for (const selector of ['#invitation-date', '#footer-date', '#scratch-date']) {
      find(selector).textContent = dict.dateTba;
    }
  }

  // Save the date section
  find('#save-eyebrow').textContent = dict.saveEyebrow;
  find('#save-title').textContent = dict.saveTitle;
  find('#scratch-help').textContent = dict.scratchHelp;
  find('#show-date').textContent = dict.showDate;
  find('#date-after').textContent = dict.dateAfter;
  find('#save-calendar').textContent = dict.saveCalendar;

  // Celebrations
  find('#events-eyebrow').textContent = dict.eventsEyebrow;
  find('#events-title').textContent = dict.eventsTitle;
  document.querySelectorAll('#event-list .event').forEach((card, index) => {
    const event = settings.events[index];
    if (!event) return;
    const evName = pick(event, 'name');
    const h3 = card.querySelector('h3');
    if (h3) h3.textContent = evName;
    const sub = card.querySelector('.event-subtitle');
    if (sub && event.subtitle) sub.textContent = pick(event, 'subtitle');

    const start = Date.parse(event.start);
    const timeEl = card.querySelector('time');
    if (Number.isFinite(start) && timeEl) {
      timeEl.querySelector('.event-weekday').textContent = formatWeekday(start, currentLang);
      const dText = timeEl.querySelector('.event-date .line-text');
      if (dText) dText.textContent = formatEventDate(start, currentLang);
      const tText = timeEl.querySelector('.event-time .line-text');
      if (tText) tText.textContent = formatEventTime(start, currentLang);
    } else if (timeEl) {
      timeEl.textContent = dict.dateTba;
    }

    const venueSpan = card.querySelector('.event-venue .line-text');
    if (venueSpan) venueSpan.textContent = pick(event, 'venue');
    const addrP = card.querySelector('.event-address');
    if (addrP) addrP.textContent = pick(event, 'address');
    const dressLblSpan = card.querySelector('.dress-label .line-text');
    if (dressLblSpan) dressLblSpan.textContent = dict.dressLabel;
    const dressP = card.querySelector('.dress');
    if (dressP) dressP.textContent = pick(event, 'dress');
    const mapA = card.querySelector('.map');
    if (mapA) {
      const mapSpan = mapA.querySelector('.line-text');
      if (mapSpan) mapSpan.textContent = dict.viewMap;
      mapA.setAttribute('aria-label', dict.viewMapAria(evName));
    }
  });

  // Countdown
  find('#count-eyebrow').textContent = dict.countEyebrow;
  find('#count-title').textContent = dict.countTitle;
  find('#countdown-clock').setAttribute('aria-label', dict.countAria);
  document.querySelectorAll('.clock small[data-unit]').forEach(small => {
    const unit = small.dataset.unit;
    if (dict.countUnits[unit]) small.textContent = dict.countUnits[unit];
  });
  tick();

  // Gallery
  find('#gallery-eyebrow').textContent = dict.galleryEyebrow;
  find('#gallery-title').textContent = dict.galleryTitle;
  find('#zoom-photo').setAttribute('aria-label', dict.zoomPhotoAria);
  find('#previous').setAttribute('aria-label', dict.prevPhotoAria);
  find('#next').setAttribute('aria-label', dict.nextPhotoAria);
  find('#thumbs').setAttribute('aria-label', dict.thumbsAria);
  [...thumbnails.children].forEach((thumb, i) => {
    const caption = pick(settings.photos[i], 'caption');
    thumb.setAttribute('aria-label', dict.thumbAria(i + 1, caption));
  });
  if (settings.photos.length) {
    const item = settings.photos[current];
    photo.alt = pick(item, 'alt');
    find('#photo-caption').textContent = pick(item, 'caption');
    if (photoDialog.open) find('#enlarged').alt = pick(item, 'alt');
  }
  find('#photo-dialog').setAttribute('aria-label', dict.photoDialogAria);
  find('#close-photo').setAttribute('aria-label', dict.closePhotoAria);
  find('#dialog-prev')?.setAttribute('aria-label', dict.prevPhotoAria);
  find('#dialog-next')?.setAttribute('aria-label', dict.nextPhotoAria);

  // RSVP
  const rsvpByText = currentLang === 'kn' ? (settings.rsvpByKn || settings.rsvpBy) : settings.rsvpBy;
  find('#reply-by').textContent = rsvpByText ? (dict.replyByPrefix + rsvpByText + dict.replyBySuffix) : '';
  find('#rsvp-title').textContent = dict.rsvpTitle;
  find('#rsvp-intro').textContent = dict.rsvpIntro;
  find('#guest-label').textContent = dict.guestLabel;
  find('#guest').placeholder = dict.guestPlaceholder;
  find('#phone-label').innerHTML = `${dict.phoneLabel} <span class="optional">${dict.optionalLabel}</span>`;
  find('#presence-legend').textContent = dict.presenceLegend;
  find('#accept-label').textContent = dict.acceptLabel;
  find('#decline-label').textContent = dict.declineLabel;
  find('#party-label').textContent = dict.partyLabel;
  find('#fewer').setAttribute('aria-label', dict.fewerAria);
  find('#more').setAttribute('aria-label', dict.moreAria);
  find('#message-label').innerHTML = `${dict.messageLabel} <span class="optional">${dict.optionalLabel}</span>`;
  find('#message').placeholder = dict.messagePlaceholder;
  find('#rsvp-action').textContent = dict.rsvpSubmit;
  find('#rsvp-copy').setAttribute('aria-label', dict.copyBoxAria);
  formStatus.textContent = '';

  // Farewell & Footer
  find('#thanks-eyebrow').textContent = dict.thanksEyebrow;
  find('#thanks-title').textContent = dict.thanksTitle;
  const thanksLines = find('#thanks-lines');
  thanksLines.innerHTML = '';
  dict.thanksLines.forEach(line => thanksLines.append(element('span', line)));
  find('#thanks-signoff').textContent = dict.thanksSignoff;
  document.querySelectorAll('[data-couple]').forEach(node => { node.textContent = couple; });
  find('#hashtag').textContent = pick(settings, 'farewellFamily');

  find('#wish-eyebrow').textContent = dict.wishEyebrow;
  find('#wish .wish-label').textContent = blessingSent ? dict.wishSentBtn : dict.wishBtn;
  if (blessingSent && quoteIndex > 0) {
    find('#wish-note').textContent = dict.blessingQuotes[(quoteIndex - 1) % dict.blessingQuotes.length];
  } else {
    find('#wish-note').textContent = dict.wishNote;
  }

  const credit = find('#footer-credit');
  credit.innerHTML = `${dict.footerCreditBefore}<span aria-hidden="true">♥</span>${dict.footerCreditAfter}`;
  find('#footer-byline').textContent = dict.footerByline;
  find('#replay').textContent = dict.replayBtn;

  // Wish dialog
  find('#wish-title').textContent = dict.wishDialogTitle;
  find('#wish-text-label').textContent = dict.wishTextLabel;
  find('#close-wish').textContent = dict.closeWishBtn;
  find('#wish-action').textContent = host ? dict.wishWhatsappSubmit : dict.wishSubmit;
  wishStatus.textContent = '';

  document.dispatchEvent(new CustomEvent('invitation:languagechange', {detail: {lang: currentLang}}));
}

find('#lang-toggle')?.addEventListener('click', () => {
  applyLanguage(currentLang === 'kn' ? 'en' : 'kn');
});

applyLanguage(currentLang);
