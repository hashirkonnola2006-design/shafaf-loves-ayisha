/**
 * Central configuration for the Islamic Wedding Invitation.
 * Edit values here to customize names, dates, venue, texts, and media.
 */
export const INVITATION_CONFIG = {
  couple: {
    groomInitial: 'S',
    brideInitial: 'A',
    monogram: 'S | A',
    groomName: 'SHAFAF',
    brideName: 'AYISHA',
    connector: '&',
  },

  /**
   * ISO 8601 date string driving both the Nikah date display and the live Countdown.
   * When countdownDemoWhenPast is true and eventDateISO is in the past, the countdown
   * runs a live rolling target (87d 12h 34m 56s) so the widget stays active for previewing.
   */
  eventDateISO: '2026-02-28T11:00:00+05:30',
  countdownDemoWhenPast: true,

  venue: {
    name: 'Grand Crescent\nConvention Centre',
    location: 'Perinthalmanna, Kerala',
    mapButtonLabel: 'View on Map',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Grand+Crescent+Convention+Centre+Perinthalmanna+Kerala',
  },

  parents: {
    heading: 'With the blessings of\nour parents',
    groomLabel: "Groom's Parents",
    groomNames: 'Mr. Abdul Rahman P\n&\nMrs. Safiya A',
    brideLabel: "Bride's Parents",
    brideNames: 'Mr. Muhammed H\n&\nMrs. Nashida K',
  },

  screens: {
    cover: {
      subtitle: 'WEDDING INVITATION',
      tapPrompt: 'Tap to Open',
    },
    envelope: {
      openingLabel: 'Opening...',
      autoAdvanceMs: 2500,
    },
    bismillah: {
      arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
      translation: 'In the name of\nAllah, the Most Gracious,\nthe Most Merciful.',
    },
    names: {
      eyebrow: 'YOU ARE WARMLY INVITED\nTO THE WEDDING OF',
    },
    nikah: {
      title: 'Nikah',
    },
    countdown: {
      title: 'The Countdown',
      labels: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
    },
    wishes: {
      title: 'Send Your Wishes',
      placeholder: 'Write your wishes...',
      submitLabel: 'Send',
      viewAllLabel: 'View All Wishes',
      defaultWishes: [
        {
          id: 'wish-1',
          name: 'Ameen',
          message: 'May Allah bless your new journey together.',
          liked: false,
          createdAt: '2026-01-15T10:00:00Z',
        },
        {
          id: 'wish-2',
          name: 'Fahad',
          message:
            'Wishing you both a life filled with love, barakah and happiness.',
          liked: false,
          createdAt: '2026-01-14T10:00:00Z',
        },
        {
          id: 'wish-3',
          name: 'Ramees',
          message: 'MashaAllah! May Allah keep you united in goodness.',
          liked: false,
          createdAt: '2026-01-13T10:00:00Z',
        },
      ],
    },
    rsvp: {
      title: 'RSVP',
      question: 'Will you be joining us\nfor the Nikah?',
      yesLabel: 'Yes, I will be there',
      noLabel: "Sorry, I can't attend",
      yesConfirmation: 'Thank you! We look forward to celebrating with you.',
      noConfirmation: 'We will miss you and appreciate your prayers.',
    },
    story: {
      title: 'Our Story',
      videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-white-roses-and-petals-in-the-wind-42209-large.mp4',
      posterSrc: '/assets/arch-bougainvillea-lantern-800.webp',
    },
    dua: {
      title: 'Dua',
      arabic: 'بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
      translation:
        '“May Allah bless you both,\nshower His blessings upon you,\nand unite you in goodness.”',
    },
    thankYou: {
      title: 'Thank You',
      subtitle: 'For being a part of\nour special day.',
    },
  },

  /**
   * Navigation menu items for the slide-in drawer.
   */
  menuItems: [
    { id: 'names', label: 'Invitation', screenIndex: 3 },
    { id: 'parents', label: 'Blessings', screenIndex: 4 },
    { id: 'nikah', label: 'Nikah', screenIndex: 5 },
    { id: 'countdown', label: 'Countdown', screenIndex: 6 },
    { id: 'wishes', label: 'Wishes', screenIndex: 7 },
    { id: 'rsvp', label: 'RSVP', screenIndex: 8 },
    { id: 'story', label: 'Our Story', screenIndex: 9 },
    { id: 'dua', label: 'Dua', screenIndex: 10 },
  ],

  audio: {
    enabledByDefault: false,
    // Optional gentle ambient track URL (empty string uses built-in subtle Web Audio chime/pad fallback)
    src: '',
  },

  theme: {
    burgundy: '#5A1220',
    burgundyDark: '#3F0B16',
    burgundyLight: '#6B1626',
    creamFrom: '#F3E9E0',
    creamTo: '#E6D6C9',
    textBurgundy: '#6B1626',
    textMuted: '#8A6F6A',
    goldAccent: '#C9A97E',
  },
};
