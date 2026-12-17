import { BibleBookMeta } from '../types/reading';

// Complete 66-book Protestant canon with exact Bolls.life book IDs (1–66) and chapter counts (1,189 chapters total).
export const BIBLE_BOOKS: BibleBookMeta[] = [
  // Movement 1: Beginnings & Covenant (187 chapters)
  {
    bookId: 1,
    name: 'Genesis',
    chapters: 50,
    movementId: 1,
    summary:
      'Genesis traces creation, humanity’s brokenness, and God’s covenant promise to bless every nation through Abraham’s family.',
  },
  {
    bookId: 2,
    name: 'Exodus',
    chapters: 40,
    movementId: 1,
    summary:
      'Exodus follows God rescuing an enslaved people out of Egypt and meeting them at Mount Sinai with a new identity and law.',
  },
  {
    bookId: 3,
    name: 'Leviticus',
    chapters: 27,
    movementId: 1,
    summary:
      'Leviticus teaches ancient Israel how an ordinary, imperfect community can live near a holy God through worship, justice, and atonement.',
  },
  {
    bookId: 4,
    name: 'Numbers',
    chapters: 36,
    movementId: 1,
    summary:
      'Numbers chronicles Israel’s forty-year wilderness journey—marked by impatience, testing, and God’s stubborn faithfulness.',
  },
  {
    bookId: 5,
    name: 'Deuteronomy',
    chapters: 34,
    movementId: 1,
    summary:
      'On the border of the promised land, Moses delivers heartfelt final speeches reminding a new generation to love God and choose life.',
  },

  // Movement 2: Promised Land & Kings (243 chapters)
  {
    bookId: 6,
    name: 'Joshua',
    chapters: 24,
    movementId: 2,
    summary:
      'After Moses, Joshua leads the Israelites across the Jordan River to settle the land promised to their ancestors.',
  },
  {
    bookId: 7,
    name: 'Judges',
    chapters: 21,
    movementId: 2,
    summary:
      'Judges portrays a turbulent era where Israel repeatedly drifts away, cries out for help, and is rescued by flawed deliverers.',
  },
  {
    bookId: 8,
    name: 'Ruth',
    chapters: 4,
    movementId: 2,
    summary:
      'Set during the dark days of the Judges, Ruth is an intimate story of grief, loyal friendship, and quiet providence in Bethlehem.',
  },
  {
    bookId: 9,
    name: '1 Samuel',
    chapters: 31,
    movementId: 2,
    summary:
      '1 Samuel marks Israel’s transition to monarchy, following Samuel the prophet, King Saul’s rise and collapse, and young David.',
  },
  {
    bookId: 10,
    name: '2 Samuel',
    chapters: 24,
    movementId: 2,
    summary:
      '2 Samuel recounts David’s reign as king—both his devotion and painful moral failures—and God’s promise of an enduring throne.',
  },
  {
    bookId: 11,
    name: '1 Kings',
    chapters: 22,
    movementId: 2,
    summary:
      '1 Kings follows Solomon’s wisdom and temple building, then the tragic split of Israel into two rival kingdoms.',
  },
  {
    bookId: 12,
    name: '2 Kings',
    chapters: 25,
    movementId: 2,
    summary:
      '2 Kings traces the prophets Elijah and Elisha alongside the slow decline of both kingdoms until exile in Assyria and Babylon.',
  },
  {
    bookId: 13,
    name: '1 Chronicles',
    chapters: 29,
    movementId: 2,
    summary:
      'Written after exile to encourage a rebuilding community, 1 Chronicles retells Israel’s family roots and David’s preparations for worship.',
  },
  {
    bookId: 14,
    name: '2 Chronicles',
    chapters: 36,
    movementId: 2,
    summary:
      '2 Chronicles focuses on Judah’s kings and temple worship, closing with a surprising decree allowing exiles to return home.',
  },

  // Movement 3: Exile & Return (33 chapters)
  {
    bookId: 15,
    name: 'Ezra',
    chapters: 10,
    movementId: 3,
    summary:
      'Ezra records the first waves of exiles returning to Jerusalem to rebuild the temple and renew their commitment to Scripture.',
  },
  {
    bookId: 16,
    name: 'Nehemiah',
    chapters: 13,
    movementId: 3,
    summary:
      'A royal cupbearer leaves comfort in Persia to rebuild Jerusalem’s broken walls and restore social justice amid fierce opposition.',
  },
  {
    bookId: 17,
    name: 'Esther',
    chapters: 10,
    movementId: 3,
    summary:
      'Though God’s name is never spoken aloud, Esther shows quiet courage and hidden providence saving a vulnerable people in Persia.',
  },

  // Movement 4: Wisdom & Worship (243 chapters)
  {
    bookId: 18,
    name: 'Job',
    chapters: 42,
    movementId: 4,
    summary:
      'Job wrestles honestly with undeserved suffering, questioning easy clichés until God responds out of the whirlwind.',
  },
  {
    bookId: 19,
    name: 'Psalm',
    chapters: 150,
    movementId: 4,
    summary:
      'Israel’s ancient prayer book gives voice to every human emotion—from radiant joy and gratitude to raw sorrow and doubt.',
  },
  {
    bookId: 20,
    name: 'Proverbs',
    chapters: 31,
    movementId: 4,
    summary:
      'Proverbs gathers short, memorable sayings comparing the path of everyday wisdom with the dead ends of folly and pride.',
  },
  {
    bookId: 21,
    name: 'Ecclesiastes',
    chapters: 12,
    movementId: 4,
    summary:
      'A weathered teacher tests wealth, pleasure, and achievement, concluding that life’s fleeting gifts are best received from God.',
  },
  {
    bookId: 22,
    name: 'Song of Solomon',
    chapters: 8,
    movementId: 4,
    summary:
      'This lyric poetry celebrates the beauty, longing, and delight of committed love within God’s good creation.',
  },

  // Movement 5: Voices of the Prophets (250 chapters)
  {
    bookId: 23,
    name: 'Isaiah',
    chapters: 66,
    movementId: 5,
    summary:
      'Isaiah confronts corruption while painting breathtaking visions of comfort, a suffering servant, and a healed new creation.',
  },
  {
    bookId: 24,
    name: 'Jeremiah',
    chapters: 52,
    movementId: 5,
    summary:
      'Known as the weeping prophet, Jeremiah warns Jerusalem of impending fall while promising a new covenant written on human hearts.',
  },
  {
    bookId: 25,
    name: 'Lamentations',
    chapters: 5,
    movementId: 5,
    summary:
      'Five poetic laments grieve Jerusalem’s ruins while clinging to one quiet anchor: God’s mercies are new every morning.',
  },
  {
    bookId: 26,
    name: 'Ezekiel',
    chapters: 48,
    movementId: 5,
    summary:
      'Writing from Babylon, Ezekiel uses vivid visions—from dry bones to a living river—to show God hasn’t abandoned his people.',
  },
  {
    bookId: 27,
    name: 'Daniel',
    chapters: 12,
    movementId: 5,
    summary:
      'Daniel and his friends stay faithful inside Babylon’s royal court, paired with visions assuring readers that God outlasts empires.',
  },
  {
    bookId: 28,
    name: 'Hosea',
    chapters: 14,
    movementId: 5,
    summary:
      'Through a painful marriage metaphor, Hosea portrays God’s relentless, heartbroken love for a faithless people.',
  },
  {
    bookId: 29,
    name: 'Joel',
    chapters: 3,
    movementId: 5,
    summary:
      'Speaking through a devastating locust plague, Joel calls the nation to repentance and foretells God pouring out his Spirit on all people.',
  },
  {
    bookId: 30,
    name: 'Amos',
    chapters: 9,
    movementId: 5,
    summary:
      'A shepherd from Judah boldly calls out wealthy elites who practice religion while exploiting the poor.',
  },
  {
    bookId: 31,
    name: 'Obadiah',
    chapters: 1,
    movementId: 5,
    summary:
      'This single-chapter prophecy reminds proud nations that cruelty toward neighbors never goes unnoticed by God.',
  },
  {
    bookId: 32,
    name: 'Jonah',
    chapters: 4,
    movementId: 5,
    summary:
      'A reluctant prophet runs from God’s call to Nineveh, exposing how much wider God’s compassion is than our own.',
  },
  {
    bookId: 33,
    name: 'Micah',
    chapters: 7,
    movementId: 5,
    summary:
      'Micah summarizes what God truly asks—act justly, love mercy, walk humbly—and points toward a ruler born in Bethlehem.',
  },
  {
    bookId: 34,
    name: 'Nahum',
    chapters: 3,
    movementId: 5,
    summary:
      'Nahum announces the fall of Assyria’s brutal capital, assuring oppressed people that violence will not rule forever.',
  },
  {
    bookId: 35,
    name: 'Habakkuk',
    chapters: 3,
    movementId: 5,
    summary:
      'Habakkuk voices honest frustration over unchecked injustice and learns to live by steady faith while waiting on God.',
  },
  {
    bookId: 36,
    name: 'Zephaniah',
    chapters: 3,
    movementId: 5,
    summary:
      'Zephaniah moves from stark warning to one of Scripture’s tenderest pictures: God singing with joy over his restored people.',
  },
  {
    bookId: 37,
    name: 'Haggai',
    chapters: 2,
    movementId: 5,
    summary:
      'Returned exiles are urged to stop delaying and rebuild God’s house together, trusting his presence with small beginnings.',
  },
  {
    bookId: 38,
    name: 'Zechariah',
    chapters: 14,
    movementId: 5,
    summary:
      'Through night visions and promises of a humble king riding a donkey, Zechariah renews hope for Jerusalem’s future.',
  },
  {
    bookId: 39,
    name: 'Malachi',
    chapters: 4,
    movementId: 5,
    summary:
      'The final Old Testament book challenges half-hearted worship and promises a coming messenger to prepare the way.',
  },

  // Movement 6: Jesus & The Gospels (89 chapters)
  {
    bookId: 40,
    name: 'Matthew',
    chapters: 28,
    movementId: 6,
    summary:
      'Matthew presents Jesus as Israel’s promised Messiah and teacher, featuring the Sermon on the Mount and parables of God’s Kingdom.',
  },
  {
    bookId: 41,
    name: 'Mark',
    chapters: 16,
    movementId: 6,
    summary:
      'Fast-paced and vivid, Mark shows Jesus serving, healing, and stepping toward the cross as a suffering servant.',
  },
  {
    bookId: 42,
    name: 'Luke',
    chapters: 24,
    movementId: 6,
    summary:
      'Luke writes a careful historical account highlighting Jesus’ compassion for outsiders, the poor, and the overlooked.',
  },
  {
    bookId: 43,
    name: 'John',
    chapters: 21,
    movementId: 6,
    summary:
      'John reflects deeply on seven signs and heartfelt conversations revealing Jesus as the Word made flesh who brings eternal life.',
  },

  // Movement 7: Birth of the Church (149 chapters)
  {
    bookId: 44,
    name: 'Acts',
    chapters: 28,
    movementId: 7,
    summary:
      'Luke’s sequel follows the Holy Spirit empowering ordinary followers to carry the good news from Jerusalem to Rome.',
  },
  {
    bookId: 45,
    name: 'Romans',
    chapters: 16,
    movementId: 7,
    summary:
      'Paul’s masterwork explains how grace reconciles both Jews and Gentiles to God and transforms everyday community life.',
  },
  {
    bookId: 46,
    name: '1 Corinthians',
    chapters: 16,
    movementId: 7,
    summary:
      'Paul counsels a divided, lively church on unity, integrity, spiritual gifts, and the supremacy of love.',
  },
  {
    bookId: 47,
    name: '2 Corinthians',
    chapters: 13,
    movementId: 7,
    summary:
      'Paul opens his heart about weakness, endurance, and generosity, showing how God’s strength shines through fragile vessels.',
  },
  {
    bookId: 48,
    name: 'Galatians',
    chapters: 6,
    movementId: 7,
    summary:
      'Galatians passionately defends freedom in Christ—saved by grace through faith, bearing the gentle fruit of the Spirit.',
  },
  {
    bookId: 49,
    name: 'Ephesians',
    chapters: 6,
    movementId: 7,
    summary:
      'Ephesians celebrates God’s cosmic plan to unite all things in Christ and calls believers to walk in peace and humility.',
  },
  {
    bookId: 50,
    name: 'Philippians',
    chapters: 4,
    movementId: 7,
    summary:
      'Written from prison, Philippians overflows with gratitude, peace that guards anxious minds, and joy in Christ.',
  },
  {
    bookId: 51,
    name: 'Colossians',
    chapters: 4,
    movementId: 7,
    summary:
      'Colossians lifts up Jesus as supreme over all creation and invites believers into a grounded, compassionate daily life.',
  },
  {
    bookId: 52,
    name: '1 Thessalonians',
    chapters: 5,
    movementId: 7,
    summary:
      'Paul encourages a young church enduring pressure, reminding them of hope, steady work, and Christ’s return.',
  },
  {
    bookId: 53,
    name: '2 Thessalonians',
    chapters: 3,
    movementId: 7,
    summary:
      'Paul calms confusion about the end times and urges believers not to grow weary of doing good.',
  },
  {
    bookId: 54,
    name: '1 Timothy',
    chapters: 6,
    movementId: 7,
    summary:
      'Paul guides young pastor Timothy on healthy teaching, prayer, and trustworthy leadership in the local church.',
  },
  {
    bookId: 55,
    name: '2 Timothy',
    chapters: 4,
    movementId: 7,
    summary:
      'Paul’s final letter passes the baton to Timothy with tenderness, courage, and deep confidence in Scripture.',
  },
  {
    bookId: 56,
    name: 'Titus',
    chapters: 3,
    movementId: 7,
    summary:
      'Paul instructs Titus in Crete on how sound grace produces practical kindness and good works in public life.',
  },
  {
    bookId: 57,
    name: 'Philemon',
    chapters: 1,
    movementId: 7,
    summary:
      'In a brief personal letter, Paul appeals to Philemon to welcome back runaway servant Onesimus as a beloved brother.',
  },
  {
    bookId: 58,
    name: 'Hebrews',
    chapters: 13,
    movementId: 7,
    summary:
      'Hebrews shows how Jesus fulfills the temple and sacrifices of old, urging weary readers to keep running with endurance.',
  },
  {
    bookId: 59,
    name: 'James',
    chapters: 5,
    movementId: 7,
    summary:
      'Practical and direct, James reminds followers that real faith shows up in tamed words, patience, and care for neighbors.',
  },
  {
    bookId: 60,
    name: '1 Peter',
    chapters: 5,
    movementId: 7,
    summary:
      'Peter writes to scattered believers facing social pressure, anchoring their identity as God’s cherished household.',
  },
  {
    bookId: 61,
    name: '2 Peter',
    chapters: 3,
    movementId: 7,
    summary:
      'Peter urges readers to keep growing in grace and patience while awaiting God’s promised new heavens and new earth.',
  },
  {
    bookId: 62,
    name: '1 John',
    chapters: 5,
    movementId: 7,
    summary:
      'John writes with warm clarity about walking in the light, knowing God’s love, and loving one another in truth.',
  },
  {
    bookId: 63,
    name: '2 John',
    chapters: 1,
    movementId: 7,
    summary:
      'A brief note encouraging a local congregation to hold truth and everyday love together.',
  },
  {
    bookId: 64,
    name: '3 John',
    chapters: 1,
    movementId: 7,
    summary:
      'John commends Gaius for generous hospitality toward traveling teachers and urges faithfulness to what is good.',
  },
  {
    bookId: 65,
    name: 'Jude',
    chapters: 1,
    movementId: 7,
    summary:
      'Jude warns against distorting grace and closes with one of Scripture’s brightest blessings of God’s keeping power.',
  },

  // Movement 8: New Creation (22 chapters)
  {
    bookId: 66,
    name: 'Revelation',
    chapters: 22,
    movementId: 8,
    summary:
      'Through symbolic visions given to John, Revelation unveils evil’s defeat and God dwelling forever with a healed creation.',
  },
];

export const BIBLE_BOOK_BY_ID: Record<number, BibleBookMeta> = Object.fromEntries(
  BIBLE_BOOKS.map((book) => [book.bookId, book])
);
