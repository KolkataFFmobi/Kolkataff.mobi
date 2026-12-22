'use strict';

// Content/copy module for kolkataff.mobi
// Publishes Kolkata Fatafat (Kolkata FF) result data aggregated from public
// sources. Informational only. Not affiliated with the game's organisers.
// No tips, no predictions, no betting facilitation anywhere in this file.
//
// Style note: visible prose in this file deliberately avoids the plain hyphen
// character (a 2026-07-19 content pass, by request) — compound modifiers are
// written as separate words ("three digit" not "three-digit") instead. Em
// dashes (—) are unaffected and still used for asides, matching house style.
// Routes, CSS, and ids are code, not prose, and keep their hyphens as normal.

// The canonical "also known as" alias list for Kolkata FF — the opening
// sentence of DEFINITIONAL_PARA is hand-written FROM this list, and the
// build's alias-frequency assertion checks each term appears in that sentence
// exactly once (no stuffing). If the sentence changes, keep this in lockstep.
const ENTITY_ALIASES = [
  'Kolkata FF', 'Kolkata Fatafat', 'কলকাতা ফটাফট', 'Kolkata Fatafati',
  'Kolkata Fotafot', 'Calcutta Fatafat', 'KolkataFatafat', 'KFF',
];

const DEFINITIONAL_PARA =
  'Kolkata FF — also written Kolkata Fatafat, কলকাতা ফটাফট, Kolkata Fatafati, Kolkata Fotafot, Calcutta Fatafat, or KolkataFatafat, and commonly abbreviated KFF — is a fast cycle, number based lottery style game played in Kolkata, West Bengal, India. Results are declared in 8 rounds (bazi) every Monday to Saturday, and 4 rounds on Sunday. This page publishes each round\'s Patti and Single number shortly after declaration, aggregated from publicly available sources. We are not affiliated with the game\'s organisers.';

const NON_AFFILIATION =
  'This is an independent, informational resource and is not affiliated with, endorsed by, or connected to the organisers of Kolkata Fatafat. Every result is cross checked against multiple public sources, and any disagreement between them is corrected in favour of the majority.';

const BENGALI_SUMMARY =
  'এই পৃষ্ঠায় আজকের কলকাতা ফটাফট (Kolkata Fatafat) ফলাফল দেখানো হয় — প্রতিটি রাউন্ডের পাত্তি ও সিঙ্গেল সংখ্যা, প্রতিটি ঘোষণার পর হালনাগাদ করা হয়। তথ্য প্রকাশ্য উৎস থেকে সংগ্রহ করা হয়েছে এবং এই সাইট খেলার আয়োজকদের সঙ্গে যুক্ত নয়।';

// Homepage Bengali-language intro section (distinct from BENGALI_SUMMARY
// above): a longer, standalone block with its own heading, positioned after
// the Last 30 Days archive. NOTE: AI-drafted Bengali — grammatically checked,
// but should get a native-speaker read before this is treated as final copy.
const BENGALI_INTRO_H2 = 'কলকাতা ফটাফট রেজাল্ট';
const BENGALI_INTRO_PARA =
  'কলকাতা ফটাফট (Kolkata Fatafat)-এর ফলাফল প্রতিদিন এই পাতায় প্রকাশ করা হয়। সোমবার থেকে শনিবার মোট আটটি বাজির ফলাফল ঘোষিত হয়, আর রবিবার চারটি বাজি চলে। প্রতিটি বাজির নির্ধারিত সময় ভারতীয় প্রমাণ সময় (IST) অনুসারে স্থির, এবং ঘোষণার পরে পাত্তি ও সিঙ্গেল সংখ্যা এখানে যোগ করা হয়। এই পাতা কোনো টিপস বা পূর্বাভাস দেয় না — শুধু ঘোষিত ফলাফল প্রকাশ করা হয়।';

// ---------------------------------------------------------------------------
// Homepage extra prose sections (2026-07-19 content pass), positioned after
// the Last 30 Days section and the Bengali intro, before the Timings table.
// Each is {h2, bodyHtml}. Rendered by build.js's renderHomepage.
// ---------------------------------------------------------------------------
const HOMEPAGE_SECTIONS = [
  {
    id: 'what-is-kolkata-ff',
    h2: 'What is Kolkata FF (Kolkata Fatafat)?',
    bodyHtml:
      '<p>Kolkata FF, also known as Kolkata Fatafat (<span lang="bn">কলকাতা ফটাফট</span>), is a fast cycle, number based lottery style game played in Kolkata, West Bengal, India. The game comes from the Satta Matka tradition that began in the 1950s and 60s, but unlike a daily lottery it declares results many times a day: 8 bazi Monday to Saturday and 4 bazi on Sunday. Each bazi produces one Patti (a three digit number from the standard <a href="/patti-chart/">220 Patti set</a>) and one Single (a digit from 0 to 9). kolkataff.mobi publishes every declared result the moment it is confirmed: today\'s live table above, the last 30 days below it, and a full archive on the <a href="/old-results/">Old Results</a> page.</p>',
  },
  {
    id: 'how-to-read-a-result',
    h2: 'How to read a Kolkata FF result',
    bodyHtml:
      '<p>Every result has two parts. The Patti is the three digit number that is drawn. The Single is the last digit of the Patti\'s digit sum. Example: Patti 368 → 3 + 6 + 8 = 17 → Single 7. That is the entire relationship: if a website shows a Patti and Single that do not follow this rule, one of the two numbers is wrong. Our result tables show the Patti in bold with the Single beside it, plus the time each bazi was declared in IST.</p>',
  },
  {
    id: 'result-timings-summary',
    h2: 'Kolkata Fatafat result timings',
    bodyHtml:
      '<p>Results are declared 8 times a day from about 10:03 to 20:33 IST, roughly 90 minutes apart, Monday to Saturday. On Sundays only 4 bazi run, ending at about 14:33 IST. Declared times can vary by a few minutes, and every result carries the time we published it. The full schedule with all 8 slots is on the <a href="/timings/">Timings</a> page.</p>',
  },
  {
    id: 'why-check-here',
    h2: 'Why check results on kolkataff.mobi',
    bodyHtml:
      '<ul>' +
      '<li><strong>Published fast, then cross checked.</strong> Each round is published as soon as a trusted source declares it, then cross checked against the other sources; if they agree on a different number, ours is corrected automatically to the majority value.</li>' +
      '<li><strong>Fast and light.</strong> The page is built to load in under a second on any phone in West Bengal: no popups, no forced app installs.</li>' +
      '<li><strong>A complete history.</strong> Today, yesterday, the last 30 days on this page, and the full archive by month on the Old Results page.</li>' +
      '<li>kolkataff.mobi does not publish tips, predictions, lucky numbers, or paid guidance of any kind — results and factual information only. Never pay anyone who claims to sell winning numbers; no one can predict a Kolkata FF result.</li>' +
      '</ul>',
  },
];

// ---------------------------------------------------------------------------
// FAQ architecture: FAQ_CORE (8) has FAQPage schema on the homepage; the
// combined FAQ_CORE + FAQ_MORE (14 total) has FAQPage schema on /faq/, which
// is the master list. Every other page's `faq` array (below, on each PAGES
// entry, and OLD_RESULTS_FAQ) is rendered as visible dt/dd text only, with NO
// FAQPage JSON-LD — putting the same schema on every page is a spam pattern;
// the visible text alone still carries the semantic/entity value.
// ---------------------------------------------------------------------------
const FAQ_CORE = [
  {
    q: 'What is Kolkata FF / Kolkata Fatafat?',
    a: 'Kolkata FF (Kolkata Fatafat, কলকাতা ফটাফট) is a fast cycle, number based lottery style game played in Kolkata, West Bengal, India, that comes from the Satta Matka tradition. Results are declared 8 times a day Monday to Saturday and 4 times on Sunday.'
  },
  {
    q: 'What time does the Kolkata FF result come today?',
    a: 'Bazi 1 is declared at about 10:03 IST and the last bazi at about 20:33 IST on weekdays, roughly every 90 minutes. On Sundays the day ends after Bazi 4, at about 14:33 IST. Exact times can vary by a few minutes, and each result on this site carries the time we published it, which is normally within minutes of the declaration.'
  },
  {
    q: 'How is the Kolkata FF Single calculated from the Patti?',
    a: 'The Single is the last digit of the Patti\'s digit sum. For example, Patti 368: 3 + 6 + 8 = 17, so the Single is 7.'
  },
  {
    q: 'How many bazi are played on Sunday?',
    a: 'Four. Bazi 5 through 8 do not run on Sundays, which is why those rows show "No draw on Sundays / রবিবার বন্ধ" in our table.'
  },
  {
    q: 'Where can I see old Kolkata FF results?',
    a: 'The Old Results page holds a full archive of every day on record, organised by month, with a date search to jump straight to any day. The homepage always shows the last 30 days.'
  },
  {
    q: 'Does kolkataff.mobi give tips or lucky numbers?',
    a: 'No. kolkataff.mobi does not publish tips, predictions, lucky numbers, or paid guidance of any kind — results and factual information only. Never pay anyone who claims to sell winning numbers; no one can predict a Kolkata FF result.'
  },
  {
    q: 'Is Kolkata FF the same as Bombay Fatafat, Delhi Fatafat, or Nasik Fatafat?',
    a: 'No. Those are separately operated games in other cities that copy the Fatafat format. This website covers Kolkata FF only.'
  },
  {
    q: 'Is this the official Kolkata FF website?',
    a: 'No official website exists. kolkataff.mobi is an independent informational site and is not affiliated with the game\'s operators, any lottery body, or the Government of West Bengal. Visitors must be 18+.'
  },
];

const FAQ_MORE = [
  {
    q: 'কলকাতা ফটাফট রেজাল্ট কখন আসে?',
    a: 'সোম থেকে শনিবার দিনে ৮টি বাজির রেজাল্ট হয় — প্রথম বাজি সকাল ~১০:০৩, শেষ বাজি রাত ~৮:৩৩ (IST)। রবিবার মাত্র ৪টি বাজি হয়, শেষ হয় দুপুর ~২:৩৩ এ। প্রতিটি রেজাল্টের পাশে ঘোষণার সময় দেওয়া থাকে।',
    lang: 'bn'
  },
  {
    q: 'এই ওয়েবসাইটে কি টিপস পাওয়া যায়?',
    a: 'না। kolkataff.mobi শুধুমাত্র রেজাল্ট ও তথ্য প্রকাশ করে — কোনো টিপস, ভবিষ্যদ্বাণী বা পেইড নম্বর এখানে নেই। যারা নিশ্চিত নম্বর বিক্রি করে তারা প্রতারক — কাউকে টাকা দেবেন না।',
    lang: 'bn'
  },
  {
    q: 'How do you verify results before publishing?',
    a: 'Every result is checked against multiple independent public sources. If sources disagree, we publish the number confirmed by the majority and verify it again against additional sources the next day, correcting the archive if needed.'
  },
  {
    q: 'Why does your site sometimes show a result a minute later than another site?',
    a: 'Because we wait for confirmation instead of guessing early. A result on kolkataff.mobi is a verified result; we would rather be sixty seconds later than ever be wrong.'
  },
  {
    q: 'What happened to the old content on this domain?',
    a: 'kolkataff.mobi changed ownership in 2026 and was rebuilt from scratch as a results only archive. The previous site\'s guidance content is gone permanently and none of its services are connected to us.'
  },
  {
    q: 'How can I report a wrong result?',
    a: 'Use the Contact page. Corrections are our top priority; verified fixes are applied to the live table and the archive, usually within hours.'
  },
];

// Old Results (/old-results/) intro paragraph + visible-only FAQ. The real
// archive already covers every day on record via month pagination (not a
// rolling 45 day window), so this copy is written to match that, not the
// shorter window some drafts assume.
const OLD_RESULTS_INTRO =
  'This page archives every Kolkata FF result on record, newest first, organised by month, with the full Patti and Single for every declared bazi in the same checked form they were published on result day. Use the date search or the month buttons to jump straight to a date. Sundays show 4 bazi; official off days are marked "Game Off."';

// Rendered as RAW html (not esc()'d) directly after OLD_RESULTS_INTRO — kept
// separate because the intro string itself is escaped at its call sites, so
// markup must never be embedded in it.
const OLD_RESULTS_LINKS =
  '<p>For the rounds declared today, see the <a href="/">Kolkata Fatafat result today</a>. To check which Single any Patti in this archive produces, use the <a href="/patti-chart/">Kolkata FF Patti chart</a>, and for the time each bazi is declared see the <a href="/timings/">Kolkata FF bazi time table</a>.</p>';

