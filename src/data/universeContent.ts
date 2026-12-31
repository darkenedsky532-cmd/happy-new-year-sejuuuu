import type { ChapterId, GalaxyObjectId, StickerId } from '../utils/universeState';

export interface ChapterMeta {
  id: Exclude<ChapterId, 'arrival' | 'hub'>;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  coords: { x: number; y: number };
}

export const CHAPTER_META: ChapterMeta[] = [
  {
    id: 'suitcase',
    number: '01',
    title: 'The Unexpected Beginning',
    shortTitle: 'Beginning',
    subtitle: 'A smuggler suitcase from the delulu',
    accent: '#9a6340',
    coords: { x: 20, y: 26 },
  },
  {
    id: 'stickers',
    number: '02',
    title: 'The Sticker Dimension',
    shortTitle: 'Stickers',
    subtitle: 'Whole conversations without real words',
    accent: '#7a6899',
    coords: { x: 76, y: 22 },
  },
  {
    id: 'galaxy',
    number: '03',
    title: 'The Inside Joke Galaxy',
    shortTitle: 'Galaxy',
    subtitle: 'Knives, volcano, batcat, honey, and songs',
    accent: '#b06c72',
    coords: { x: 49, y: 44 },
  },
  {
    id: 'last-message',
    number: '04',
    title: 'The Little Things About You',
    shortTitle: 'Message',
    subtitle: 'The way you never leave anyone unseen',
    accent: '#5b7d9a',
    coords: { x: 21, y: 66 },
  },
  {
    id: 'gyaan',
    number: '05',
    title: 'The Gyaan Incident',
    shortTitle: 'Just Listen',
    subtitle: 'One honest thing i need to admit',
    accent: '#7a6899',
    coords: { x: 78, y: 65 },
  },
  {
    id: 'future',
    number: '06',
    title: 'The Unwritten Chapter',
    shortTitle: '2027',
    subtitle: 'Open pages waiting for next year',
    accent: '#6d8a64',
    coords: { x: 50, y: 84 },
  },
  {
    id: 'secret',
    number: '07',
    title: 'The Secret Room',
    shortTitle: 'Secret',
    subtitle: 'Unlocked once you poke around enough',
    accent: '#b5893a',
    coords: { x: 50, y: 12 },
  },
];

export interface StickerMeta {
  id: StickerId;
  label: string;
  shortLabel: string;
  mood: string;
  reveal: string;
  replyFromRishu: string;
  accent: string;
}

export const STICKER_ITEMS: StickerMeta[] = [
  {
    id: 'crown',
    label: 'Unbothered Crown',
    shortLabel: 'Queen',
    mood: 'royal silence',
    reveal: 'Certified sticker queen.',
    replyFromRishu: 'okay i admit it, nobody else has this level of sticker timing',
    accent: '#b06c72',
  },
  {
    id: 'teacup',
    label: 'Tiny Teacup',
    shortLabel: 'Teacup',
    mood: 'zero words',
    reveal: 'Why use 100 words when one perfectly timed sticker can do everything?',
    replyFromRishu: 'sent you a whole essay and got one sticker back... fair.',
    accent: '#7a6899',
  },
  {
    id: 'megaphone',
    label: 'Quiet Megaphone',
    shortLabel: 'Not Yelling',
    mood: 'definitely calm',
    reveal: 'Heyyy, not shouting 🥺',
    replyFromRishu: 'sure sure, totally whispering right now 😭',
    accent: '#5b7d9a',
  },
  {
    id: 'brain',
    label: 'Sticker Brain',
    shortLabel: 'Upgraded',
    mood: 'skill transfer',
    reveal: 'Communication skills: upgraded by Sejuu.',
    replyFromRishu: 'literally started using stickers in normal chats because of you',
    accent: '#6d8a64',
  },
  {
    id: 'loaf',
    label: 'Dramatic Loaf',
    shortLabel: 'Loaf',
    mood: 'done typing',
    reveal: 'me sending one weird sticker instead of forming a sentence',
    replyFromRishu: 'and somehow i still understand exactly what you mean',
    accent: '#9a6340',
  },
  {
    id: 'cloud',
    label: 'Peeking Cloud',
    shortLabel: 'Ouuuuu',
    mood: 'secret unlocked',
    reveal: 'ouuuuuu, you actually tapped all the way here? secret sticker energy unlocked.',
    replyFromRishu: 'what even is this behaviour 😭 respect.',
    accent: '#7a6899',
  },
];

