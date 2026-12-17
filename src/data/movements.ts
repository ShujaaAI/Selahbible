import {
  BibleTranslation,
  MovementDefinition,
  PaceOption,
  PlusFeaturePreview,
  ReflectionReaction,
  ScriptureVerse,
  TrackMetadata,
} from '../types/reading';

export const REFLECTION_REACTIONS: ReflectionReaction[] = [
  'Peaceful',
  'Encouraging',
  'Challenging',
  'Have a question',
];

export const BIBLE_TRANSLATIONS: Array<{
  id: BibleTranslation;
  shortLabel: string;
  fullName: string;
}> = [
  { id: 'NLT', shortLabel: 'NLT', fullName: 'New Living Translation' },
  { id: 'NIV', shortLabel: 'NIV', fullName: 'New International Version' },
];

export const TRACK_METADATA: Record<'beginner' | 'returning', TrackMetadata> = {
  beginner: {
    id: 'beginner',
    label: 'Complete Beginner',
    subtitle: '14-Day Foundation Bridge → All 66 Books',
    description:
      'Begins with a gentle 14-day Foundation Bridge in John & Psalms (3–5 mins/day) before walking through all 8 Movements from Genesis to Revelation.',
    booksSummary: 'John & Psalms Bridge → 66 Books',
  },
  returning: {
    id: 'returning',
    label: 'Returning Reader',
    subtitle: 'Genesis to Revelation in 365 Days',
    description:
      'Enters Movement 1 (Beginnings & Covenant) on Day 1, scaling calmly over Weeks 1–3 up to ~15 mins/day to complete the entire Bible in a year.',
    booksSummary: 'All 8 Movements (Day 1–365)',
  },
};

export const PACE_OPTIONS: PaceOption[] = [
  {
    id: 'micro',
    label: 'Micro-Habit',
    minutesPerDay: 3,
    verseLimit: 8,
    volumeSummary: 'Starts at 3 mins/day',
    description:
      'Opens gently at ~8 verses/day, scaling smoothly over 6 weeks to finish all 66 books in 365 days.',
  },
  {
    id: 'steady',
    label: 'Steady Start',
    minutesPerDay: 5,
    verseLimit: 16,
    volumeSummary: 'Starts at 5 mins/day',
    description:
      'Opens at ~15–16 verses/day and ramps calmly toward ~15 mins/day (~3 chapters) across the year.',
  },
  {
    id: 'deep',
    label: 'Deep Dive',
    minutesPerDay: 10,
    verseLimit: null,
    volumeSummary: 'Starts at 10 mins/day',
    description:
      'Begins with full chapters right away and settles into a rich 15-minute daily Bible-in-a-Year rhythm.',
  },
];

export const FOUNDATION_BRIDGE_META: MovementDefinition = {
  id: 0,
  badge: 'Foundation Bridge',
  title: 'First Steps in Light & Peace',
  booksCovered: 'John & Selected Psalms',
  summary:
    'A gentle 14-day warm-up in the Gospel of John and short Psalms at 3–5 mins/day before entering Genesis on Day 15.',
  returningRange: { start: 0, end: 0 },
  beginnerRange: { start: 1, end: 14 },
  plusAudioTitle: 'Foundation Bridge Audio Guide',
  plusMapTitle: 'Who Is Jesus? Visual Timeline',
};

