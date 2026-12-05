import type { NowEntry } from '@/lib/types';

/**
 * Newest first. ENTRIES[0] is the live Now page; the rest are the /then archive.
 * Ported from v1: app/now/NowClient.tsx (the live entry) and app/then/data.tsx.
 * 202612 is the live entry; 202611 and 202610 are archive months. The
 * archive continues 202609 -> 202508.
 */
export const ENTRIES: NowEntry[] = [
  // ENTRIES[0] is the live /now page: whatever is written here is what
  // visitors see.
  {
    period: '202612',
    label: 'December 2026',
    // read by the About page ("Currently on repeat / watching / reading")
    mainArtist: 'Grimes',
    mainMovie: 'The Double Life of Véronique',
    mainBook: "Don't Make Me Think",
    items: [
      ['Revising how editing and plotting work for Authorlytica v0.21'],
      ['Watching The Double Life of Véronique (1991)'],
      ["Reading Don't Make Me Think by Steve Krug (2014)"],
      [
        'Listening to ',
        {
          text: 'Grimes',
          href: 'https://www.youtube.com/watch?v=RP-B7N9NNt4&list=RDMM&start_radio=1',
        },
        ' and ',
        {
          text: 'Ella Boh',
          href: 'https://www.youtube.com/watch?v=ObWUXRmizjc&list=RDObWUXRmizjc&start_radio=1',
        },
      ],
      ['Going to Germany for Christmas'],
      ['Celebrating New Year\'s in style'],
      ['Starting a D&D group'],
    ],
    figure: {
      src: '/now/veronique-cut.webp',
      cut: true,
      alt: 'Irène Jacob as Véronique in The Double Life of Véronique (1991)',
      caption: 'Irène Jacob as Véronique in The Double Life of Véronique (1991)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202611',
    label: 'November 2026',
    items: [
      ["Redesigned Authorlytica's UI again"],
      ['Watched Moneyball (2011)'],
      ["Read In Praise of Shadows by Jun'ichirō Tanizaki (1933)"],
      ['Organized my housewarming'],
      ['Decided to travel to Georgia next year'],
      [
        'Listened to ',
        {
          text: 'Isabel LaRosa',
          href: 'https://www.youtube.com/watch?v=4TVYJAO7vE4',
        },
        ' and ',
        {
          text: 'Florence Road',
          href: 'https://open.spotify.com/track/1GZ5KqHOdkU0cZoz1JfQo8?si=8b5c4f73dda940be',
        },
      ],
    ],
    figure: {
      src: '/now/moneyball-cut.webp',
      cut: true,
      alt: 'Brad Pitt as Billy Beane in Moneyball (2011)',
      caption: 'Brad Pitt as Billy Beane in Moneyball (2011)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202610',
    label: 'October 2026',
    items: [
      ['Released Authorlytica v0.19: the Social update part III'],
      ['Bought a record player and got into Hi-Fi'],
      ['Watched The Bear (2022)'],
      [
        'Listened to ',
        {
          text: 'Marilyn Manson',
          href: 'https://www.youtube.com/watch?v=K7l3tIsRM7s&list=RDK7l3tIsRM7s&start_radio=1',
        },
        ' and ',
        {
          text: 'Porch Light',
          href: 'https://open.spotify.com/track/2JuuDTjgN7FkR6p0QxOuTw?si=913e7b2ef16b4dbe',
        },
      ],
      ['Took care of plants and collected art'],
      ['Ran, ran, ran'],
    ],
    figure: {
      src: '/now/thebear-cut.webp',
      cut: true,
      alt: 'Jeremy Allen White as Carmy in The Bear (2022–2026)',
      caption: 'Jeremy Allen White as Carmy in The Bear (2022–2026)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202609',
    label: 'September 2026',
    items: [
      ['Released Authorlytica v0.18: the Personality update'],
      ['Redesigned the Studio Adam Rendo website'],
      ['Watched the Brutalist (2024)'],
      [
        'Listened to ',
        {
          text: 'Julia Wolf',
          href: 'https://open.spotify.com/track/79IgD1wf3xltQdDK3l5Why?si=2616359cb4ef405f',
        },
      ],
      ['Let go of the past'],
    ],
    figure: {
      src: '/now/brutalist-cut.webp',
      cut: true,
      alt: 'Adrien Brody as László Tóth in The Brutalist (2024)',
      caption: 'Adrien Brody as László Tóth in The Brutalist (2024)',
      width: 1920,
      height: 1080,
    },
  },
  // DRAFT — fill in and delete this comment.
  {
    period: '202608',
    label: 'August 2026',
    items: [
      ['Hit double digits in minor versions for Authorlytica (v0.17.13)'],
      ['Worked on Authorlytica v0.18: the Personality update'],
      ['Started playing Death Stranding'],
      [
        'Listened to ',
        {
          text: 'the Death Stranding soundtrack',
          href: 'https://www.youtube.com/watch?v=FWbXMXTdOPQ&list=RDFWbXMXTdOPQ&start_radio=1',
        },
      ],
      [
        'Read posts on ',
        {
          text: 'The Fast Company',
          href: 'https://www.fastcompany.com/91581814/what-should-the-future-look-like-inside-the-tech-funded-program-to-create-a-new-aesthetic',
        },
      ],
      ['Traveled to Luxembourg City'],
    ],
    figure: {
      src: '/now/stranding-cut.webp',
      cut: true,
      alt: 'Léa Seydoux as Fragile in Death Stranding (2019)',
      caption: 'Léa Seydoux as Fragile in Death Stranding (2019)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202607',
    label: 'July 2026',
    items: [
      ['Released Authorlytica v0.17: the Premium update'],
      ['Watched Spirited Away (2001)'],
      ['Read the Design of Everyday Things by Don Norman (2013)'],
      [
        'Listened to ',
        {
          text: 'Jugo Ürdens',
          href: 'https://www.youtube.com/watch?v=uanJni1J2XY&list=RDuanJni1J2XY&start_radio=1',
        },
      ],
    ],
    figure: {
      src: '/now/spirited-cut.webp',
      cut: true,
      alt: 'Rumi Hiiragi as Chihiro in Spirited Away (2001)',
      caption: 'Rumi Hiiragi as Chihiro in Spirited Away (2001)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202606',
    label: 'June 2026',
    items: [
      ['Released Authorlytica v0.16: the Social update'],
      ['Read the Master and the Margharita by Mikhail Bulgakov (1967)'],
      ['Watched Obsession (2026)'],
      [
        'Listened to ',
        {
          text: 'Alika',
          href: 'https://www.youtube.com/watch?v=SEA_WTm7D7w&list=RDSEA_WTm7D7w&start_radio=1',
        },
      ],
      ['Traveled to France'],
    ],
    figure: {
      src: '/now/obsession-cut.webp',
      cut: true,
      alt: 'Inde Navarrette as Nikki Freeman in Obsession (2026)',
      caption: 'Inde Navarrette as Nikki Freeman in Obsession (2026)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202605',
    label: 'May 2026',
    items: [
      ['Moved on to Authorlytica v0.16: the Social update'],
      ['Read Magnifica Humanitas by Pope Leo XIV'],
      ['Watched Conclave (2024)'],
      [
        'Listened to ',
        {
          text: 'Seryabkina',
          href: 'https://www.youtube.com/watch?v=gwh_rGOVsH0&list=RDgwh_rGOVsH0&start_radio=1',
        },
      ],
      ['Learned Portuguese'],
    ],
    figure: {
      src: '/now/conclave-cut.webp',
      cut: true,
      alt: 'Ralph Fiennes as Cardinal Lawrence in Conclave (2024)',
      caption: 'Ralph Fiennes as Cardinal Lawrence in Conclave (2024)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202604',
    label: 'April 2026',
    items: [
      ['Released Authorlytica v0.15 and polished the main features'],
      ['Furnished my new appartment'],
      [
        'Listened to ',
        {
          text: 'Monica',
          href: 'https://open.spotify.com/track/6f4umZL8qLZeY2p9Qc3iGy?si=d8ce716282eb43b3',
        },
        ' and ',
        {
          text: 'Porch Light',
          href: 'https://open.spotify.com/track/29fc1RinBg7npe9NtS4yDO?si=e92d3f135f3d4b72',
        },
      ],
      ['Went to Utrecht and Germany'],
      ['Watched Napoleon (2023)'],
      ['Met new people'],
    ],
    figure: {
      src: '/now/napoleon-cut.webp',
      cut: true,
      alt: 'Joaquin Phoenix as Napoleon in Napoleon (2023)',
      caption: 'Joaquin Phoenix as Napoleon in Napoleon (2023)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202603',
    label: 'March 2026',
    items: [
      ['Was busy moving to and furnishing new home on the 14th floor'],
      ['Put the Authorlytica v0.15 comprehensive redesign on hold'],
      [
        'Listened to ',
        {
          text: 'PinkPantheress',
          href: 'https://open.spotify.com/track/1DwscornXpj8fmOmYVlqZt?si=f56ce5124ecd4709',
        },
      ],
      ['Travelled to the south of Spain'],
      ['Read The Power and the Glory (1940)'],
      ['Watched Meet Joe Black (1998)'],
    ],
    figure: {
      src: '/now/joeblack-cut.webp',
      cut: true,
      alt: 'Brad Pitt as Joe Black in Meet Joe Black (1998)',
      caption: 'Brad Pitt as Joe Black in Meet Joe Black (1998)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202602',
    label: 'February 2026',
    items: [
      ['Rewrote Authorlytica into a real server and polished the feature base'],
      ['Watched Mad Men (2007)'],
      [
        'Listened to ',
        {
          text: 'The Marias',
          href: 'https://www.youtube.com/watch?v=4kCVGodVS88&list=RD4kCVGodVS88&start_radio=1',
        },
        ' and ',
        {
          text: 'A$AP Rocky',
          href: 'https://www.youtube.com/watch?v=g1-46Nu3HxQ',
        },
      ],
      ['Travelled to Egypt'],
      ['Played The Witcher 3'],
    ],
    figure: {
      src: '/now/madmen-cut.webp',
      cut: true,
      alt: 'Jon Hamm as Don Draper in Mad Men (2007–2015)',
      caption: 'Jon Hamm as Don Draper in Mad Men (2007–2015)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202601',
    label: 'January 2026',
    items: [
      ['Worked on Authorlytica v0.11 and v0.12 for our first 100 writers.'],
      ['Watched Midnight Mass (2021) and Secretary (2002)'],
      [
        'Listened to ',
        {
          text: 'Bully',
          href: 'https://www.youtube.com/watch?v=oiRkspnrcCQ&list=RDoiRkspnrcCQ&start_radio=1',
        },
        ' and ',
        {
          text: 'Donda 2',
          href: 'https://www.youtube.com/watch?v=cJsM3YoC5jw&list=RDcJsM3YoC5jw&start_radio=1',
        },
      ],
      ['Prepared emergency supplies in case of power outage or war'],
      ['Survived the most depressing month of the year'],
    ],
    figure: {
      src: '/now/secretary-cut.webp',
      cut: true,
      alt: 'Maggie Gyllenhaal as Lee Holloway in Secretary (2002)',
      caption: 'Maggie Gyllenhaal as Lee Holloway in Secretary (2002)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202512',
    label: 'December 2025',
    items: [
      [
        'Put in the hours for the first writers on ',
        { text: 'Authorlytica', href: 'https://authorlytica.com' },
      ],
      [
        'Watched ',
        {
          text: 'Succession',
          href: 'https://www.youtube.com/watch?v=vuJt2sGdkdU&list=RDvuJt2sGdkdU&start_radio=1',
        },
      ],
      [
        'Listened to ',
        {
          text: 'Evanescence',
          href: 'https://www.youtube.com/watch?v=kYerIuvYgME&list=RDkYerIuvYgME&start_radio=1',
        },
        ' and ',
        {
          text: 'Santan Dave',
          href: 'https://www.youtube.com/watch?v=iVWsP3IadBk&list=RDiVWsP3IadBk&start_radio=1',
        },
      ],
      ['Saw family for Christmas'],
      ['Tried not to freeze to death'],
    ],
    figure: {
      src: '/now/succession-cut.webp',
      cut: true,
      alt: 'Jeremy Strong as Kendall Roy in Succession (2018–2023)',
      caption: 'Jeremy Strong as Kendall Roy in Succession (2018–2023)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202511',
    label: 'November 2025',
    items: [
      [
        'Added premium features to my new app ',
        { text: 'Authorlytica', href: 'https://authorlytica.com' },
      ],
      ['Watched the new Conjuring: Last Rites (2025)'],
      [
        'Listened to the new ',
        {
          text: 'Joji',
          href: 'https://www.youtube.com/watch?v=SblNBrgLdvo&list=RDSblNBrgLdvo&start_radio=1',
        },
        ' and the new ',
        {
          text: 'Neighbourhood',
          href: 'https://www.youtube.com/watch?v=fz7Ox8pkC5o&list=RDfz7Ox8pkC5o&start_radio=1',
        },
      ],
      ['Maxed out my new credit card'],
      ['Hung out with new people'],
    ],
    figure: {
      src: '/now/conjuring-cut.webp',
      cut: true,
      alt: 'Mia Tomlinson as Judy Warren in The Conjuring: Last Rites (2025)',
      caption: 'Mia Tomlinson as Judy Warren in The Conjuring: Last Rites (2025)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202510',
    label: 'October 2025',
    items: [
      [
        'Finished the base release of ',
        { text: 'Authorlytica', href: 'https://authorlytica.com' },
      ],
      ['Watched Lost in Translation (2003)'],
      ['Read The Body Keeps the Score by Bessel van der Kolk'],
      [
        'Listened to ',
        {
          text: 'Ari Abdul',
          href: 'https://www.youtube.com/watch?v=vfW50PMxK-c',
        },
        ' and ',
        {
          text: 'Utopia',
          href: 'https://youtu.be/pildU9lK6vM?si=p44b48QfJ-BlrKKA&t=145',
        },
      ],
      ['Drank white wine on the beach in Nice, France'],
      ['Tracked my time'],
    ],
    figure: {
      src: '/now/lost_in_translation-cut.webp',
      cut: true,
      alt: 'Scarlett Johansson as Charlotte in Lost in Translation (2003)',
      caption: 'Scarlett Johansson as Charlotte in Lost in Translation (2003)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202509',
    label: 'September 2025',
    items: [
      [
        'Set up servers and released ',
        { text: 'Authorlytica', href: 'https://authorlytica.com' },
      ],
      ['Watched Detachment (2011)'],
      [
        'Listened to ',
        {
          text: 'Maggie Lindemann',
          href: 'https://www.youtube.com/watch?v=YSV5tVDB7tc&list=RDYSV5tVDB7tc&start_radio=1',
        },
        ' and ',
        {
          text: 'Mylie Taylor',
          href: 'https://open.spotify.com/track/6DnXYWhIbROaGojOMQOiKM?si=12aa531fe5bf4f91',
        },
      ],
      ['Jumped from the cliffs of Dorset, England'],
      ['Deleted Instagram again'],
    ],
    figure: {
      src: '/now/detachment-cut.webp',
      cut: true,
      alt: 'Adrien Brody as Henry Barthes in Detachment (2011)',
      caption: 'Adrien Brody as Henry Barthes in Detachment (2011)',
      width: 1920,
      height: 1080,
    },
  },
  {
    period: '202508',
    label: 'August 2025',
    items: [
      ['Released Celestial Sounds 2.0'],
      ['Dragged Authorlytica out of its dead repository'],
      [
        'Watched ',
        {
          text: 'Possession (1981)',
          href: 'https://www.youtube.com/watch?v=QYpHxB3aP74',
        },
        ' and Equilibrium (2002)',
      ],
      ['Read The Revolt of the Masses by José Ortega y Gasset'],
      [
        'Listened to ',
        {
          text: 'Kami Kehoe',
          href: 'https://www.youtube.com/watch?v=Jmipwil2fQY&list=RDJmipwil2fQY&start_radio=1',
        },
        ' and ',
        {
          text: 'Mad Routine',
          href: 'https://www.youtube.com/watch?v=Eujy5xfjqyQ',
        },
      ],
      [
        'Dusted off FL Studio to make ',
        {
          text: 'electronic music',
          href: 'https://soundcloud.com/user-538191073/pixel-dance',
        },
      ],
    ],
    figure: {
      src: '/now/possession-cut.webp',
      cut: true,
      alt: 'Isabelle Adjani as Anna in Possession (1981)',
      caption: 'Isabelle Adjani as Anna in Possession (1981)',
      width: 1920,
      height: 1080,
    },
  },
];

export const NOW = ENTRIES[0];
export const ARCHIVE = ENTRIES.slice(1);

/** A month's code, N-01 for the oldest entry. Counted from the oldest, so a
    month keeps its code when a new one is added. */
export function nowCode(entry: NowEntry): string {
  const i = ENTRIES.findIndex((e) => e.period === entry.period);
  return `N-${String(ENTRIES.length - i).padStart(2, '0')}`;
}

/** The code the next, still unwritten, month will get. */
export function nextNowCode(): string {
  return `N-${String(ENTRIES.length + 1).padStart(2, '0')}`;
}

export function entryByPeriod(period: string): NowEntry | undefined {
  return ENTRIES.find((e) => e.period === period);
}

/** The newest month's main artist, film and book: each from the newest entry
    that sets it, so a month that leaves one out (a draft) falls back to the
    month before. */
export function currentMain(): { artist?: string; movie?: string; book?: string } {
  return {
    artist: ENTRIES.find((e) => e.mainArtist)?.mainArtist,
    movie: ENTRIES.find((e) => e.mainMovie)?.mainMovie,
    book: ENTRIES.find((e) => e.mainBook)?.mainBook,
  };
}