const OLD_RESULTS_FAQ = [
  {
    q: 'How far back do these results go?',
    a: 'Every day on record, starting from the first day this archive was published, organised month by month; use the month buttons or the date search to jump to any period.'
  },
  {
    q: 'Why do some dates show only 4 results?',
    a: 'Those are Sundays. Kolkata FF runs 4 bazi on Sunday instead of 8.'
  },
  {
    q: 'Why does a date say "Game Off"?',
    a: 'The game did not run that day, for example on public holidays or occasional suspensions. We mark it rather than leaving a gap.'
  },
  {
    q: 'Can I check a specific date quickly?',
    a: 'Yes. Use the date box at the top of this page and press Go; the page jumps directly to that day\'s table.'
  },
  {
    q: 'Are old results ever corrected?',
    a: 'Rarely, yes. If public sources disagreed on result day, we publish the number confirmed by the majority and verify it again against additional sources the next day; any correction is applied to this archive too.'
  },
];

const SAME_AS_PROFILES = [];

const PAGES = {
  'how-to-play': {
    title: 'How to Play Kolkata FF – Rules, Patti & Single Explained',
    description: 'How Kolkata Fatafat works: each bazi draws one Patti from the 220 Patti set; the Single is the last digit of its digit sum. Rules, bet types, odds logic and 18+ risk facts.',
    h1: 'How Kolkata FF Works – Rules, Format, and Results',
    bodyHtml: `<section aria-labelledby="page-title">
<p>Kolkata Fatafat is a number guessing game rooted in the Satta Matka tradition. Each round, called a bazi, draws one Patti, a three digit number from the <a href="/patti-chart/">220 Patti set</a>, and that Patti determines one Single: the last digit of its digit sum (368 &rarr; 17 &rarr; 7). Players, through local agents in and around Kolkata, West Bengal, back either a Single (0 to 9) or a specific Patti before a bazi is declared; a matching number wins at odds that vary by bet type, with Singles paying the least and Triple Pattis paying the most, because they are the hardest to hit. The game runs 8 bazi Monday to Saturday and 4 on Sunday, at the times listed on the <a href="/timings/">Kolkata FF timings</a> page.</p>
<p>This page explains the format so results make sense. It is not a guide to placing bets. kolkataff.mobi does not publish tips, predictions, lucky numbers, or paid guidance of any kind &mdash; results and factual information only. Participation involves real financial risk, is restricted to adults 18+, and its legality varies by state in India, so check your local laws. Play, if you play, only what you can afford to lose, and never borrow to bet.</p>
<h2 id="what-is-a-bazi">What is a bazi in Kolkata FF?</h2>
<p>A bazi is one round of Kolkata Fatafat. Each bazi produces exactly one Patti and one Single, declared at its own scheduled time. There are 8 bazi from Monday to Saturday and 4 bazi on Sunday, so a full week contains 52 declared rounds. Every result on this site is recorded against the bazi number it belongs to.</p>
<h2 id="what-is-a-patti">What is a Patti in Kolkata Fatafat?</h2>
<p>A Patti is the three digit number a bazi draws, always taken from the fixed set of 220 combinations listed on the <a href="/patti-chart/">Kolkata FF Patti chart</a>. A Patti belongs to one of three classes: Single Patti (all three digits different, such as 368), Double Patti (one digit repeated, such as 448), and Triple Patti (all three digits identical, such as 555, of which only ten exist).</p>
<h2 id="what-is-a-single">What is a Single in Kolkata FF?</h2>
<p>A Single is the one digit value, from 0 to 9, that every Patti produces. It is shown directly beneath the Patti in each result, and it is derived by arithmetic rather than drawn separately.</p>
<h2 id="how-single-is-calculated">How is the Single calculated from the Patti?</h2>
<p>The Single is the last digit of the sum of the Patti's three digits. Add the digits together, then take the final digit of that total. For the Patti 368: 3 + 6 + 8 = 17, and the last digit of 17 is 7, so the Single is 7. This rule never varies, which means any published Patti and Single pair can be checked against it, and a pair that fails the check is a misprint somewhere.</p>
<p class="notice">${NON_AFFILIATION}</p>
</section>`,
    faq: [
      { q: 'How does a Kolkata FF round work?', a: 'Each bazi draws a three digit Patti; the Single is the last digit of the Patti\'s digit sum. Results are declared roughly every 90 minutes, 8 times a day Monday to Saturday and 4 times on Sunday.' },
      { q: 'What can be backed in a bazi?', a: 'A Single digit (0 to 9) or a specific Patti. Rarer outcomes pay higher odds; Triple Pattis, like 555, are the rarest of the 220 Patti set.' },
      { q: 'Is Kolkata FF a game of skill?', a: 'No. Draws are independent random events; no method, pattern, or paid service can predict them. Never pay anyone who claims to sell winning numbers; no one can predict a Kolkata FF result.' },
      { q: 'Who can play?', a: 'Adults 18 and over, where local law permits. The game\'s legality varies by Indian state, so verify your local laws first.' },
      { q: 'Is Kolkata FF legal?', a: 'It operates in a legal grey area; India\'s gambling laws are specific to each state. This website publishes results for information only and does not organise or promote the game.' },
      { q: 'Where do I check results after a bazi?', a: 'The kolkataff.mobi homepage updates within a minute of confirmation, with the last 30 days below today\'s table and the full archive under Old Results.' },
    ]
  },

  'patti-chart': {
    title: 'Kolkata FF Patti Chart – 220 Patti List with Single Digit',
    description: 'The 220 Patti of Kolkata Fatafat grouped by Single: Single, Double and Triple Patti explained, with the rule — Single is the last digit of the Patti\'s digit sum (368 → 17 → 7).',
    h1: 'Kolkata FF Patti Chart – The 220 Patti Explained',
    bodyHtml: `<section aria-labelledby="page-title">
<p>Every Kolkata Fatafat result draws its Patti from a fixed set of 220 three digit combinations. The set has three classes: Single Patti, where all three digits are different (for example 368); Double Patti, where exactly one digit repeats (for example 448); and Triple Patti, where all three digits are identical (000, 111, and so on through 999, only ten in total). The Single shown under any Patti is always the last digit of its digit sum: 368 &rarr; 3 + 6 + 8 = 17 &rarr; 7. The reference table below groups every Patti under the Single it produces.</p>
<p>To see the Patti and Single actually declared in each round, open the <a href="/">Kolkata Fatafat result today</a> page, or browse every earlier day in the <a href="/old-results/">Kolkata Fatafat old results</a> archive. For a fuller explanation of how a bazi produces its Patti and Single, read <a href="/how-to-play/">how Kolkata FF works</a>.</p>
</section>`,
    faq: [
      { q: 'What does "Patti" mean in Kolkata FF?', a: 'The Patti is the three digit number a bazi draws, taken from the standard 220 Patti set.' },
      { q: 'What is the difference between Single, Double and Triple Patti?', a: 'Single Patti has three different digits; Double Patti repeats one digit; Triple Patti repeats all three. Triple Pattis are the rarest, with only ten in the whole set.' },
      { q: 'How is the Single digit worked out from a Patti?', a: 'It is the last digit of the Patti\'s digit sum. Example: 368 gives 17, so the Single is 7.' },
      { q: 'Why are there exactly 220 Pattis?', a: 'That is the count of unique three digit combinations when digit order does not matter, using the digits 0 to 9 taken three at a time with repetition allowed.' },
      { q: 'Which Pattis map to which Single?', a: 'The table on this page lists all 220, grouped by their Single, 0 through 9.' },
      { q: 'Does a Patti that has not appeared recently become "due"?', a: 'No. Every bazi is an independent draw; frequency history is a record, not a forecast.' },
    ]
  },

  'timings': {
    title: 'Kolkata FF Timings – Fatafat Bazi Time Table Today (IST)',
    description: 'Kolkata Fatafat result timings: 8 bazi from ~10:03 to ~20:33 IST Monday–Saturday, every 90 minutes. Sunday only Bazi 1–4, ending ~14:33. Observed times shown with every result.',
    h1: 'Kolkata FF Bazi Time Table (IST)',
    bodyHtml: `<section aria-labelledby="page-title">
<p>Kolkata Fatafat declares results 8 times a day, Monday to Saturday, roughly every 90 minutes. The observed schedule is Bazi 1 at about 10:03, Bazi 2 at about 11:33, Bazi 3 at about 13:03, Bazi 4 at about 14:33, Bazi 5 at about 16:03, Bazi 6 at about 17:33, Bazi 7 at about 19:03, and Bazi 8 at about 20:33, all times IST and approximate, since declarations can shift by a few minutes. On Sundays only Bazi 1 through 4 run, ending at about 14:33 IST. Our <a href="/">homepage countdown</a> always shows the next expected bazi, and every published result carries the time we published it.</p>
<p>Once a round is declared at its scheduled time, its numbers appear on the <a href="/">Kolkata Fatafat result today</a> page within minutes, and the finished day joins the <a href="/old-results/">Kolkata Fatafat old results</a> archive. To understand what the Patti and Single in each declaration mean, read <a href="/how-to-play/">how Kolkata FF works</a>.</p>
</section>`,
    faq: [
      { q: 'What time is the first Kolkata FF result today?', a: 'Bazi 1 is declared at about 10:03 IST every day the game runs.' },
      { q: 'What time is the last result?', a: 'At about 20:33 IST Monday to Saturday. On Sundays the last result is Bazi 4, at about 14:33 IST.' },
      { q: 'Are these timings exact?', a: 'No, they are the observed pattern. Declarations can vary by a few minutes, which is why we publish the actual time next to every result.' },
      { q: 'Why is there no result right now?', a: 'Either the next bazi has not been declared yet (check the countdown on the homepage), it is a Sunday afternoon after Bazi 4, or the game is off today.' },
      { q: 'Do timings change on holidays?', a: 'On some public holidays the game does not run at all; those days appear as "Game Off" in the archive.' },
      { q: 'What is the gap between two bazi?', a: 'About 90 minutes, which is what gives the game its fast, "Fatafat" character.' },
    ]
  },

  'about': {
    title: 'About kolkataff.mobi – Verified Kolkata FF Results',
    description: 'kolkataff.mobi is an independent Kolkata Fatafat results archive: every bazi checked against multiple sources before publication. Results and facts only — nothing sold.',
    h1: 'About kolkataff.mobi',
    bodyHtml: `<section aria-labelledby="page-title">
<h2>About kolkataff.mobi</h2>
<p>kolkataff.mobi is an independent archive of Kolkata FF (Kolkata Fatafat) results, rebuilt from the ground up in 2026 with one job: publish every declared result fast, keep it accurate, and keep the site light enough to load instantly on any phone in West Bengal.</p>
<h2>Our method</h2>
<p>Each bazi result is captured as it is declared and checked against multiple independent public sources before it appears here. When sources conflict, we publish the number confirmed by the majority, flag the date internally, and verify it again the next day. The same verified numbers flow to the homepage, the 30 day table, and the <a href="/old-results/">Old Results</a> archive, so the site never contradicts itself.</p>
<h2>What we do not do</h2>
<p>kolkataff.mobi does not publish tips, predictions, lucky numbers, or paid guidance of any kind &mdash; results and factual information only. We run no WhatsApp groups, sell no memberships, and take no money from visitors. Never pay anyone who claims to sell winning numbers; no one can predict a Kolkata FF result.</p>
<h2>Independence</h2>
<p>We are not affiliated with the game's operators, any lottery body, or the Government of West Bengal. Kolkata FF is a privately run game; no official website exists, including this one.</p>
<p class="notice">${NON_AFFILIATION}</p>
</section>`,
    faq: [
      { q: 'Who runs kolkataff.mobi?', a: 'An independent publisher. We are not the game\'s operators and have no connection to them.' },
      { q: 'Where do your results come from?', a: 'From three public sources cross checked against each other; the time we published it, and which sources reported it, are recorded with each result.' },
      { q: 'Is this the same site that was on this domain before?', a: 'No. The domain changed ownership in 2026 and everything was rebuilt; the old site\'s content and services no longer exist.' },
      { q: 'How do you make money?', a: 'The site may show advertising. We never charge visitors and never sell numbers or guidance.' },
      { q: 'How can I reach you?', a: 'Through the Contact page; corrections to results get the fastest response.' },
    ]
  },

  'contact': {
    title: 'Contact kolkataff.mobi – Report a Kolkata FF Result Error',
    description: 'Contact the kolkataff.mobi team. Result corrections answered first — send the date and bazi number and we verify again against multiple sources within hours.',
    h1: 'Contact kolkataff.mobi',
    bodyHtml: `<section aria-labelledby="page-title">
<p>This is an informational website with no contact forms and no telephone number. The only way to reach us is by email: <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a>. We read everything, and result corrections get answered first, usually within hours.</p>
<p><strong>What to write to us about:</strong> a result you believe is wrong (tell us the date and bazi number so we can verify it again against our sources and correct the archive if needed); a page that does not load or display properly on your phone; feedback on the archive or timings; press and business enquiries.</p>
<p><strong>What we cannot help with:</strong> number requests or guidance of any kind (kolkataff.mobi does not publish tips, predictions, lucky numbers, or paid guidance of any kind &mdash; results and factual information only), disputes with agents or operators (we are not affiliated with them), and account issues on other websites.</p>
<p>Before writing in about a number, it is worth checking the <a href="/">Kolkata Fatafat result today</a> page, since each round appears there within minutes of being declared, and the <a href="/old-results/">Kolkata Fatafat old results</a> archive for any earlier date.</p>
</section>`,
    faq: [
      { q: 'How do I report a wrong result?', a: 'Email the date, bazi number, and the value you saw elsewhere. We verify it again against multiple sources and correct both the live table and the archive if the report checks out.' },
      { q: 'How fast do you reply?', a: 'Corrections: usually within hours. Everything else: within a few days.' },
      { q: 'Can you send me results on WhatsApp?', a: 'No. We run no WhatsApp or Telegram groups; anyone using this site\'s name on messaging apps is impersonating us.' },
      { q: 'Can I advertise on kolkataff.mobi?', a: 'Business enquiries by email are welcome; guidance selling services will be refused.' },
      { q: 'Do you have social media?', a: 'Not yet. If official profiles are added in future, links will appear in the site footer; any other account using our name is not us.' },
    ]
  },

  'disclaimer': {
    title: 'Disclaimer – Independent Kolkata FF Results | kolkataff.mobi',
    description: 'kolkataff.mobi is not affiliated with Kolkata Fatafat operators or any authority. Results published for information only — no tips, no predictions, 18+ audience.',
    h1: 'Disclaimer',
    bodyHtml: `<section aria-labelledby="page-title">
<p>kolkataff.mobi is an independent informational website. We are <strong>not</strong> affiliated with, authorised by, or connected to the operators of Kolkata FF (Kolkata Fatafat), any lottery organisation, or the Government of West Bengal. No official Kolkata FF website exists.</p>
<h2>On the game</h2>
<p>Kolkata Fatafat is a privately run, number based game played in Kolkata, West Bengal. It involves real financial risk, is restricted to adults 18+, and its legality varies by Indian state. We publish its results for information only; nothing here is an invitation, encouragement, or facility to gamble.</p>
<h2>On accuracy</h2>
<p>Results are cross checked against multiple public sources and corrected automatically when those sources agree on a different number, but momentary errors are possible; the declared result at the point of play, as recorded by the game's operators, always prevails over any website.</p>
<h2>On guidance</h2>
<p>kolkataff.mobi does not publish tips, predictions, lucky numbers, or paid guidance of any kind &mdash; results and factual information only. Never pay anyone who claims to sell winning numbers; no one can predict a Kolkata FF result. Anyone selling guaranteed numbers under this site's name is committing fraud.</p>
<h2>If gambling is affecting you</h2>
<p>Set strict limits, never borrow to play, and talk to someone you trust if play stops feeling like entertainment. Help exists; speak to a counsellor or a trusted family member early.</p>
<p>Everything this disclaimer covers applies to the <a href="/">Kolkata Fatafat result today</a> page, the <a href="/old-results/">Kolkata Fatafat old results</a> archive, and the <a href="/patti-chart/">Kolkata FF Patti chart</a> alike.</p>
<p class="notice">${NON_AFFILIATION}</p>
</section>`,
    faq: [
      { q: 'Is this website connected to the game\'s operators?', a: 'No. We are an independent publisher of results with no ties to operators, agents, or any government body.' },
      { q: 'Do results here decide winners?', a: 'No. The operators\' declared result at the point of play prevails. Our tables are a verified record for reference.' },
      { q: 'Do you encourage playing Kolkata FF?', a: 'No. We document a game that exists; participation is an adult\'s own choice under their local laws.' },
      { q: 'Someone on WhatsApp claims to be kolkataff.mobi and sells numbers, is that you?', a: 'No. We run no messaging groups and sell nothing. That is impersonation and fraud.' },
      { q: 'What should I do if playing is becoming a problem?', a: 'Stop, set hard limits, and speak to someone you trust or a professional counsellor. No game is worth your financial or mental health.' },
    ]
  },

  'terms': {
    title: 'Terms of Service – kolkataff.mobi',
    description: 'Terms for using kolkataff.mobi: independent informational Kolkata FF results archive, 18+ audience, informational use only, no affiliation with game operators.',
    h1: 'Terms of Service',
    bodyHtml: `<section aria-labelledby="page-title">
<p class="muted"><em>Last updated: 19 July 2026</em></p>
<h2>What this site is</h2>
<p>kolkataff.mobi publishes Kolkata FF (Kolkata Fatafat) results and related factual information. It is an independent informational service, not affiliated with the game's operators, any lottery body, or the Government of West Bengal.</p>
<h2>Informational use only</h2>
<p>Results are cross checked against multiple public sources and corrected when a disagreement is found, but we cannot guarantee they are free of errors at every moment. Content here is provided as is for information; any decision you make based on it is your own responsibility. kolkataff.mobi does not publish tips, predictions, lucky numbers, or paid guidance of any kind &mdash; results and factual information only.</p>
<h2>Age and law</h2>
<p>The site is intended for adults 18+. Games of this kind involve financial risk, and their legality varies by Indian state; you are responsible for complying with the laws that apply to you.</p>
<h2>Acceptable use</h2>
<p>Do not scrape this site at abusive rates, misrepresent its content as your own, or impersonate kolkataff.mobi on messaging platforms or social media.</p>
<h2>Intellectual property</h2>
<p>Page design, text, and the compiled archive are copyright kolkataff.mobi. Individual game results are facts and are not owned by anyone; our verified compilation and presentation are ours.</p>
<h2>Liability</h2>
<p>To the fullest extent permitted by law, we accept no liability for losses arising from use of this site, including gaming losses, decisions based on published results, or downtime.</p>
<h2>Changes</h2>
<p>Terms may be updated; the date on this page reflects the current version. Continued use of the site after a change means you accept the updated terms.</p>
<p>These terms cover everything published here, including the <a href="/">Kolkata Fatafat result today</a> page and the <a href="/old-results/">Kolkata Fatafat old results</a> archive.</p>
</section>`,
    faq: [
      { q: 'Is kolkataff.mobi the official Kolkata FF site?', a: 'No official site exists; we are an independent informational archive.' },
      { q: 'Can I rely on results here for money decisions?', a: 'Results are checked against multiple sources, but use them at your own responsibility.' },
      { q: 'Can I republish your tables?', a: 'Individual results are facts; our compiled tables and text are copyrighted. Link to us rather than copying pages.' },
      { q: 'What is the minimum age to use this site?', a: '18. The subject matter concerns a game restricted to adults.' },
      { q: 'Where do I ask a legal or press question?', a: 'Via the Contact page; mark it press or legal and it will be routed accordingly.' },
    ]
  },

  'privacy': {
    title: 'Privacy Policy – kolkataff.mobi',
    description: 'What kolkataff.mobi collects and why: no accounts, no personal profiles — Google Analytics 4 aggregate stats and standard server logs only. Your choices explained.',
    h1: 'Privacy Policy',
    bodyHtml: `<section aria-labelledby="page-title">
<p class="muted"><em>Last updated: 19 July 2026</em></p>
<h2>What we collect</h2>
<p>kolkataff.mobi does not require accounts, names, or phone numbers. Two categories of data exist. Analytics: we use Google Analytics 4 to understand aggregate traffic, such as pages viewed, approximate location at city level, and device type; GA4 sets cookies and collects your IP address in a truncated or anonymised form under Google's own policies. Server logs: our hosting provider, Cloudflare, records standard request logs (IP address, user agent, and timestamp) for security and performance.</p>
<h2>What we do with it</h2>
<p>Aggregate statistics only: which pages are read, how fast they load, and where visitors come from at a regional level. We do not build individual profiles, and we never sell or share personal data with third parties beyond the processors named above.</p>
<h2>Advertising</h2>
<p>If advertising appears on this site, the ad network may use its own cookies subject to its own policy; this page will be updated to name any network before it goes live.</p>
<h2>Your choices</h2>
<p>You can block cookies in your browser, and the site works fully without them. To exercise data rights such as access or deletion under applicable law, contact us via the <a href="/contact/">Contact page</a>.</p>
<h2>Children</h2>
<p>This site is intended for adults 18+ and we do not knowingly collect data from minors.</p>
</section>`,
    faq: [
      { q: 'Do I need an account to use this site?', a: 'No. There is nothing to sign up for, and we never ask for your name or number.' },
      { q: 'What cookies does kolkataff.mobi set?', a: 'Google Analytics 4 cookies for aggregate traffic measurement, plus any strictly necessary cookies from our host. Details are on the Cookies page.' },
      { q: 'Do you sell my data?', a: 'No. Aggregate analytics only; no personal data is sold or shared beyond the processors named in this policy.' },
      { q: 'Can I use the site with cookies blocked?', a: 'Yes, fully. Results, archives, and charts all work without cookies.' },
      { q: 'How do I request deletion of my data?', a: 'Email us via the Contact page; we will handle requests under applicable law.' },
    ]
  },

  'cookies': {
    title: 'Cookie Policy – kolkataff.mobi',
    description: 'Cookies on kolkataff.mobi: Google Analytics (_ga) for aggregate traffic and Cloudflare security items only. No ad cookies today; the site works fully with cookies blocked.',
    h1: 'Cookie Policy',
    bodyHtml: `<section aria-labelledby="page-title">
<p class="muted"><em>Last updated: 19 July 2026</em></p>
<h2>Cookies we use now</h2>
<p>kolkataff.mobi uses two kinds of cookies. Analytics cookies are set by Google Analytics 4, with names starting "ga", to measure aggregate traffic such as pages viewed, approximate region, and device type; they expire on Google's own schedule, up to two years, and can be blocked without affecting the site. Strictly necessary items may be set by our host, Cloudflare, to protect the site from abuse.</p>
<h2>Future advertising cookies</h2>
<p>We set no advertising cookies today. If an ad network is added, this page will name it and its cookies before they go live.</p>
<h2>Controlling cookies</h2>
<p>Manage or delete cookies any time in your browser settings; every feature of this site works with cookies disabled, including the <a href="/">Kolkata Fatafat result today</a> table and the <a href="/old-results/">Kolkata Fatafat old results</a> archive.</p>
</section>`,
    faq: [
      { q: 'Which cookies does this site set?', a: 'Google Analytics cookies for aggregate stats, and any security cookies from Cloudflare. Nothing else today.' },
      { q: 'Can I refuse cookies?', a: 'Yes. Block them in your browser; the site works fully without them.' },
      { q: 'Do cookies contain my personal details?', a: 'No. Analytics cookies hold random identifiers, not your name or contact details.' },
      { q: 'Will advertising add cookies later?', a: 'If an ad network is added, this page will be updated first to name the network and its cookies.' },
      { q: 'How long do cookies last?', a: 'Google Analytics cookies can persist up to two years unless you delete them earlier in your browser.' },
    ]
  },

  // ---------------------------------------------------------------------------
  // /scam-help/ hub + 10 nested pages. Each page body already contains:
  //   <section aria-labelledby="page-title">
  //     <figure class="sh-hero">...picture...</figure>  (lazy except hub)
  //     ... body ...
  //     <aside class="sh-author">...kolkataff.mobi author box...</aside>
  //     <p class="sh-disclaimer">...independence disclaimer...</p>
  //   </section>
  // Hero image assets ship from public/scam-help/ (recursive copyPublic).
  // Generated from drafts + internal-links file 2026-12-22.
  // ---------------------------------------------------------------------------
  'scam-help': {
    title: "Scam Help India: What to Do If You've Been Targeted",
    description: "Lost money, shared an OTP or got a strange message? Find the next step for your case, and where to report it in India.",
    h1: "Scam help: what to do now",
    bodyHtml: `<section aria-labelledby="page-title">
<figure class="sh-hero"><picture><source srcset="/scam-help/scam-help-india.svg" type="image/svg+xml"><img src="/scam-help/scam-help-india.png" width="1600" height="900" alt="Scam help India — illustrated hero showing a shield and arrow guiding readers to the right next step" loading="eager" fetchpriority="high"></picture></figure>
<p class="sh-lede">If you were just scammed online in India, do three things, in this order: <strong>call 1930</strong> (the national cyber crime helpline), <strong>file a complaint at <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a></strong>, and <strong>tell your bank or payment app</strong>. The faster you act, the better the chance a transfer can be held before it is withdrawn at the other end.</p><h2 id="start-by-what-happened">Start by what happened</h2><ul class="sh-triage"><li><strong>I lost money.</strong> Call your bank and 1930, then <a href="/scam-help/report-cyber-fraud/">file a cyber fraud complaint</a>. For UPI losses, the <a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI fraud complaint guide</a> has the deadlines and refund rules.</li><li><strong>I shared an OTP, PIN or code.</strong> Tell your bank at once if it was a bank or UPI code. For WhatsApp, follow the <a href="/scam-help/whatsapp-scams/verification-code-scam/">verification code scam guide</a>.</li><li><strong>I only got a suspicious message or call.</strong> Do not reply, do not pay, and report it to <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a> within 30 days. Then block the number.</li></ul><h2 id="all-guides">All scam help guides</h2><p>Every guide in this section, newest first. Open the one that matches your case.</p><ul class="sh-cards"><li class="sh-card"><a class="sh-card-link" href="/scam-help/report-cyber-fraud/"><picture><source srcset="/scam-help/how-to-report-cyber-fraud.svg" type="image/svg+xml"><img src="/scam-help/how-to-report-cyber-fraud.png" width="1600" height="900" alt="" loading="lazy"></picture><div class="sh-card-body"><h3 class="sh-card-title">How to report cyber fraud in India</h3><p class="sh-card-intent">Call 1930, file at cybercrime.gov.in, tell your bank. Exact steps.</p></div></a></li><li class="sh-card"><a class="sh-card-link" href="/scam-help/report-cyber-fraud/cyber-crime-helpline-1930/"><picture><source srcset="/scam-help/cyber-crime-helpline-number-1930.svg" type="image/svg+xml"><img src="/scam-help/cyber-crime-helpline-number-1930.png" width="1600" height="900" alt="" loading="lazy"></picture><div class="sh-card-body"><h3 class="sh-card-title">Cyber crime helpline 1930</h3><p class="sh-card-intent">What 1930 is for, what to have ready, and what happens next.</p></div></a></li><li class="sh-card"><a class="sh-card-link" href="/scam-help/report-cyber-fraud/upi-fraud-complaint/"><picture><source srcset="/scam-help/upi-fraud-complaint.svg" type="image/svg+xml"><img src="/scam-help/upi-fraud-complaint.png" width="1600" height="900" alt="" loading="lazy"></picture><div class="sh-card-body"><h3 class="sh-card-title">UPI fraud complaint: deadlines and refund rules</h3><p class="sh-card-intent">Deadlines, refund rules, RBI Ombudsman, and a complaint letter.</p></div></a></li><li class="sh-card"><a class="sh-card-link" href="/scam-help/report-cyber-fraud/west-bengal-cyber-crime/"><picture><source srcset="/scam-help/west-bengal-cyber-crime.svg" type="image/svg+xml"><img src="/scam-help/west-bengal-cyber-crime.png" width="1600" height="900" alt="" loading="lazy"></picture><div class="sh-card-body"><h3 class="sh-card-title">Report cyber crime in West Bengal</h3><p class="sh-card-intent">State-level reporting for readers in West Bengal and Kolkata.</p></div></a></li><li class="sh-card"><a class="sh-card-link" href="/scam-help/whatsapp-scams/"><picture><source srcset="/scam-help/whatsapp-scams.svg" type="image/svg+xml"><img src="/scam-help/whatsapp-scams.png" width="1600" height="900" alt="" loading="lazy"></picture><div class="sh-card-body"><h3 class="sh-card-title">WhatsApp scams: how to spot them</h3><p class="sh-card-intent">Common types, warning signs, how to block, how to report.</p></div></a></li><li class="sh-card"><a class="sh-card-link" href="/scam-help/whatsapp-scams/verification-code-scam/"><picture><source srcset="/scam-help/whatsapp-verification-code-scam.svg" type="image/svg+xml"><img src="/scam-help/whatsapp-verification-code-scam.png" width="1600" height="900" alt="" loading="lazy"></picture><div class="sh-card-body"><h3 class="sh-card-title">WhatsApp verification code scam</h3><p class="sh-card-intent">Don't share the code. If you already did, here's how to recover.</p></div></a></li><li class="sh-card"><a class="sh-card-link" href="/scam-help/telegram-scams/"><picture><source srcset="/scam-help/telegram-scams.svg" type="image/svg+xml"><img src="/scam-help/telegram-scams.png" width="1600" height="900" alt="" loading="lazy"></picture><div class="sh-card-body"><h3 class="sh-card-title">Telegram scams: what to watch for</h3><p class="sh-card-intent">Common Telegram scam patterns and how to check a contact.</p></div></a></li><li class="sh-card"><a class="sh-card-link" href="/scam-help/telegram-scams/task-scam/"><picture><source srcset="/scam-help/telegram-task-scam.svg" type="image/svg+xml"><img src="/scam-help/telegram-task-scam.png" width="1600" height="900" alt="" loading="lazy"></picture><div class="sh-card-body"><h3 class="sh-card-title">Telegram task scam: stop paying</h3><p class="sh-card-intent">How task-and-prepay scams work, and the proof to keep.</p></div></a></li><li class="sh-card"><a class="sh-card-link" href="/scam-help/olx-qr-code-scam/"><picture><source srcset="/scam-help/olx-qr-code-scam.svg" type="image/svg+xml"><img src="/scam-help/olx-qr-code-scam.png" width="1600" height="900" alt="" loading="lazy"></picture><div class="sh-card-body"><h3 class="sh-card-title">OLX QR code scam</h3><p class="sh-card-intent">Why you never scan a QR to receive money, plus warning signs.</p></div></a></li><li class="sh-card"><a class="sh-card-link" href="/scam-help/about/"><picture><source srcset="/scam-help/about-scam-help-guides.svg" type="image/svg+xml"><img src="/scam-help/about-scam-help-guides.png" width="1600" height="900" alt="" loading="lazy"></picture><div class="sh-card-body"><h3 class="sh-card-title">About these guides</h3><p class="sh-card-intent">Who writes these guides, how we check facts, and what we do not cover.</p></div></a></li></ul><h2 id="where-to-report">Where to report online fraud in India</h2><ul><li><strong>1930</strong> &mdash; national cyber crime helpline (call from the affected number).</li><li><strong><a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a></strong> &mdash; the Ministry of Home Affairs online portal for filing a formal complaint. Full walkthrough on the <a href="/scam-help/report-cyber-fraud/">report cyber fraud</a> page.</li><li><strong><a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a></strong> &mdash; report suspected fraud calls, SMS and WhatsApp messages (even if you did not lose money).</li><li><strong>Your bank's fraud line</strong> &mdash; printed on the back of your debit or credit card, and on the bank's official website.</li><li><strong>Local police</strong> &mdash; a written FIR at the nearest police station adds a paper record, especially for larger losses.</li></ul><p>Only the sites listed above with the official <code>.gov.in</code> domain are government reporting channels. Any site charging a fee to &ldquo;recover&rdquo; money is itself a scam.</p>
<aside class="sh-author" aria-label="About this guide"><div class="sh-author-head"><div class="sh-author-badge" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 64 64" focusable="false"><rect width="64" height="64" rx="12" fill="#DC2626"/><g fill="#fff"><rect x="14" y="16" width="7" height="32"/><rect x="14" y="16" width="18" height="7"/><rect x="14" y="30" width="14" height="6"/><rect x="36" y="16" width="7" height="32"/><rect x="36" y="16" width="18" height="7"/><rect x="36" y="30" width="14" height="6"/></g></svg></div><div><p class="sh-author-name">Written by the <a href="/about/">kolkataff.mobi editorial team</a></p><p class="sh-author-meta">Published 22 December 2026 &middot; Independent, non-affiliated help guide for readers in India</p></div></div><p class="sh-author-bio">kolkataff.mobi is an independent publisher based in West Bengal. The scam help guides are compiled from Government of India sources (I4C, cybercrime.gov.in, Sanchar Saathi), RBI directions on customer liability, and the platforms' own safety help pages, and are cross-checked against each other before publishing. We do not take payments from anyone and we never offer to recover money. See our <a href="/scam-help/about/">About the scam help guides</a> page or email <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a> to report a correction.</p></aside>
<p class="sh-disclaimer"><strong>Not the police, not a bank, not a legal service.</strong> This is an independent public-interest help page. We do not take payments and we do not offer money-recovery services — anyone contacting you claiming to be from this site and asking for a fee is a scammer. The only official reporting channels in India are <strong>1930</strong>, <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>, and <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a>.</p>
</section>`
  },

  'scam-help/about': {
    title: "About the Scam Help Guides \u2013 kolkataff.mobi",
    description: "Who writes the scam help guides on kolkataff.mobi, how facts are checked, and what we do and do not cover.",
    h1: "About the scam help guides",
    bodyHtml: `<section aria-labelledby="page-title">
<figure class="sh-hero"><picture><source srcset="/scam-help/about-scam-help-guides.svg" type="image/svg+xml"><img src="/scam-help/about-scam-help-guides.png" width="1600" height="900" alt="About the scam help guides on kolkataff.mobi — what we cover and who writes it" loading="lazy"></picture></figure>
<p class="sh-lede">The scam help guides on kolkataff.mobi are an independent public-interest project. We publish them because people in India who have just been scammed need the next step in plain English, not a sales page.</p><h2 id="who-writes-this">Who writes these guides</h2><p>The <a href="/about/">kolkataff.mobi editorial team</a> writes and reviews every page. The team is small, based in West Bengal, and the work is anonymous by choice: scammers who target this topic have threatened publishers by name before, and we would rather name the sources than the writers. Corrections and requests are handled by the same team at <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a>.</p><h2 id="what-we-cover">What we cover</h2><ul><li><strong>Reporting channels in India.</strong> <a href="/scam-help/report-cyber-fraud/cyber-crime-helpline-1930/">1930</a>, <a href="/scam-help/report-cyber-fraud/">cybercrime.gov.in</a>, <a href="/scam-help/report-cyber-fraud/west-bengal-cyber-crime/">West Bengal state contacts</a>, Sanchar Saathi Chakshu.</li><li><strong>Payment rails.</strong> <a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI fraud complaints</a>, bank deadlines, RBI customer-liability rules.</li><li><strong>Messaging-app scams.</strong> <a href="/scam-help/whatsapp-scams/">WhatsApp</a> including the <a href="/scam-help/whatsapp-scams/verification-code-scam/">verification code takeover</a>, <a href="/scam-help/telegram-scams/">Telegram</a> including the <a href="/scam-help/telegram-scams/task-scam/">task &ldquo;job&rdquo; scam</a>.</li><li><strong>Marketplace scams.</strong> <a href="/scam-help/olx-qr-code-scam/">OLX QR code</a> and advance-payment tricks.</li></ul><h2 id="how-we-check-facts">How we check facts</h2><ol><li>Every procedural claim (what 1930 is for, how a UPI dispute works, what Chakshu accepts) is sourced to a Government of India page: cybercrime.gov.in, I4C, Sanchar Saathi, RBI notifications, or state police sites.</li><li>Platform-specific advice (WhatsApp verification code recovery, Telegram reporting) is sourced to the platform's own help documentation.</li><li>Sources are linked from the page, not just cited.</li><li>Guides are reviewed on a set schedule and re-dated when anything changes. The date in the author box is the last review date.</li><li>If you spot something that has gone out of date, email us. We publish corrections and keep the previous phrasing visible.</li></ol><h2 id="what-we-do-not-do">What we do not do</h2><ul><li>We do not take payments from readers, ever.</li><li>We do not offer &ldquo;money recovery&rdquo; services. If someone contacts you claiming to be from kolkataff.mobi and asking for a fee, they are a scammer.</li><li>We do not give legal advice. For complex cases, see a lawyer.</li><li>We do not run WhatsApp, Telegram or any other messaging-app groups. Any account using the name &ldquo;kolkataff.mobi&rdquo; on a messaging platform is not us.</li></ul><h2 id="publisher">Publisher and contact</h2><p>kolkataff.mobi, independent publisher, West Bengal, India. Email: <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a>. For the site as a whole, see the <a href="/about/">main About page</a>.</p>
<aside class="sh-author" aria-label="About this guide"><div class="sh-author-head"><div class="sh-author-badge" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 64 64" focusable="false"><rect width="64" height="64" rx="12" fill="#DC2626"/><g fill="#fff"><rect x="14" y="16" width="7" height="32"/><rect x="14" y="16" width="18" height="7"/><rect x="14" y="30" width="14" height="6"/><rect x="36" y="16" width="7" height="32"/><rect x="36" y="16" width="18" height="7"/><rect x="36" y="30" width="14" height="6"/></g></svg></div><div><p class="sh-author-name">Written by the <a href="/about/">kolkataff.mobi editorial team</a></p><p class="sh-author-meta">Published 22 December 2026 &middot; Independent, non-affiliated help guide for readers in India</p></div></div><p class="sh-author-bio">kolkataff.mobi is an independent publisher based in West Bengal. The scam help guides are compiled from Government of India sources (I4C, cybercrime.gov.in, Sanchar Saathi), RBI directions on customer liability, and the platforms' own safety help pages, and are cross-checked against each other before publishing. We do not take payments from anyone and we never offer to recover money. See our <a href="/scam-help/about/">About the scam help guides</a> page or email <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a> to report a correction.</p></aside>
<p class="sh-disclaimer"><strong>Not the police, not a bank, not a legal service.</strong> This is an independent public-interest help page. We do not take payments and we do not offer money-recovery services — anyone contacting you claiming to be from this site and asking for a fee is a scammer. The only official reporting channels in India are <strong>1930</strong>, <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>, and <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a>.</p>
</section>`
  },

  'scam-help/report-cyber-fraud': {
    title: "How to Report Cyber Fraud in India (1930 and Online)",
    description: "Lost money or got a scam message? Where to report it in India, what to keep as proof, how to file online, and what to do after.",
    h1: "How to report cyber fraud in India",
    bodyHtml: `<section aria-labelledby="page-title">
<figure class="sh-hero"><picture><source srcset="/scam-help/how-to-report-cyber-fraud.svg" type="image/svg+xml"><img src="/scam-help/how-to-report-cyber-fraud.png" width="1600" height="900" alt="How to report cyber fraud in India — call 1930 and file at cybercrime.gov.in" loading="lazy"></picture></figure>
<p><a href="/scam-help/">Scam help</a></p>
<p><strong>Lost money? Call 1930 and your bank now.</strong> Then file a complaint at <a href="https://cybercrime.gov.in" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>.</p>
<h2 id="where-to-report">Where to report</h2>
<div class="sh-table-wrap"><table class="sh-table"><caption class="visually-hidden">Where to report</caption><thead><tr><th>What happened</th><th>Where to go</th></tr></thead><tbody><tr><td>Money left your account</td><td>Your bank, 1930, and cybercrime.gov.in</td></tr><tr><td>Hacked account, threats or blackmail</td><td>cybercrime.gov.in and your police station</td></tr><tr><td>Scam call, SMS or WhatsApp message, no money lost</td><td><a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Chakshu on Sanchar Saathi</a>, within 30 days</td></tr><tr><td>You are in immediate danger</td><td>Your local police emergency number</td></tr></tbody></table></div>
<h2 id="the-first-hour">The first hour</h2>
<ol><li><strong>Call your bank.</strong> Report the fraud and ask them to block further payments. Note the complaint number.</li><li><strong>Call 1930,</strong> the National Cyber Crime Helpline.</li><li><strong>Change passwords</strong> for any account you gave access to.</li><li><strong>Stop contact</strong> with the scammer. Don't pay anything more.</li><li><strong>Don't delete anything.</strong></li></ol>
<h2 id="keep-this-proof">Keep this proof</h2>
<ul><li>Transaction ID or UTR number, amount, date and time.</li><li>Bank statement or alerts.</li><li>Phone numbers, UPI IDs, email addresses and usernames used by the scammer.</li><li>Screenshots of chats, messages, adverts and website addresses.</li></ul>
<h2 id="file-the-online-complaint">File the online complaint</h2>
<ol><li>Go to <a href="https://cybercrime.gov.in" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a> and choose to file a complaint.</li><li>Verify your mobile number with the one-time password.</li><li>Pick the category that matches, such as online financial fraud.</li><li>Write what happened, in order, with dates and amounts.</li><li>Upload your proof.</li><li>Submit, and save the <strong>acknowledgement number</strong>.</li></ol>
<p>Screens change, so follow what the portal shows.</p>
<h2 id="after-you-file">After you file</h2>
<ul><li>Track the complaint on the portal with your acknowledgement number.</li><li>A complaint on the portal is <strong>not an FIR.</strong> If you need an FIR, go to a police station with your proof.</li><li>If your bank doesn't fix a problem, you may be able to go to the RBI Ombudsman. See the <a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI fraud complaint guide</a>.</li><li>Ignore anyone who offers to recover your money for a fee.</li></ul>
<h2 id="related-guides">Related guides</h2>
<ul><li><a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI fraud complaint and refund deadlines</a></li><li><a href="/scam-help/report-cyber-fraud/cyber-crime-helpline-1930/">Cyber crime helpline 1930</a></li><li><a href="/scam-help/report-cyber-fraud/west-bengal-cyber-crime/">West Bengal cyber crime reporting</a></li></ul>
<p><a href="/scam-help/about/">How our scam help guides are checked</a></p>
<aside class="sh-author" aria-label="About this guide"><div class="sh-author-head"><div class="sh-author-badge" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 64 64" focusable="false"><rect width="64" height="64" rx="12" fill="#DC2626"/><g fill="#fff"><rect x="14" y="16" width="7" height="32"/><rect x="14" y="16" width="18" height="7"/><rect x="14" y="30" width="14" height="6"/><rect x="36" y="16" width="7" height="32"/><rect x="36" y="16" width="18" height="7"/><rect x="36" y="30" width="14" height="6"/></g></svg></div><div><p class="sh-author-name">Written by the <a href="/about/">kolkataff.mobi editorial team</a></p><p class="sh-author-meta">Published 22 December 2026 &middot; Independent, non-affiliated help guide for readers in India</p></div></div><p class="sh-author-bio">kolkataff.mobi is an independent publisher based in West Bengal. The scam help guides are compiled from Government of India sources (I4C, cybercrime.gov.in, Sanchar Saathi), RBI directions on customer liability, and the platforms' own safety help pages, and are cross-checked against each other before publishing. We do not take payments from anyone and we never offer to recover money. See our <a href="/scam-help/about/">About the scam help guides</a> page or email <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a> to report a correction.</p></aside>
<p class="sh-disclaimer"><strong>Not the police, not a bank, not a legal service.</strong> This is an independent public-interest help page. We do not take payments and we do not offer money-recovery services — anyone contacting you claiming to be from this site and asking for a fee is a scammer. The only official reporting channels in India are <strong>1930</strong>, <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>, and <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a>.</p>
</section>`
  },

  'scam-help/report-cyber-fraud/upi-fraud-complaint': {
    title: "UPI Fraud Complaint: Who to Tell, Deadlines and Refund Rules",
    description: "Lost money on UPI? Report to your bank and 1930 today. Deadlines, refund rules before and after 1 January 2027, the RBI Ombudsman and a complaint letter.",
    h1: "UPI fraud complaint: what to do, and by when",
    bodyHtml: `<section aria-labelledby="page-title">
<figure class="sh-hero"><picture><source srcset="/scam-help/upi-fraud-complaint.svg" type="image/svg+xml"><img src="/scam-help/upi-fraud-complaint.png" width="1600" height="900" alt="UPI fraud complaint — bank, 1930, cybercrime.gov.in and the RBI Ombudsman" loading="lazy"></picture></figure>
<p><a href="/scam-help/">Scam help</a> › <a href="/scam-help/report-cyber-fraud/">Report cyber fraud</a></p>
<p><strong>Tell your bank and call 1930 today.</strong> Your chance of getting money back depends on how fast you report. Then file the complaint at <a href="https://cybercrime.gov.in" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>.</p>
<h2 id="do-these-now">Do these now</h2>
<ol><li><strong>Call your bank</strong> and report the transaction as fraud. Ask them to stop further payments. Note the complaint number, date and time.</li><li><strong>Call 1930</strong>, the National Cyber Crime Helpline, or report at cybercrime.gov.in.</li><li><strong>Raise a complaint in your UPI app</strong> against that transaction.</li><li><strong>Save proof</strong> before you delete anything.</li></ol>
<p>Never pay anyone who offers to "recover" your money for a fee. Complaining to the RBI Ombudsman is free.</p>
<h2 id="proof-to-keep">Proof to keep</h2>
<div class="sh-table-wrap"><table class="sh-table"><caption class="visually-hidden">Proof to keep</caption><thead><tr><th>Proof</th><th>Where to find it</th></tr></thead><tbody><tr><td>Transaction ID or UTR number</td><td>UPI app history or bank statement</td></tr><tr><td>Amount, date and time</td><td>Bank SMS or email</td></tr><tr><td>Receiver's UPI ID or number</td><td>UPI app history</td></tr><tr><td>Messages, call log, links, screenshots</td><td>Phone, WhatsApp, Telegram, SMS</td></tr><tr><td>Bank and 1930 complaint numbers</td><td>Your notes and SMS</td></tr></tbody></table></div>
<h2 id="can-you-get-the-money-back">Can you get the money back?</h2>
<p>It depends on <strong>how the money left</strong> and <strong>when the payment happened</strong>.</p>
<p><strong>If you sent the money yourself</strong> because someone lied to you, the RBI refund rules may not cover it. Report anyway, and fast: it gives the bank and police a chance to act.</p>
<h3 id="payments-before-1-january-2027">Payments before 1 January 2027</h3>
<div class="sh-table-wrap"><table class="sh-table"><caption class="visually-hidden">Payments before 1 January 2027</caption><thead><tr><th>What happened</th><th>When you report to the bank</th><th>Your loss</th></tr></thead><tbody><tr><td>The bank was at fault</td><td>Any time</td><td>Zero</td></tr><tr><td>Neither you nor the bank was at fault</td><td>Within 3 working days</td><td>Zero</td></tr><tr><td>Neither you nor the bank was at fault</td><td>4 to 7 working days</td><td>Capped, by account type (up to ₹5,000, ₹10,000 or ₹25,000)</td></tr><tr><td>You were careless, such as sharing a PIN or OTP</td><td>Any time</td><td>All loss before you report; the bank bears later loss</td></tr></tbody></table></div>
<p>Working days are counted from the day after you get the bank's alert. After 7 working days, the bank's own policy applies. For zero or limited liability cases, the bank should provisionally credit the amount within 10 working days, and settle the complaint within 90 days.</p>
<h3 id="payments-on-or-after-1-january-2027">Payments on or after 1 January 2027</h3>
<p>These rules are for commercial banks.</p>
<ul><li><strong>Third-party breach:</strong> zero loss if you report within <strong>5 calendar days</strong> of the transaction.</li><li><strong>Bank at fault:</strong> zero loss.</li><li><strong>The bank must answer</strong> within 45 days (60 for cross-border cases).</li><li><strong>New one-time compensation,</strong> even if you were careless, such as sharing an OTP:</li></ul>
<div class="sh-table-wrap"><table class="sh-table"><caption class="visually-hidden">Payments on or after 1 January 2027</caption><thead><tr><th>Condition</th><th>Rule</th></tr></thead><tbody><tr><td>Who</td><td>An individual or sole proprietor with a genuine loss</td></tr><tr><td>Total loss</td><td>Up to ₹50,000</td></tr><tr><td>Amount</td><td>85% of the net loss, or ₹25,000, whichever is less</td></tr><tr><td>Report</td><td>To your bank <strong>and</strong> to 1930 or cybercrime.gov.in within 5 days</td></tr><tr><td>How often</td><td>Once in your lifetime</td></tr><tr><td>How long it lasts</td><td>Losses in the first year from 1 January 2027</td></tr></tbody></table></div>
<p>Ask your bank for the compensation application form.</p>
<h2 id="complaint-letter-to-your-bank">Complaint letter to your bank</h2>
<blockquote><p>To the Branch Manager, [bank and branch]<br><br>Subject: Fraudulent UPI transaction, account ending [last 4 digits]<br><br>On [date] at [time], ₹[amount] was debited by UPI transaction [UTR number] to [receiver UPI ID]. [Say in two lines what happened.]<br><br>I reported this to the bank on [date and time], complaint number [number], and to 1930 / cybercrime.gov.in, reference [number].<br><br>Please block further transactions, try to recover the money, apply the RBI rules on customer liability and give me a written reply.<br><br>Attached: [proof list]<br><br>[Name, mobile number, date, signature]</p></blockquote>
<p>Never write your PIN, OTP or password in any complaint.</p>
<h2 id="if-the-bank-does-not-fix-it">If the bank does not fix it</h2>
<p>You can go to the <strong>RBI Ombudsman</strong>, free of charge, if:</p>
<ul><li>the bank has not replied within 30 days (or a longer time set by RBI, NPCI or card network rules), or</li><li>you are not satisfied with its reply.</li></ul>
<p>File within 90 days after that at <a href="https://cms.rbi.org.in" rel="nofollow noopener" target="_blank">cms.rbi.org.in</a>, or email crpc@rbi.org.in. For help call <strong>14448</strong>.</p>
<h2 id="common-questions">Common questions</h2>
<p><strong>I scanned a QR code and lost money. What now?</strong> Follow the same steps. You never need to scan a code or enter your PIN to receive money. See the <a href="/scam-help/olx-qr-code-scam/">OLX QR code scam</a>.</p>
<p><strong>Is there a time limit to complain?</strong> Report the same day. The refund rules get worse with each day of delay.</p>
<h2 id="related-guides">Related guides</h2>
<ul><li><a href="/scam-help/olx-qr-code-scam/">OLX QR code scam</a></li><li><a href="/scam-help/report-cyber-fraud/cyber-crime-helpline-1930/">Cyber crime helpline 1930</a></li><li><a href="/scam-help/telegram-scams/task-scam/">Telegram task scam</a></li></ul>
<p><a href="/scam-help/about/">How our scam help guides are checked</a></p>
<aside class="sh-author" aria-label="About this guide"><div class="sh-author-head"><div class="sh-author-badge" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 64 64" focusable="false"><rect width="64" height="64" rx="12" fill="#DC2626"/><g fill="#fff"><rect x="14" y="16" width="7" height="32"/><rect x="14" y="16" width="18" height="7"/><rect x="14" y="30" width="14" height="6"/><rect x="36" y="16" width="7" height="32"/><rect x="36" y="16" width="18" height="7"/><rect x="36" y="30" width="14" height="6"/></g></svg></div><div><p class="sh-author-name">Written by the <a href="/about/">kolkataff.mobi editorial team</a></p><p class="sh-author-meta">Published 22 December 2026 &middot; Independent, non-affiliated help guide for readers in India</p></div></div><p class="sh-author-bio">kolkataff.mobi is an independent publisher based in West Bengal. The scam help guides are compiled from Government of India sources (I4C, cybercrime.gov.in, Sanchar Saathi), RBI directions on customer liability, and the platforms' own safety help pages, and are cross-checked against each other before publishing. We do not take payments from anyone and we never offer to recover money. See our <a href="/scam-help/about/">About the scam help guides</a> page or email <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a> to report a correction.</p></aside>
<p class="sh-disclaimer"><strong>Not the police, not a bank, not a legal service.</strong> This is an independent public-interest help page. We do not take payments and we do not offer money-recovery services — anyone contacting you claiming to be from this site and asking for a fee is a scammer. The only official reporting channels in India are <strong>1930</strong>, <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>, and <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a>.</p>
</section>`
  },

  'scam-help/report-cyber-fraud/cyber-crime-helpline-1930': {
    title: "Cyber Crime Helpline 1930: When and How to Use It",
    description: "What the 1930 cyber crime helpline is for, what to keep ready before calling and what to do after.",
    h1: "Cyber crime helpline 1930",
    bodyHtml: `<section aria-labelledby="page-title">
<figure class="sh-hero"><picture><source srcset="/scam-help/cyber-crime-helpline-number-1930.svg" type="image/svg+xml"><img src="/scam-help/cyber-crime-helpline-number-1930.png" width="1600" height="900" alt="Cyber crime helpline 1930 — what to have ready when you call" loading="lazy"></picture></figure>
<p><a href="/scam-help/">Scam help</a> › <a href="/scam-help/report-cyber-fraud/">Report cyber fraud</a></p>
<p><strong>Call 1930 if money has gone because of an online fraud.</strong> It is India's National Cyber Crime Helpline. Call your bank too.</p>
<h2 id="keep-this-ready">Keep this ready</h2>
<ul><li>Your mobile number and bank name</li><li>Transaction ID or UTR number</li><li>Amount, date and time</li><li>The scammer's number, UPI ID or account, if you have it</li></ul>
<h2 id="after-the-call">After the call</h2>
<ol><li>Note any reference or acknowledgement number.</li><li>File or complete the complaint at <a href="https://cybercrime.gov.in" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>.</li><li>Give your bank the reference.</li></ol>
<h2 id="no-money-lost">No money lost?</h2>
<p>Report a suspicious call, SMS or WhatsApp message on <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Chakshu</a>.</p>
<h2 id="related-guides">Related guides</h2>
<ul><li><a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI fraud complaint and refund deadlines</a></li><li><a href="/scam-help/report-cyber-fraud/">How to report cyber fraud</a></li></ul>
<p><a href="/scam-help/about/">How our scam help guides are checked</a></p>
<aside class="sh-author" aria-label="About this guide"><div class="sh-author-head"><div class="sh-author-badge" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 64 64" focusable="false"><rect width="64" height="64" rx="12" fill="#DC2626"/><g fill="#fff"><rect x="14" y="16" width="7" height="32"/><rect x="14" y="16" width="18" height="7"/><rect x="14" y="30" width="14" height="6"/><rect x="36" y="16" width="7" height="32"/><rect x="36" y="16" width="18" height="7"/><rect x="36" y="30" width="14" height="6"/></g></svg></div><div><p class="sh-author-name">Written by the <a href="/about/">kolkataff.mobi editorial team</a></p><p class="sh-author-meta">Published 22 December 2026 &middot; Independent, non-affiliated help guide for readers in India</p></div></div><p class="sh-author-bio">kolkataff.mobi is an independent publisher based in West Bengal. The scam help guides are compiled from Government of India sources (I4C, cybercrime.gov.in, Sanchar Saathi), RBI directions on customer liability, and the platforms' own safety help pages, and are cross-checked against each other before publishing. We do not take payments from anyone and we never offer to recover money. See our <a href="/scam-help/about/">About the scam help guides</a> page or email <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a> to report a correction.</p></aside>
<p class="sh-disclaimer"><strong>Not the police, not a bank, not a legal service.</strong> This is an independent public-interest help page. We do not take payments and we do not offer money-recovery services — anyone contacting you claiming to be from this site and asking for a fee is a scammer. The only official reporting channels in India are <strong>1930</strong>, <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>, and <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a>.</p>
</section>`
  },

  'scam-help/report-cyber-fraud/west-bengal-cyber-crime': {
    title: "West Bengal Cyber Crime: Where to Report",
    description: "Reporting cyber crime from West Bengal or Kolkata? Use the national 1930 helpline and cybercrime.gov.in, then follow up with Kolkata Police cyber cell and your local station.",
    h1: "Report cyber crime in West Bengal",
    bodyHtml: `<section aria-labelledby="page-title">
<figure class="sh-hero"><picture><source srcset="/scam-help/west-bengal-cyber-crime.svg" type="image/svg+xml"><img src="/scam-help/west-bengal-cyber-crime.png" width="1600" height="900" alt="West Bengal cyber crime reporting — state and Kolkata contacts" loading="lazy"></picture></figure>
<p><a href="/scam-help/">Scam help</a> › <a href="/scam-help/report-cyber-fraud/">Report cyber fraud</a></p>
<p><strong>Lost money? Call 1930 and your bank first.</strong> Then file at <a href="https://cybercrime.gov.in" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>.</p>
<h2 id="visit-in-person">Visit in person</h2>
<p>Take your proof to a police station or cyber police station if you need an FIR or local help.</p>
<h2 id="local-contacts">Local contacts</h2>
<p>[Add only after checking each number on the official police site.]</p>
<h2 id="related-guides">Related guides</h2>
<ul><li><a href="/scam-help/report-cyber-fraud/cyber-crime-helpline-1930/">Cyber crime helpline 1930</a></li><li><a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI fraud complaint and refund deadlines</a></li></ul>
<p><a href="/scam-help/about/">How our scam help guides are checked</a></p>
<aside class="sh-author" aria-label="About this guide"><div class="sh-author-head"><div class="sh-author-badge" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 64 64" focusable="false"><rect width="64" height="64" rx="12" fill="#DC2626"/><g fill="#fff"><rect x="14" y="16" width="7" height="32"/><rect x="14" y="16" width="18" height="7"/><rect x="14" y="30" width="14" height="6"/><rect x="36" y="16" width="7" height="32"/><rect x="36" y="16" width="18" height="7"/><rect x="36" y="30" width="14" height="6"/></g></svg></div><div><p class="sh-author-name">Written by the <a href="/about/">kolkataff.mobi editorial team</a></p><p class="sh-author-meta">Published 22 December 2026 &middot; Independent, non-affiliated help guide for readers in India</p></div></div><p class="sh-author-bio">kolkataff.mobi is an independent publisher based in West Bengal. The scam help guides are compiled from Government of India sources (I4C, cybercrime.gov.in, Sanchar Saathi), RBI directions on customer liability, and the platforms' own safety help pages, and are cross-checked against each other before publishing. We do not take payments from anyone and we never offer to recover money. See our <a href="/scam-help/about/">About the scam help guides</a> page or email <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a> to report a correction.</p></aside>
<p class="sh-disclaimer"><strong>Not the police, not a bank, not a legal service.</strong> This is an independent public-interest help page. We do not take payments and we do not offer money-recovery services — anyone contacting you claiming to be from this site and asking for a fee is a scammer. The only official reporting channels in India are <strong>1930</strong>, <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>, and <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a>.</p>
</section>`
  },

  'scam-help/whatsapp-scams': {
    title: "WhatsApp Scams in India: Signs and What to Do",
    description: "Common WhatsApp scams, the warning signs, how to block and report, and what to do if you lost money.",
    h1: "WhatsApp scams: how to spot them",
    bodyHtml: `<section aria-labelledby="page-title">
<figure class="sh-hero"><picture><source srcset="/scam-help/whatsapp-scams.svg" type="image/svg+xml"><img src="/scam-help/whatsapp-scams.png" width="1600" height="900" alt="WhatsApp scams in India — common types, warning signs and how to report" loading="lazy"></picture></figure>
<p><a href="/scam-help/">Scam help</a></p>
<p><strong>If a message asks for money, a code or a click and you aren't sure, don't respond.</strong></p>
<h2 id="common-types">Common types</h2>
<div class="sh-table-wrap"><table class="sh-table"><caption class="visually-hidden">Common types</caption><thead><tr><th>Type</th><th>What happens</th></tr></thead><tbody><tr><td>Job offer</td><td>A "recruiter" offers well-paid work from home, then asks for money or details</td></tr><tr><td>Investment</td><td>Promises of high returns with low risk</td></tr><tr><td>Impersonation</td><td>Someone pretends to be a friend, relative or company</td></tr><tr><td>Relationship</td><td>Trust is built first, then money is requested</td></tr><tr><td>Verification code</td><td>Someone asks you to send back a code: <a href="/scam-help/whatsapp-scams/verification-code-scam/">full guide</a></td></tr></tbody></table></div>
<h2 id="warning-signs">Warning signs</h2>
<ul><li>A link, an app to download or a "new feature" to activate</li><li>A request for bank details, date of birth or passwords</li><li>A request to forward the message</li><li>A demand for money, or payment to use or unban WhatsApp</li><li>A job, loan, lottery or investment you did not ask about</li></ul>
<h2 id="what-to-do">What to do</h2>
<ol><li>Don't tap, share or forward.</li><li>If a known contact sends it, call them. Their account may be compromised.</li><li>Report and block the sender.</li><li>Report it on <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Chakshu</a> within 30 days.</li><li>Lost money? <a href="/scam-help/report-cyber-fraud/">Report the fraud</a> now.</li></ol>
<p>Task-based job offers often move to Telegram: see the <a href="/scam-help/telegram-scams/task-scam/">task scam guide</a>.</p>
<h2 id="related-guides">Related guides</h2>
<ul><li><a href="/scam-help/whatsapp-scams/verification-code-scam/">WhatsApp verification code scam</a></li><li><a href="/scam-help/telegram-scams/task-scam/">Telegram task scam</a></li><li><a href="/scam-help/report-cyber-fraud/">How to report cyber fraud</a></li></ul>
<p><a href="/scam-help/about/">How our scam help guides are checked</a></p>
<aside class="sh-author" aria-label="About this guide"><div class="sh-author-head"><div class="sh-author-badge" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 64 64" focusable="false"><rect width="64" height="64" rx="12" fill="#DC2626"/><g fill="#fff"><rect x="14" y="16" width="7" height="32"/><rect x="14" y="16" width="18" height="7"/><rect x="14" y="30" width="14" height="6"/><rect x="36" y="16" width="7" height="32"/><rect x="36" y="16" width="18" height="7"/><rect x="36" y="30" width="14" height="6"/></g></svg></div><div><p class="sh-author-name">Written by the <a href="/about/">kolkataff.mobi editorial team</a></p><p class="sh-author-meta">Published 22 December 2026 &middot; Independent, non-affiliated help guide for readers in India</p></div></div><p class="sh-author-bio">kolkataff.mobi is an independent publisher based in West Bengal. The scam help guides are compiled from Government of India sources (I4C, cybercrime.gov.in, Sanchar Saathi), RBI directions on customer liability, and the platforms' own safety help pages, and are cross-checked against each other before publishing. We do not take payments from anyone and we never offer to recover money. See our <a href="/scam-help/about/">About the scam help guides</a> page or email <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a> to report a correction.</p></aside>
<p class="sh-disclaimer"><strong>Not the police, not a bank, not a legal service.</strong> This is an independent public-interest help page. We do not take payments and we do not offer money-recovery services — anyone contacting you claiming to be from this site and asking for a fee is a scammer. The only official reporting channels in India are <strong>1930</strong>, <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>, and <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a>.</p>
</section>`
  },

  'scam-help/whatsapp-scams/verification-code-scam': {
    title: "WhatsApp Verification Code Scam: What to Do Now",
    description: "Got a WhatsApp code you didn't ask for? Don't share it. What it means, how to get your account back, and where to report it in India.",
    h1: "WhatsApp verification code scam: got a code you didn't ask for?",
    bodyHtml: `<section aria-labelledby="page-title">
<figure class="sh-hero"><picture><source srcset="/scam-help/whatsapp-verification-code-scam.svg" type="image/svg+xml"><img src="/scam-help/whatsapp-verification-code-scam.png" width="1600" height="900" alt="WhatsApp verification code scam — do not share the 6-digit registration code" loading="lazy"></picture></figure>
<p><a href="/scam-help/">Scam help</a> › <a href="/scam-help/whatsapp-scams/">WhatsApp scams</a></p>
<p><strong>Don't share it with anyone.</strong> Not a friend, not a relative, not someone who says they are from WhatsApp. Without that code, nobody can move your WhatsApp account to their phone.</p>
<p>If you have <strong>not</strong> shared it, you still control your account. If you <strong>have</strong> shared it, go to <a href="#get-your-account-back">Get your account back</a>.</p>
<h2 id="why-did-the-code-arrive">Why did the code arrive?</h2>
<p>Someone typed your phone number into WhatsApp and asked for a registration code. There are two usual reasons:</p>
<ul><li>They typed the wrong number while setting up their own WhatsApp.</li><li>They are trying to take over your account.</li></ul>
<p>WhatsApp says it does not have enough information to tell you who it was.</p>
<h2 id="how-the-scam-works">How the scam works</h2>
<ol><li>The scammer enters your number, so the code comes to your phone.</li><li>They message or call you, often from the account of someone you know that they have already taken over.</li><li>They ask for the code. A common line is "I sent you a code by mistake, please send it back."</li><li>If you send it, they register your number on their phone.</li></ol>
<h2 id="warning-signs">Warning signs</h2>
<div class="sh-table-wrap"><table class="sh-table"><caption class="visually-hidden">Warning signs</caption><thead><tr><th>Sign</th><th>What to do</th></tr></thead><tbody><tr><td>A code arrives and you did not ask for it</td><td>Keep it to yourself</td></tr><tr><td>Someone asks you to send a code back</td><td>Don't send it, even to a friend</td></tr><tr><td>A friend's message feels unusual or urgent</td><td>Call them on a normal phone call</td></tr><tr><td>A link about resetting your code or PIN</td><td>Don't open it</td></tr></tbody></table></div>
<h2 id="what-to-do-if-you-only-received-the-code">What to do if you only received the code</h2>
<ol><li>Don't reply to anyone asking for it.</li><li>Don't open links about resetting your code or PIN that you did not ask for.</li><li>Turn on two-step verification (steps below).</li><li>If a friend asked for the code, call them. Their account may be taken over.</li></ol>
<h2 id="get-your-account-back">Get your account back</h2>
<ol><li>Open WhatsApp and tap <strong>Log back in</strong>, then <strong>Continue</strong>.</li><li>Enter your full phone number with the country code.</li><li>Enter the 6-digit code sent by SMS or call.</li></ol>
<p>When you enter the SMS code, anyone else using your account is logged out.</p>
<p><strong>Asked for a two-step verification PIN or password you don't know?</strong> The other person may have set one. Wait 7 days and try again. They are still logged out as soon as you enter the SMS code.</p>
<p>Also:</p>
<ul><li><strong>Don't report your own account before trying to recover it.</strong> WhatsApp may ban it, and you could lose access.</li><li><strong>Changing your password won't remove them.</strong> Registering again with the SMS code will.</li><li><strong>Tell family and friends.</strong> The scammer may message them as you.</li><li><strong>Lost your SIM?</strong> Ask your mobile provider for a replacement with the same number. Blocking the SIM does not log other devices out of WhatsApp.</li></ul>
<h2 id="turn-on-twostep-verification">Turn on two-step verification</h2>
<div class="sh-table-wrap"><table class="sh-table"><caption class="visually-hidden">Turn on two-step verification</caption><thead><tr><th>Phone</th><th>Where to go</th></tr></thead><tbody><tr><td>Android</td><td>Three dots > Settings > Account > Two-step verification</td></tr><tr><td>iPhone</td><td>You > Account > Two-step verification</td></tr></tbody></table></div>
<p>Add an email address when WhatsApp offers it. Then check your linked devices and remove any you don't recognise. Menu names can change with app updates.</p>
<h2 id="proof-to-keep">Proof to keep</h2>
<ul><li>The code SMS, with its date and time.</li><li>Messages asking for the code, and the number that sent them.</li><li>Screenshots of anything sent from your account.</li><li>Payment details, if anyone sent money.</li></ul>
<h2 id="can-lost-money-come-back">Can lost money come back?</h2>
<p>Sometimes. Report to the bank and 1930 the same day. See the <a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI fraud complaint guide</a> for deadlines and refund rules.</p>
<h2 id="where-to-report-it-in-india">Where to report it in India</h2>
<div class="sh-table-wrap"><table class="sh-table"><caption class="visually-hidden">Where to report it in India</caption><thead><tr><th>Situation</th><th>Where</th></tr></thead><tbody><tr><td>You lost money</td><td>Call <strong>1930</strong> or report at <a href="https://cybercrime.gov.in" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a></td></tr><tr><td>Suspicious call, SMS or WhatsApp message, no money lost</td><td><a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Chakshu on Sanchar Saathi</a>, within 30 days</td></tr><tr><td>Someone you know sent money because of your hacked account</td><td>They should call 1930 and tell their bank at once</td></tr></tbody></table></div>
<h2 id="common-questions">Common questions</h2>
<p><strong>Can they read my old chats?</strong> WhatsApp says no. Messages are stored on your device, so someone who registers your number on a new phone can't read past conversations.</p>
<p><strong>Is the code message itself fake?</strong> It can be a real code from WhatsApp that someone else requested. The danger is in sharing it.</p>
<p><strong>I keep getting codes. What now?</strong> Keep them to yourself and turn on two-step verification.</p>
<h2 id="related-guides">Related guides</h2>
<ul><li><a href="/scam-help/whatsapp-scams/">Common WhatsApp scams</a></li><li><a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI fraud complaint and refund deadlines</a></li><li><a href="/scam-help/report-cyber-fraud/">How to report cyber fraud</a></li></ul>
<p><a href="/scam-help/about/">How our scam help guides are checked</a></p>
<aside class="sh-author" aria-label="About this guide"><div class="sh-author-head"><div class="sh-author-badge" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 64 64" focusable="false"><rect width="64" height="64" rx="12" fill="#DC2626"/><g fill="#fff"><rect x="14" y="16" width="7" height="32"/><rect x="14" y="16" width="18" height="7"/><rect x="14" y="30" width="14" height="6"/><rect x="36" y="16" width="7" height="32"/><rect x="36" y="16" width="18" height="7"/><rect x="36" y="30" width="14" height="6"/></g></svg></div><div><p class="sh-author-name">Written by the <a href="/about/">kolkataff.mobi editorial team</a></p><p class="sh-author-meta">Published 22 December 2026 &middot; Independent, non-affiliated help guide for readers in India</p></div></div><p class="sh-author-bio">kolkataff.mobi is an independent publisher based in West Bengal. The scam help guides are compiled from Government of India sources (I4C, cybercrime.gov.in, Sanchar Saathi), RBI directions on customer liability, and the platforms' own safety help pages, and are cross-checked against each other before publishing. We do not take payments from anyone and we never offer to recover money. See our <a href="/scam-help/about/">About the scam help guides</a> page or email <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a> to report a correction.</p></aside>
<p class="sh-disclaimer"><strong>Not the police, not a bank, not a legal service.</strong> This is an independent public-interest help page. We do not take payments and we do not offer money-recovery services — anyone contacting you claiming to be from this site and asking for a fee is a scammer. The only official reporting channels in India are <strong>1930</strong>, <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>, and <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a>.</p>
</section>`
  },

  'scam-help/telegram-scams': {
    title: "Telegram Scams in India: Types, Signs and Reporting",
    description: "The Telegram scams to watch for, warning signs, how to block and report, and where to go if you lost money.",
    h1: "Telegram scams: what to watch for",
    bodyHtml: `<section aria-labelledby="page-title">
<figure class="sh-hero"><picture><source srcset="/scam-help/telegram-scams.svg" type="image/svg+xml"><img src="/scam-help/telegram-scams.png" width="1600" height="900" alt="Telegram scams in India — task scams, fake investment groups and impersonation" loading="lazy"></picture></figure>
<p><a href="/scam-help/">Scam help</a></p>
<p><strong>A stranger or group offering easy money is the warning.</strong> Don't pay to earn.</p>
<h2 id="common-types">Common types</h2>
<div class="sh-table-wrap"><table class="sh-table"><caption class="visually-hidden">Common types</caption><thead><tr><th>Type</th><th>What happens</th></tr></thead><tbody><tr><td>Task or part-time job</td><td>Small payouts first, then you're asked to pay in: <a href="/scam-help/telegram-scams/task-scam/">full guide</a></td></tr><tr><td>Investment group</td><td>An unasked invitation with "hot picks" and high returns</td></tr><tr><td>Impersonation</td><td>Someone pretends to be a person you know or a company</td></tr></tbody></table></div>
<h2 id="check-before-you-reply">Check before you reply</h2>
<p>When someone outside your contacts writes first, Telegram shows their country, when they joined and groups you share. You can block and report them from that screen.</p>
<p>If someone is pretending to be <strong>you</strong>, contact <strong>@NoToScam</strong>.</p>
<h2 id="lost-money">Lost money?</h2>
<p>Call your bank and 1930, then <a href="/scam-help/report-cyber-fraud/">report the fraud</a>.</p>
<h2 id="related-guides">Related guides</h2>
<ul><li><a href="/scam-help/telegram-scams/task-scam/">Telegram task scam</a></li><li><a href="/scam-help/whatsapp-scams/">Common WhatsApp scams</a></li><li><a href="/scam-help/report-cyber-fraud/">How to report cyber fraud</a></li></ul>
<p><a href="/scam-help/about/">How our scam help guides are checked</a></p>
<aside class="sh-author" aria-label="About this guide"><div class="sh-author-head"><div class="sh-author-badge" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 64 64" focusable="false"><rect width="64" height="64" rx="12" fill="#DC2626"/><g fill="#fff"><rect x="14" y="16" width="7" height="32"/><rect x="14" y="16" width="18" height="7"/><rect x="14" y="30" width="14" height="6"/><rect x="36" y="16" width="7" height="32"/><rect x="36" y="16" width="18" height="7"/><rect x="36" y="30" width="14" height="6"/></g></svg></div><div><p class="sh-author-name">Written by the <a href="/about/">kolkataff.mobi editorial team</a></p><p class="sh-author-meta">Published 22 December 2026 &middot; Independent, non-affiliated help guide for readers in India</p></div></div><p class="sh-author-bio">kolkataff.mobi is an independent publisher based in West Bengal. The scam help guides are compiled from Government of India sources (I4C, cybercrime.gov.in, Sanchar Saathi), RBI directions on customer liability, and the platforms' own safety help pages, and are cross-checked against each other before publishing. We do not take payments from anyone and we never offer to recover money. See our <a href="/scam-help/about/">About the scam help guides</a> page or email <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a> to report a correction.</p></aside>
<p class="sh-disclaimer"><strong>Not the police, not a bank, not a legal service.</strong> This is an independent public-interest help page. We do not take payments and we do not offer money-recovery services — anyone contacting you claiming to be from this site and asking for a fee is a scammer. The only official reporting channels in India are <strong>1930</strong>, <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>, and <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a>.</p>
</section>`
  },

  'scam-help/telegram-scams/task-scam': {
    title: "Telegram Task Scam: Stop Paying and Do This",
    description: "How Telegram task and part-time job scams work, the warning signs, proof to keep and where to report.",
    h1: "Telegram task scam: stop paying",
    bodyHtml: `<section aria-labelledby="page-title">
<figure class="sh-hero"><picture><source srcset="/scam-help/telegram-task-scam.svg" type="image/svg+xml"><img src="/scam-help/telegram-task-scam.png" width="1600" height="900" alt="Telegram task scam — stop paying to withdraw fake earnings" loading="lazy"></picture></figure>
<p><a href="/scam-help/">Scam help</a> › <a href="/scam-help/telegram-scams/">Telegram scams</a></p>
<p><strong>If a "job" asks you to pay before you can withdraw your earnings, stop.</strong> Paying more will not release it.</p>
<h2 id="how-it-works">How it works</h2>
<ol><li>A message offers easy part-time work, such as likes or reviews.</li><li>You receive a small payout, so it feels real.</li><li>You're asked to "invest" or prepay for higher-paying tasks.</li><li>A dashboard shows earnings that do not exist.</li><li>To withdraw, you are asked for more money.</li></ol>
<h2 id="warning-signs">Warning signs</h2>
<ul><li>Unusually high pay for very little work</li><li>Any upfront payment, training fee or deposit</li><li>Payments to personal or unfamiliar UPI IDs</li><li>Pressure from a group where everyone seems to be earning</li></ul>
<h2 id="keep-this-proof">Keep this proof</h2>
<p>Chats, group names, usernames, the website address, UPI IDs, transaction IDs and screenshots of the dashboard.</p>
<h2 id="report-it">Report it</h2>
<p>Call your bank and <strong>1930</strong>, then <a href="/scam-help/report-cyber-fraud/">file a complaint</a>.</p>
<h2 id="can-the-money-come-back">Can the money come back?</h2>
<p>Don't count on it. If you sent it yourself, bank refund rules may not cover it. Report quickly anyway. See the <a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI guide</a>.</p>
<h2 id="watch-for-the-second-scam">Watch for the second scam</h2>
<p>Ignore anyone offering to recover your money for a fee.</p>
<h2 id="related-guides">Related guides</h2>
<ul><li><a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI fraud complaint and refund deadlines</a></li><li><a href="/scam-help/whatsapp-scams/">Common WhatsApp scams</a></li><li><a href="/scam-help/report-cyber-fraud/">How to report cyber fraud</a></li></ul>
<p><a href="/scam-help/about/">How our scam help guides are checked</a></p>
<aside class="sh-author" aria-label="About this guide"><div class="sh-author-head"><div class="sh-author-badge" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 64 64" focusable="false"><rect width="64" height="64" rx="12" fill="#DC2626"/><g fill="#fff"><rect x="14" y="16" width="7" height="32"/><rect x="14" y="16" width="18" height="7"/><rect x="14" y="30" width="14" height="6"/><rect x="36" y="16" width="7" height="32"/><rect x="36" y="16" width="18" height="7"/><rect x="36" y="30" width="14" height="6"/></g></svg></div><div><p class="sh-author-name">Written by the <a href="/about/">kolkataff.mobi editorial team</a></p><p class="sh-author-meta">Published 22 December 2026 &middot; Independent, non-affiliated help guide for readers in India</p></div></div><p class="sh-author-bio">kolkataff.mobi is an independent publisher based in West Bengal. The scam help guides are compiled from Government of India sources (I4C, cybercrime.gov.in, Sanchar Saathi), RBI directions on customer liability, and the platforms' own safety help pages, and are cross-checked against each other before publishing. We do not take payments from anyone and we never offer to recover money. See our <a href="/scam-help/about/">About the scam help guides</a> page or email <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a> to report a correction.</p></aside>
<p class="sh-disclaimer"><strong>Not the police, not a bank, not a legal service.</strong> This is an independent public-interest help page. We do not take payments and we do not offer money-recovery services — anyone contacting you claiming to be from this site and asking for a fee is a scammer. The only official reporting channels in India are <strong>1930</strong>, <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>, and <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a>.</p>
</section>`
  },

  'scam-help/olx-qr-code-scam': {
    title: "OLX Scam: Never Scan a QR Code to Receive Money",
    description: "Selling on OLX and a buyer sent a QR code? Don't scan it. How the trick works, warning signs, and what to do if money left your account.",
    h1: "OLX scam: you never scan a QR code to get money",
    bodyHtml: `<section aria-labelledby="page-title">
<figure class="sh-hero"><picture><source srcset="/scam-help/olx-qr-code-scam.svg" type="image/svg+xml"><img src="/scam-help/olx-qr-code-scam.png" width="1600" height="900" alt="OLX QR code scam — scanning a QR code sends money, it does not receive money" loading="lazy"></picture></figure>
<p><a href="/scam-help/">Scam help</a></p>
<p><strong>If a buyer sends you a QR code so they can pay you, stop.</strong> Scanning a QR code is for sending money, not receiving it. You also don't need to enter your UPI PIN or an OTP to receive money.</p>
<p>Already lost money? Jump to <a href="#money-left-your-account">what to do now</a>.</p>
<h2 id="how-the-qr-code-trick-works">How the QR code trick works</h2>
<ol><li>You post something for sale. A "buyer" agrees to your price quickly.</li><li>They say they can't visit, often because they are posted far away in the army or paramilitary.</li><li>They send a screenshot that shows a payment. It is fake.</li><li>When you say nothing arrived, they blame a technical problem and send a QR code.</li><li>You scan it and enter your UPI PIN. Money leaves your account.</li><li>They say it was a mistake and send another code to "return double". You lose money again.</li></ol>
<h2 id="warning-signs">Warning signs</h2>
<div class="sh-table-wrap"><table class="sh-table"><caption class="visually-hidden">Warning signs</caption><thead><tr><th>Sign</th><th>What it usually means</th></tr></thead><tbody><tr><td>Agrees to your price without seeing the item</td><td>Not a real buyer</td></tr><tr><td>Shows an army or other official ID</td><td>Meant to win your trust; it may be fake or stolen</td></tr><tr><td>Sends a QR code or payment link "to pay you"</td><td>They want you to send money</td></tr><tr><td>Asks for your PIN or OTP</td><td>Never share either</td></tr><tr><td>Rushes you</td><td>Pressure stops you checking</td></tr><tr><td>Payment screenshot, but no money in your account</td><td>Trust your bank statement, not the picture</td></tr></tbody></table></div>
<h2 id="buying-not-selling">Buying, not selling?</h2>
<p>Don't pay an advance for something you have not seen. A seller who asks for a booking or delivery fee first may disappear with it.</p>
<h2 id="before-you-deal">Before you deal</h2>
<ul><li>Meet in person in a public place.</li><li>Check your bank balance or statement before handing over the item.</li><li>Don't scan codes or open links from the other person.</li><li>Check who you are dealing with.</li></ul>
<h2 id="money-left-your-account">Money left your account</h2>
<ol><li><strong>Call your bank</strong> and report the transaction. Note the complaint number.</li><li><strong>Call 1930</strong> or report at <a href="https://cybercrime.gov.in" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>.</li><li><strong>Save proof:</strong> the advert, chat, phone number, QR code, screenshots and transaction ID.</li><li><strong>Visit your nearest police station</strong> with that proof.</li><li>Stop talking to the scammer. Don't scan anything to "get it back".</li></ol>
<h2 id="can-you-get-the-money-back">Can you get the money back?</h2>
<p>Sometimes, but don't count on it. If you entered your PIN yourself because someone fooled you, bank refund rules may not cover it. Report the same day anyway. See the <a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI fraud complaint guide</a> for deadlines, compensation and a letter to your bank.</p>
<h2 id="common-questions">Common questions</h2>
<p><strong>Is OLX itself safe?</strong> Many deals are genuine. The risk is the person on the other side, so keep the checks above.</p>
<h2 id="related-guides">Related guides</h2>
<ul><li><a href="/scam-help/report-cyber-fraud/upi-fraud-complaint/">UPI fraud complaint and refund deadlines</a></li><li><a href="/scam-help/whatsapp-scams/verification-code-scam/">WhatsApp verification code scam</a></li><li><a href="/scam-help/report-cyber-fraud/">How to report cyber fraud</a></li></ul>
<p><a href="/scam-help/about/">How our scam help guides are checked</a></p>
<aside class="sh-author" aria-label="About this guide"><div class="sh-author-head"><div class="sh-author-badge" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 64 64" focusable="false"><rect width="64" height="64" rx="12" fill="#DC2626"/><g fill="#fff"><rect x="14" y="16" width="7" height="32"/><rect x="14" y="16" width="18" height="7"/><rect x="14" y="30" width="14" height="6"/><rect x="36" y="16" width="7" height="32"/><rect x="36" y="16" width="18" height="7"/><rect x="36" y="30" width="14" height="6"/></g></svg></div><div><p class="sh-author-name">Written by the <a href="/about/">kolkataff.mobi editorial team</a></p><p class="sh-author-meta">Published 22 December 2026 &middot; Independent, non-affiliated help guide for readers in India</p></div></div><p class="sh-author-bio">kolkataff.mobi is an independent publisher based in West Bengal. The scam help guides are compiled from Government of India sources (I4C, cybercrime.gov.in, Sanchar Saathi), RBI directions on customer liability, and the platforms' own safety help pages, and are cross-checked against each other before publishing. We do not take payments from anyone and we never offer to recover money. See our <a href="/scam-help/about/">About the scam help guides</a> page or email <a href="mailto:contact@kolkataff.mobi">contact@kolkataff.mobi</a> to report a correction.</p></aside>
<p class="sh-disclaimer"><strong>Not the police, not a bank, not a legal service.</strong> This is an independent public-interest help page. We do not take payments and we do not offer money-recovery services — anyone contacting you claiming to be from this site and asking for a fee is a scammer. The only official reporting channels in India are <strong>1930</strong>, <a href="https://cybercrime.gov.in/" rel="nofollow noopener" target="_blank">cybercrime.gov.in</a>, and <a href="https://sancharsaathi.gov.in/sfc/" rel="nofollow noopener" target="_blank">Sanchar Saathi Chakshu</a>.</p>
</section>`
  }
};

module.exports = {
  ENTITY_ALIASES,
  DEFINITIONAL_PARA,
  NON_AFFILIATION,
  BENGALI_SUMMARY,
  BENGALI_INTRO_H2,
  BENGALI_INTRO_PARA,
  HOMEPAGE_SECTIONS,
  FAQ_CORE,
  FAQ_MORE,
  OLD_RESULTS_INTRO,
  OLD_RESULTS_LINKS,
  OLD_RESULTS_FAQ,
  SAME_AS_PROFILES,
  PAGES
};