export const EIGHT_MOVEMENTS: MovementDefinition[] = [
  {
    id: 1,
    badge: 'Movement 1',
    title: 'Beginnings & Covenant',
    booksCovered: 'Genesis – Deuteronomy',
    summary:
      'Creation, humanity’s fall, Abraham’s family, Exodus from Egypt, and God’s Law.',
    returningRange: { start: 1, end: 45 },
    beginnerRange: { start: 15, end: 58 },
    plusAudioTitle: 'Movement 1 Audio Overview',
    plusMapTitle: 'Patriarchs & Exodus Timeline Map',
  },
  {
    id: 2,
    badge: 'Movement 2',
    title: 'Promised Land & Kings',
    booksCovered: 'Joshua – 2 Chronicles',
    summary:
      'Entering Canaan, Judges, David & Solomon, and the divided kingdoms.',
    returningRange: { start: 46, end: 115 },
    beginnerRange: { start: 59, end: 126 },
    plusAudioTitle: 'Movement 2 Audio Overview',
    plusMapTitle: 'Divided Kingdom & Kings Timeline',
  },
  {
    id: 3,
    badge: 'Movement 3',
    title: 'Exile & Return',
    booksCovered: 'Ezra, Nehemiah, Esther',
    summary: 'Rebuilding Jerusalem and God’s faithfulness in foreign lands.',
    returningRange: { start: 116, end: 140 },
    beginnerRange: { start: 127, end: 150 },
    plusAudioTitle: 'Movement 3 Audio Overview',
    plusMapTitle: 'Persian Empire & Return Map',
  },
  {
    id: 4,
    badge: 'Movement 4',
    title: 'Wisdom & Worship',
    booksCovered: 'Job – Song of Solomon',
    summary: 'Honest prayers, praise, and practical wisdom for daily living.',
    returningRange: { start: 141, end: 195 },
    beginnerRange: { start: 151, end: 203 },
    plusAudioTitle: 'Movement 4 Audio Overview',
    plusMapTitle: 'Hebrew Poetry & Psalms Guide',
  },
  {
    id: 5,
    badge: 'Movement 5',
    title: 'Voices of the Prophets',
    booksCovered: 'Isaiah – Malachi',
    summary: 'Warnings, hope, and promises of a coming Messiah.',
    returningRange: { start: 196, end: 265 },
    beginnerRange: { start: 204, end: 270 },
    plusAudioTitle: 'Movement 5 Audio Overview',
    plusMapTitle: 'Prophets Historical Timeline Map',
  },
  {
    id: 6,
    badge: 'Movement 6',
    title: 'Jesus & The Gospels',
    booksCovered: 'Matthew – John',
    summary: 'The life, teachings, miracles, death, and resurrection of Jesus.',
    returningRange: { start: 266, end: 310 },
    beginnerRange: { start: 271, end: 312 },
    plusAudioTitle: 'Movement 6 Audio Overview',
    plusMapTitle: 'Life & Ministry in Galilee Map',
  },
  {
    id: 7,
    badge: 'Movement 7',
    title: 'Birth of the Church',
    booksCovered: 'Acts – Jude',
    summary:
      'The Holy Spirit, early believers, and letters guiding Christian life.',
    returningRange: { start: 311, end: 350 },
    beginnerRange: { start: 313, end: 351 },
    plusAudioTitle: 'Movement 7 Audio Overview',
    plusMapTitle: 'Paul’s Journeys & Letters Map',
  },
  {
    id: 8,
    badge: 'Movement 8',
    title: 'New Creation',
    booksCovered: 'Revelation',
    summary:
      'Ultimate victory, restoration of all things, and eternity with God.',
    returningRange: { start: 351, end: 365 },
    beginnerRange: { start: 352, end: 365 },
    plusAudioTitle: 'Movement 8 Audio Overview',
    plusMapTitle: 'Seven Churches & New Creation Visual',
  },
];

export interface FoundationDaySpec {
  dayNumber: number;
  bookId: number;
  bookName: string;
  chapter: number;
  title: string;
  contextPrimer: string;
  encouragementNote: string;
  fallbackVerses?: ScriptureVerse[];
}

