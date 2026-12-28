export type TimelineIconKey =
  | 'coffee'
  | 'bride'
  | 'nikkah'
  | 'prayer'
  | 'feast'
  | 'farewell';

export interface TimelineItem {
  time: string;
  title: string;
  iconKey: TimelineIconKey;
}

export interface InvitationConfig {
  names: {
    groom: string;
    bride: string;
    connector: string;
  };
  /** ISO-8601 timestamp with timezone offset, e.g. 2027-01-17T11:00:00+05:30 */
  eventDateISO: string;
  /** Duration in hours used when generating the downloadable .ics calendar event */
  eventDurationHours: number;
  dateDisplay: {
    day: string;
    month: string;
    year: string;
  };
  timeline: TimelineItem[];
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  /** Optional Google Maps embed URL; auto-built from venue details when omitted. */
  mapsEmbedUrl?: string;
  dateTimeLine: string;
  /** Optional path in /public/ (e.g. "/assets/nasheed.mp3"). Leave empty to use built-in gentle Web Audio ambiance. */
  audioFile?: string;
  /** Optional path in /public/ (e.g. "/assets/intro-envelope.mp4") generated via VIDEO_PROMPT.md. */
  introVideoUrl?: string;
  shareText: string;
  creditLine?: string;
  /** Enable only after the guest storage endpoint is configured and verified. */
  guestSubmissionsEnabled?: boolean;
}

export const invitationConfig: InvitationConfig = {
  names: {
    groom: 'Shafaf',
    bride: 'Ayisha',
    connector: '&',
  },
  eventDateISO: '2027-01-17T10:00:00+05:30',
  eventDurationHours: 6,
  guestSubmissionsEnabled: false,
  dateDisplay: {
    day: '17',
    month: 'JAN',
    year: '2027',
  },
  timeline: [
    {
      time: '10:00 AM',
      title: 'Kahwa & Welcome',
      iconKey: 'coffee',
    },
    {
      time: '10:45 AM',
      title: 'Arrival of the Bride',
      iconKey: 'bride',
    },
    {
      time: '11:15 AM',
      title: 'Nikkah Ceremony',
      iconKey: 'nikkah',
    },
    {
      time: '12:30 PM',
      title: 'Dhuhr Prayer & Dua',
      iconKey: 'prayer',
    },
    {
      time: '01:15 PM',
      title: 'Walima Feast',
      iconKey: 'feast',
    },
    {
      time: '03:30 PM',
      title: 'Rukhsati & Farewell',
      iconKey: 'farewell',
    },
  ],
  venueName: 'Rose Lounge',
  venueAddress: 'Near Nooradi Bridge, Nooradi, Down Hill, Malappuram, Kerala 676504',
  mapsUrl: 'https://maps.google.com/?q=Rose+Lounge,+Nooradi+Bridge,+Malappuram,+Kerala+676504',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Rose+Lounge,+Nooradi+Bridge,+Malappuram,+Kerala+676504&t=&z=16&ie=UTF8&iwloc=&output=embed',
  dateTimeLine: 'Sunday, 17 January 2027 · 10:00 AM – 4:00 PM IST',
  audioFile: '',
  introVideoUrl: '',
  shareText: 'You are warmly invited to the Nikkah Ceremony of Shafaf & Ayisha on 17 January 2027.',
  creditLine: 'With love & prayers — Family of Shafaf & Ayisha',
};

export const TIMELINE_ICON_MAP: Record<TimelineIconKey, string> = {
  coffee: '/assets/timeline-coffee.webp',
  bride: '/assets/timeline-bride.webp',
  nikkah: '/assets/timeline-nikkah.webp',
  prayer: '/assets/timeline-prayer.webp',
  feast: '/assets/timeline-feast.webp',
  farewell: '/assets/timeline-farewell.webp',
};
