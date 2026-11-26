import {
  ensemble,
  instrumental,
  musicianship,
  openMasterclass,
  pianoAccompaniment,
  type Question,
} from './faq';

export interface Program {
  /** URL slug. Kept stable: these pages are already indexed at /service/<slug>. */
  slug: string;
  name: string;
  /** Shown in program lists and used as the meta description. */
  description: string;
  /** The main text on the program page. Line breaks start a new paragraph. */
  content: string;
  /** The summary box on the program page. */
  pricing: {
    title: string;
    note: string;
    lines: string[];
  };
  image: string;
  faq?: { title: string; questions: Question[] };
}

export const programs: Program[] = [
  {
    slug: 'private-tuition',
    name: 'Private Tuition',
    description:
      'One-on-one string instrumental and theory lessons providing personalised attention, leading to more effective and faster progress.',
    content: `Specialised instrumental lessons are valuable because they're tailored just for you. This personalised environment makes it comfortable to ask questions and grasp the tricky parts at your own pace. Throughout your learning journey, you'll receive ongoing feedback to ensure you're on the right track and making the most out of your lessons.`,
    pricing: {
      title: 'Specialised lessons',
      note: '(one on one lessons incorporating tailored strings tuition, musicianship, theory, music history and aural training)',
      lines: ['These lessons are booked and billed as a package.'],
    },
    image: '63a53f12-c89f-4c23-836a-207025f065e6',
    faq: { title: 'Instrument Tuition', questions: instrumental },
  },
  {
    slug: 'schools-and-strings-program',
    name: 'Schools and Strings Program',
    description:
      'This weekly class is held at schools only, designed to introduce students to the violin family and the elements of music through engaging group classes.',
    content: `All instruments and equipment are provided by VMS.
Register now to reserve your place. Spots are limited.`,
    pricing: {
      title: 'Schools and Strings Program',
      note: 'This weekly class is held at schools only, designed to introduce students to the violin family and the elements of music through engaging group classes.',
      lines: ['45-60minutes long', '8 week program'],
    },
    image: '9db9ad24-fe1f-4696-a49f-93663722c772',
  },
  {
    slug: 'musicianship',
    name: 'Musicianship',
    description:
      'This class combines the vital aspects of a comprehensive musical education- ear training, rhythm training, music theory, music history and more.',
    content: `Musicianship is about becoming a musician, not just learning to play an instrument technically. It involves observing and listening in a musical context, reading scores, ear and rhythm training, music theory, composing basics, and a light dip into music history.`,
    pricing: {
      title: 'Musicianship Class',
      note: '(includes musicianship, composition, music history, theory, aural training, and improvisation)',
      lines: ['These classes are booked and billed as a package.'],
    },
    image: 'b2f35ea7-36af-4076-a9a9-ef947988dc88',
    faq: { title: 'Musicianship and Theory', questions: musicianship },
  },
  {
    slug: 'piano-accompaniment',
    name: 'Piano Accompaniment',
    description:
      'Rehearsal with a skilled pianist and teacher, aimed at improving musical expression and performance skills.',
    content: `Piano accompaniment rehearsals are practice sessions with a pianist playing an accompanying part. They develop students' listening skills and interpretation, simulating live performance conditions, building confidence, and enhancing both technical and expressive performance aspects.`,
    pricing: {
      title: 'Piano Accompaniment',
      note: '(lesson and rehearsal with a collaborative pianist)',
      lines: ['This rehearsal is booked and billed as a one-off session.'],
    },
    image: '70d77066-9cfc-4724-b8e9-1d670f59ed66',
    faq: { title: 'Piano Accompaniment', questions: pianoAccompaniment },
  },
  {
    slug: 'open-masterclass',
    name: 'Open Masterclass',
    description: 'Workshopping with an audience and a professional musician.',
    content: `Intermediate and advanced level students are eligible to participate in our masterclass sessions. If you would like to play in an open masterclass session, speak to your teacher. Check here regularly for any upcoming masterclasses. Our open masterclasses are music workshops where a teacher offers high-level instruction and insights. Observers can listen, learn valuable skills, and ask questions at the end of the class.`,
    pricing: {
      title: 'Open Masterclass',
      note: '(class with an experienced professional musician in front of a small audience)',
      lines: ['This class is booked and billed as a one-off session.'],
    },
    image: '36c5aa41-e516-4b65-8747-ee46699e4bad',
    faq: { title: 'Open Masterclass', questions: openMasterclass },
  },
  {
    slug: 'ensembles',
    name: 'Ensembles',
    description: `Combinations of different instruments play as a team, under the guidance of a teacher or conductor. It's like a tiny orchestra!`,
    content: `Ensemble lessons involve a group of musicians playing as a team, guided by a teacher or conductor. They offer a fulfilling experience that motivates continued learning and improvement, fostering personal growth and enhancing musical skills in an exciting educational environment.`,
    pricing: {
      title: 'Ensembles',
      note: '(small groups of musicians rehearsing ensemble music with a teacher)',
      lines: ['These lessons are booked and billed as a package.'],
    },
    image: '13050525-68b4-4091-a833-195c2aaa0569',
    faq: { title: 'Ensembles and Orchestra', questions: ensemble },
  },
];

export function programHref(program: Program): string {
  return `/service/${program.slug}`;
}