export const FOUNDATION_BRIDGE_DAYS: FoundationDaySpec[] = [
  {
    dayNumber: 1,
    bookId: 43,
    bookName: 'John',
    chapter: 1,
    title: 'Light in Everyday Darkness',
    contextPrimer:
      'John, one of Jesus’ closest friends, opens his biography by zooming back to the beginning of time. Instead of starting with a birthplace, he introduces Jesus as the living "Word" and light stepping into a dark world.',
    encouragementNote:
      'Day 1 of 365 complete. Even a few unhurried verses are enough to begin a lifelong anchor.',
    fallbackVerses: [
      { verse: 1, text: 'In the beginning was the Word, and the Word was with God, and the Word was God.' },
      { verse: 2, text: 'The same was in the beginning with God.' },
      { verse: 3, text: 'All things were made through him. Without him, nothing was made that has been made.' },
      { verse: 4, text: 'In him was life, and the life was the light of men.' },
      { verse: 5, text: 'The light shines in the darkness, and the darkness hasn’t overcome it.' },
      { verse: 6, text: 'There came a man sent from God, whose name was John.' },
      { verse: 7, text: 'The same came as a witness, that he might testify about the light, that all might believe through him.' },
      { verse: 8, text: 'He was not the light, but was sent that he might testify about the light.' },
      { verse: 9, text: 'The true light that enlightens everyone was coming into the world.' },
      { verse: 10, text: 'He was in the world, and the world was made through him, and the world didn’t recognize him.' },
      { verse: 11, text: 'He came to his own, and those who were his own didn’t receive him.' },
      { verse: 12, text: 'But as many as received him, to them he gave the right to become God’s children, to those who believe in his name:' },
      { verse: 14, text: 'The Word became flesh and lived among us. We saw his glory, such glory as of the only born Son of the Father, full of grace and truth.' },
    ],
  },
  {
    dayNumber: 2,
    bookId: 19,
    bookName: 'Psalm',
    chapter: 23,
    title: 'Led Beside Still Waters',
    contextPrimer:
      'David, who spent his youth caring for sheep before becoming Israel’s king, writes this short poem as a prayer of trust. He pictures God not as a harsh boss, but as an attentive shepherd who slows down to guide and restore.',
    encouragementNote:
      'Notice there is no rush in Psalm 23—only steady guidance one step at a time.',
    fallbackVerses: [
      { verse: 1, text: 'Yahweh is my shepherd; I shall lack nothing.' },
      { verse: 2, text: 'He makes me lie down in green pastures. He leads me beside still waters.' },
      { verse: 3, text: 'He restores my soul. He guides me in the paths of righteousness for his name’s sake.' },
      { verse: 4, text: 'Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me. Your rod and your staff, they comfort me.' },
      { verse: 5, text: 'You prepare a table before me in the presence of my enemies. You anoint my head with oil. My cup runs over.' },
      { verse: 6, text: 'Surely goodness and loving kindness shall follow me all the days of my life, and I will dwell in Yahweh’s house forever.' },
    ],
  },
  {
    dayNumber: 3,
    bookId: 43,
    bookName: 'John',
    chapter: 3,
    title: 'Starting Over in the Light',
    contextPrimer:
      'Late at night, a respected scholar named Nicodemus visits Jesus with honest questions about starting fresh spiritually. Jesus explains that God enters the world out of love to rescue, not to condemn.',
    encouragementNote:
      'Questions are welcome here—Nicodemus brought his doubts at night and found patience.',
    fallbackVerses: [
      { verse: 1, text: 'Now there was a man of the Pharisees named Nicodemus, a ruler of the Jews.' },
      { verse: 2, text: 'He came to him by night and said to him, "Rabbi, we know that you are a teacher come from God, for no one can do these signs that you do, unless God is with him."' },
      { verse: 3, text: 'Jesus answered him, "Most certainly I tell you, unless one is born anew, he can’t see God’s Kingdom."' },
      { verse: 5, text: 'Jesus answered, "Most certainly I tell you, unless one is born of water and Spirit, he can’t enter into God’s Kingdom."' },
      { verse: 16, text: 'For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life.' },
      { verse: 17, text: 'For God didn’t send his Son into the world to judge the world, but that the world should be saved through him.' },
    ],
  },
  {
    dayNumber: 4,
    bookId: 19,
    bookName: 'Psalm',
    chapter: 121,
    title: 'Help When You Look Up',
    contextPrimer:
      'Travelers walking uphill toward Jerusalem sang this brief psalm to steady their nerves on mountain roads. It repeats one comforting promise: the Maker of heaven and earth watches over every ordinary step.',
    encouragementNote:
      'Carry that quiet assurance into your day: you are watched over in your going out and coming in.',
    fallbackVerses: [
      { verse: 1, text: 'I will lift up my eyes to the hills. Where does my help come from?' },
      { verse: 2, text: 'My help comes from Yahweh, who made heaven and earth.' },
      { verse: 3, text: 'He will not allow your foot to be moved. He who keeps you will not slumber.' },
      { verse: 4, text: 'Behold, he who keeps Israel will neither slumber nor sleep.' },
      { verse: 5, text: 'Yahweh is your keeper. Yahweh is your shade on your right hand.' },
      { verse: 6, text: 'The sun will not harm you by day, nor the moon by night.' },
      { verse: 7, text: 'Yahweh will keep you from all evil. He will keep your soul.' },
      { verse: 8, text: 'Yahweh will keep your going out and your coming in, from this time forward, and forever more.' },
    ],
  },
  {
    dayNumber: 5,
    bookId: 43,
    bookName: 'John',
    chapter: 4,
    title: 'Living Water at Noon',
    contextPrimer:
      'Exhausted from walking, Jesus stops at a village well at noon and strikes up a respectful conversation with a Samaritan woman expecting rejection. Instead of shame, he offers "living water"—a steady inner renewal that never runs dry.',
    encouragementNote:
      'Jesus meets people right in ordinary midday tiredness, without rushing past them.',
  },
  {
    dayNumber: 6,
    bookId: 19,
    bookName: 'Psalm',
    chapter: 46,
    title: 'Be Still Inside the Storm',
    contextPrimer:
      'Even when the world around Jerusalem feels like mountains shaking and oceans roaring, this psalm invites readers to pause. Notice its calm closing invitation: "Be still, and know that I am God."',
    encouragementNote:
      'A gentle pause in the middle of a noisy week is part of building a real habit.',
  },
  {
    dayNumber: 7,
    bookId: 43,
    bookName: 'John',
    chapter: 6,
    title: 'Bread for Hungry Crowds',
    contextPrimer:
      'After feeding thousands on a hillside with five loaves and two fish, Jesus calls himself the "Bread of Life." He wants readers to see that faith isn’t about earning points—it’s receiving daily nourishment.',
    encouragementNote:
      'One full week complete! Tomorrow your daily verses widen just slightly as Week 2 begins.',
  },
  {
    dayNumber: 8,
    bookId: 19,
    bookName: 'Psalm',
    chapter: 27,
    title: 'One Thing I Ask',
    contextPrimer:
      'Facing uncertainty and pressure from critics, David opens with fearless confidence because God is his light. Rather than asking for everything to be fixed overnight, he asks simply to dwell near God’s beauty.',
    encouragementNote:
      'Welcome to Week 2. Notice how natural a few minutes of Scripture is already starting to feel.',
  },
  {
    dayNumber: 9,
    bookId: 43,
    bookName: 'John',
    chapter: 10,
    title: 'The Good Shepherd’s Voice',
    contextPrimer:
      'Echoing Psalm 23, Jesus compares himself to a good shepherd who knows his sheep by name and refuses to run when danger appears. He contrasts hired hands who flee with a shepherd who lays down his life.',
    encouragementNote:
      'You don’t have to force understanding—just listen for the tone of Jesus’ voice here.',
  },
  {
    dayNumber: 10,
    bookId: 19,
    bookName: 'Psalm',
    chapter: 103,
    title: 'Slow to Anger, Rich in Mercy',
    contextPrimer:
      'David talks directly to his own soul, reminding himself not to forget God’s kindness when life feels heavy. He celebrates a God who remembers how fragile human beings are and treats us with fatherly compassion.',
    encouragementNote:
      'Ten days of showing up—quietly building momentum before Movement 1 begins.',
  },
  {
    dayNumber: 11,
    bookId: 43,
    bookName: 'John',
    chapter: 14,
    title: 'Peace for Troubled Hearts',
    contextPrimer:
      'On the night before his arrest, Jesus sits around a dinner table with anxious friends who sense big changes coming. He slows the room down and promises a steadying peace that circumstances cannot steal.',
    encouragementNote:
      'Let Jesus’ opening words linger today: "Don’t let your heart be troubled."',
  },
  {
    dayNumber: 12,
    bookId: 43,
    bookName: 'John',
    chapter: 15,
    title: 'Abiding Like a Branch',
    contextPrimer:
      'Walking with his friends after dinner, Jesus uses the image of a vineyard: branches don’t strain or hustle to produce fruit—they simply stay connected to the vine. That quiet word "abide" sums up this whole app.',
    encouragementNote:
      'Consistency grows by staying connected a little each day, never by rushing.',
  },
  {
    dayNumber: 13,
    bookId: 19,
    bookName: 'Psalm',
    chapter: 139,
    title: 'Fully Known and Held',
    contextPrimer:
      'This intimate prayer marvels that God knows our sitting down and rising up, and that nowhere is too far or too dark for his hand to guide us. It is one of the tenderest poems in all of Scripture.',
    encouragementNote:
      'Tomorrow closes your Foundation Bridge before stepping into Genesis on Day 15.',
  },
  {
    dayNumber: 14,
    bookId: 43,
    bookName: 'John',
    chapter: 20,
    title: 'Resurrection Morning in the Garden',
    contextPrimer:
      'Early Sunday morning while it is still dark, Mary Magdalene visits Jesus’ tomb and discovers the stone rolled away. When the risen Jesus speaks her name in the garden, grief turns into living hope.',
    encouragementNote:
      'Foundation Bridge complete! Tomorrow on Day 15, you step into Movement 1: Beginnings & Covenant in Genesis 1.',
  },
];

