// Editable demo details. Times use an explicit offset, then display in timeZone.
const invitationConfig = {
  defaultLang: 'kn',
  firstName: 'Vihaan',
  firstNameKn: 'ವಿಹಾನ್',
  secondName: 'Anaya',
  secondNameKn: 'ಅನಯಾ',
  firstFamily: 'S/O Shri Rajiv Kapoor & Smt. Meera Kapoor',
  firstFamilyKn: 'ಶ್ರೀ ರಾಜೀವ್ ಕಪೂರ್ ಮತ್ತು ಶ್ರೀಮತಿ ಮೀರಾ ಕಪೂರ್ ಅವರ ಸುಪುತ್ರ',
  secondFamily: 'D/O Shri Arvind Shah & Smt. Kavita Shah',
  secondFamilyKn: 'ಶ್ರೀ ಅರವಿಂದ್ ಶಾ ಮತ್ತು ಶ್ರೀಮತಿ ಕವಿತಾ ಶಾ ಅವರ ಸುಪುತ್ರಿ',
  timeZone: 'Asia/Kolkata',
  rsvpBy: '10 January 2027',
  rsvpByKn: '10 ಜನವರಿ 2027',
  invitationDate: '2027-02-13T00:00:00+05:30',
  invitationVenue: 'The Oberoi Udaivilas, Udaipur',
  invitationVenueKn: 'ದಿ ಒಬೆರಾಯ್ ಉದಯ್‌ವಿಲಾಸ್, ಉದಯಪುರ',
  farewellFamily: '& the Kapoor and Shah families',
  farewellFamilyKn: 'ಹಾಗೂ ಕಪೂರ್ ಮತ್ತು ಶಾ ಕುಟುಂಬಸ್ಥರು',
  whatsapp: '', // Confirmed host number in international format, digits only.
  maxGuests: 10,
  weddingEvent: 'wedding',
  events: [
    {
      id: 'haldi',
      name: 'Haldi',
      nameKn: 'ಹಳದಿ ಶಾಸ್ತ್ರ',
      start: '2027-02-19T10:00:00+05:30',
      venue: 'Poolside Courtyard',
      venueKn: 'ಪೂಲ್‌ಸೈಡ್ ಅಂಗಳ',
      address: 'The Palace Lawns, Udaipur',
      addressKn: 'ದಿ ಪ್ಯಾಲೇಸ್ ಲಾನ್ಸ್, ಉದಯಪುರ',
      dress: 'Shades of yellow',
      dressKn: 'ಹಳದಿ ಬಣ್ಣದ ಉಡುಪುಗಳು'
    },
    {
      id: 'mehendi',
      name: 'Mehendi',
      nameKn: 'ಮೆಹಂದಿ',
      start: '2027-02-19T16:00:00+05:30',
      venue: 'Garden Terrace',
      venueKn: 'ಗಾರ್ಡನ್ ಟೆರೇಸ್',
      address: 'The Palace Lawns, Udaipur',
      addressKn: 'ದಿ ಪ್ಯಾಲೇಸ್ ಲಾನ್ಸ್, ಉದಯಪುರ',
      dress: 'Greens & pastels',
      dressKn: 'ಹಸಿರು ಮತ್ತು ತಿಳಿ ಬಣ್ಣಗಳು'
    },
    {
      id: 'sangeet',
      name: 'Sangeet',
      nameKn: 'ಸಂಗೀತ ಸಂಜೆ',
      start: '2027-02-20T19:30:00+05:30',
      venue: 'Grand Ballroom',
      venueKn: 'ಗ್ರ್ಯಾಂಡ್ ಬಾಲ್‌ರೂಮ್',
      address: 'The Palace Lawns, Udaipur',
      addressKn: 'ದಿ ಪ್ಯಾಲೇಸ್ ಲಾನ್ಸ್, ಉದಯಪುರ',
      dress: 'Indo-western glam',
      dressKn: 'ಇಂಡೋ-ವೆಸ್ಟರ್ನ್ ಗ್ಲಾಮ್'
    },
    {
      id: 'wedding',
      name: 'Wedding',
      nameKn: 'ಶುಭ ವಿವಾಹ',
      subtitle: 'Shubh Vivah',
      subtitleKn: 'ವಿವಾಹ ಮಹೋತ್ಸವ',
      start: '2027-02-21T19:00:00+05:30',
      venue: 'The Palace Lawns',
      venueKn: 'ದಿ ಪ್ಯಾಲೇಸ್ ಲಾನ್ಸ್',
      address: 'Udaipur, Rajasthan',
      addressKn: 'ಉದಯಪುರ, ರಾಜಸ್ಥಾನ',
      dress: 'Traditional ethnic',
      dressKn: 'ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆ'
    }
  ],
  photos: [
    {
      src: 'assets/gallery/gallery-photo-01.webp',
      caption: 'Where it all began',
      captionKn: 'ಎಲ್ಲವೂ ಶುರುವಾದ ಕ್ಷಣ',
      alt: 'A couple among carved stone pillars',
      altKn: 'ಕೆತ್ತಿದ ಕಲ್ಲಿನ ಕಂಬಗಳ ನಡುವೆ ವಧು-ವರರು'
    },
    {
      src: 'assets/gallery/gallery-photo-02.webp',
      caption: 'Hand in hand',
      captionKn: 'ಕೈ ಕೈ ಹಿಡಿದು',
      alt: 'A couple on a boat at sunset',
      altKn: 'ಸೂರ್ಯಾಸ್ತದ ವೇಳೆ ದೋಣಿಯಲ್ಲಿ ವಧು-ವರರು'
    },
    {
      src: 'assets/gallery/gallery-photo-03.webp',
      caption: 'Our little world',
      captionKn: 'ನಮ್ಮ ಪುಟ್ಟ ಪ್ರಪಂಚ',
      alt: 'A couple on the steps of a carved sandstone palace',
      altKn: 'ಅರಮನೆಯ ಮೆಟ್ಟಿಲುಗಳ ಮೇಲೆ ವಧು-ವರರು'
    },
    {
      src: 'assets/gallery/gallery-photo-04.webp',
      caption: 'Forever starts here',
      captionKn: 'ಶಾಶ್ವತ ಪಯಣದ ಆರಂಭ',
      alt: 'A couple sitting side by side on stone steps',
      altKn: 'ಕಲ್ಲಿನ ಮೆಟ್ಟಿಲುಗಳ ಮೇಲೆ ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಕುಳಿತ ವಧು-ವರರು'
    }
  ]
};