export const STRETCH_WORDS = [
  { base: 'ouu', note: 'the classic reaction' },
  { base: 'Seju', note: 'never just four letters' },
  { base: 'heyy', note: 'strictly not shouting' },
  { base: 'extra letters', note: 'it never stops at one' },
];

export interface GalaxyItemMeta {
  id: GalaxyObjectId;
  title: string;
  tag: string;
  message: string;
  subline: string;
  accent: string;
}

export const GALAXY_ITEMS: GalaxyItemMeta[] = [
  {
    id: 'knife',
    title: 'The Knife Incident',
    tag: 'artifact 01',
    message: '🔪🔪🔪🔪🔪🔪😊',
    subline: 'completely harmless. zero explanation. just pure polite threat energy.',
    accent: '#b06c72',
  },
  {
    id: 'volcano',
    title: 'The Volcano',
    tag: 'artifact 02',
    message: 'Some things are calm. Some things are Seju-level volcano energy.',
    subline: 'tap it again. see what happens when it really erupts.',
    accent: '#9a6340',
  },
  {
    id: 'batcat',
    title: 'Batcat',
    tag: 'artifact 03',
    message: 'small wings. suspiciously loud silence. officially lives in this universe now.',
    subline: 'once you meet batcat, it might start showing up in other chapters too.',
    accent: '#7a6899',
  },
  {
    id: 'honey',
    title: 'Honey',
    tag: 'artifact 04',
    message: 'warm, sweet, and lowkey dangerous if you drop your guard.',
    subline: 'one of those tiny words that just stays.',
    accent: '#b5893a',
  },
  {
    id: 'cassette',
    title: 'The Songs',
    tag: 'artifact 05',
    message: "Some memories don't need photographs. Sometimes a song is enough to bring back a feeling.",
    subline: 'no autoplay, no fake tracklist — just the feeling of it.',
    accent: '#6d8a64',
  },
  {
    id: 'chuzaa',
    title: 'Chuzaa & Ouuuuu',
    tag: 'artifact 06',
    message: 'ouuuuuu — two words that somehow carry an entire mood without trying.',
    subline: 'still makes me laugh every single time.',
    accent: '#9a6340',
  },
];

export const GYAAN_LINES = [
  "Also sejuuu, there's one thing i need to admit 😭",
  "Whenever you tell me something that's bothering you, my brain immediately starts preparing a whole lecture.",
  'Like seriously, the GYAAN DISTRIBUTION SYSTEM activates automatically 🫠',
  "But i'm slowly realising that not every situation needs an explanation, a solution or some philosophical gyaan.",
  "Sometimes you just need someone to listen. Someone who understands what you're going through without immediately trying to fix everything.",
  'Someone who can make you laugh even when things are serious.',
  'I hope i get better at being that person.',
  'And i hope you never feel that you have to carry everything alone.',
];

export const FUTURE_PAGES = [
  {
    title: 'page 01',
    heading: 'Unplanned conversations',
    body: 'The kind that start with something totally ridiculous and somehow turn into the best part of the day.',
  },
  {
    title: 'page 02',
    heading: 'Zero-word replies',
    body: 'More perfectly timed stickers. More stretched letters. More pretending nobody is shouting.',
  },
  {
    title: 'page 03',
    heading: 'Leaving space to stay',
    body: 'Less instant lectures from the gyaan department. More quiet moments where listening actually comes first.',
  },
];