export const GENERAL_PLUS_OVERVIEW: PlusFeaturePreview = {
  id: 'selah-plus-overview',
  title: 'Selah Plus Companion Tools',
  subtitle: 'Audio overviews & historical timelines',
  description:
    'Unlock spoken 5-minute Movement Audio Overviews and interactive Historical Timeline Maps for every section of the 365-day journey.',
  benefitBullets: [
    'Narrated overview before each of the 8 Narrative Movements',
    'Visual historical maps and character family trees in plain English',
    'Topical 7-day peace and anxiety plans alongside your 365-day path',
  ],
  category: 'Selah Plus',
};

export function createMovementPlusPreview(
  movement: MovementDefinition,
  kind: 'audio' | 'map'
): PlusFeaturePreview {
  if (kind === 'audio') {
    return {
      id: `plus-audio-m${movement.id}`,
      title: movement.plusAudioTitle,
      subtitle: `${movement.badge} · 5-min spoken orientation`,
      description: `Listen to a calm audio guide introducing ${movement.title} (${movement.booksCovered}) before you read—explaining the big storyline without academic jargon.`,
      benefitBullets: [
        `Warm 5-minute overview of ${movement.booksCovered}`,
        'Highlights key themes, characters, and what to watch for',
        'Available offline for morning walks or commutes',
      ],
      category: 'Movement Audio',
    };
  }

  return {
    id: `plus-map-m${movement.id}`,
    title: movement.plusMapTitle,
    subtitle: `${movement.badge} · Visual historical context`,
    description: `Explore dates, geography, and key turning points across ${movement.booksCovered} so every chapter fits cleanly into the overarching story.`,
    benefitBullets: [
      `Clean visual timeline covering ${movement.booksCovered}`,
      'Plain-English notes on ancient places, kings, and customs',
      'Always optional—never interrupts your daily reading rhythm',
    ],
    category: 'Historical Map',
  };
}
