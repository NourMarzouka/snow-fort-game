# قلعة الثلج — Snow Fort

لعبة لتعليم الأطفال (حوالي ٥ سنوات) قراءة المقاطع العربية ثم تركيب الكلمات. يسمع الطفل مقطعًا ويضغط البطاقة المكتوب عليها، فتخرج وحدته إلى ملعب الثلج لتغطّي قلعة «الدبّ القطبي» بالثلج. لا عنف: من تصيبه كرة ثلج يتزحلق ويعود إلى بيته. ويجمع الطفل قطعًا نقدية يبني بها قلعته الخاصة.

A game for children around age 5 to read Arabic syllables and then build words. The child hears a syllable and taps the card that has it written on it. The card's unit goes onto the snow field to cover the polar bear's fort with snow. There is no violence: anyone hit by a snowball slides back home. The child also earns coins to build their own fort.

🤍 تصميم: نور الدين صلاح — صدقة جارية عن والديه، غفر الله لهما
Designed by Nour Eldin Salah — a sadaqah jariyah for his parents, may God forgive them.

## العب / Play

▶️ **العب مباشرة في المتصفح / Play in the browser:** https://nourmarzouka.github.io/snow-fort-game/
🎮 **كل الألعاب / All the games:** https://nourmarzouka.github.io/kids-learning-games/

⬇️ **تحميل للعب بدون إنترنت / Download for offline play:** https://nourmarzouka.github.io/snow-fort-game/portable/SnowFort.html

بدون إنترنت: افتح الملف [`portable/SnowFort.html`](portable/SnowFort.html) في أي متصفح.
Offline: open [`portable/SnowFort.html`](portable/SnowFort.html) in any browser.

## ما في اللعبة / What's inside

- **8 fields, in teaching order.** Each one opens after the one before it is won:

  | # | Field | What the child learns |
  |---|---|---|
  | 1 | قرية الثلج | long vowel with alif (بَا) |
  | 2 | الغابة البيضاء | long vowel with waw (بُو) |
  | 3 | سفح الجبل | long vowel with ya (بِي) |
  | 4 | البحيرة المتجمّدة | the three long vowels on the same letter |
  | 5 | الجبل العالي | sukun (مِنْ، قُلْ) |
  | 6 | ليلة النجوم | words of two syllables (قَ‑لَمْ) |
  | 7 | مهرجان الثلج | words of three syllables (كَ‑تَ‑بَ) |
  | 8 | قلعة الدبّ | all the words |

- **No one-letter syllable is ever said on its own.** We tried every voice we had, and none says «بَ» alone clearly. So the game starts with two-letter syllables, and the short vowels are learned inside words.
- **Syllable cards:**
  - In the first fields, letters that look alike are never in the hand together.
  - From field 4, the hand often shows the same letter with different long vowels, so the child has to listen to the vowel.
- **Word fields:**
  - The child sees the picture and hears the whole word.
  - The next syllable is hidden (؟), and the child finds it among cards with the same letter and other vowels (قَ / قُ / قِ).
  - After two wrong tries, the syllable is shown.
  - A finished word brings a snow storm onto the bear's fort.
- **No guessing:**
  - A wrong card freezes all the cards for a moment, a little longer after each wrong try in a row.
  - A coin is earned only when the right card is found on the first try.
- **Cards:**
  - ⛄ snowman
  - 🧒 thrower
  - 🛷 sled
  - 🧊 ice pond
  - 🎈 balloon kids
  - 🌨️ snow storm
  - 🎁 snow box

  A new card comes in a chest after each of the first five fields.
- **Snow energy:** cards cost snow energy. A right card that cannot be paid for yet waits (⏳) and goes out by itself.
- **The bear:** it may only spend part of what the child has spent. A quick reader wins in about 1½ minutes, and a slow reader is never run over.
- **Voices:**
  - Every sentence, syllable and word is recorded with HUMAIN Voice «mul_abdulaziz», chosen by ear.
  - Abdulaziz says ق like "g", so anything with ق is said by Zariyah, the voice of the other games.
  - A syllable is said twice («بَا، بَا»).
  - Praise uses only أحسنت، بارع، مجتهد.
- **Parents area:** press and hold «للأهل» on the home screen. It has the play-time setting, which is shared with the other games, and lets you erase progress.

## ⚠️ تنبيه وإخلاء مسؤولية / Disclaimer

صُمّمت هذه اللعبة بعناية، لكنها قد تحتوي على أخطاء في النطق أو الكتابة أو المحتوى، فالأصوات مولّدة بالحاسوب. إن وجدتم خطأً فأخبرونا لنصلحه عبر [GitHub Issues](https://github.com/NourMarzouka/snow-fort-game/issues). تُقدَّم اللعبة كما هي، دون أي ضمان، والمصمّم غير مسؤول عن طريقة استخدامها ولا عن أي عواقب أو أضرار تنتج عن استخدامها. يُستحسن أن يلعب الأطفال تحت إشراف الأهل، وألّا تكون اللعبة بديلًا عن المعلّم.

This game was made with care, but it may contain mistakes in pronunciation, spelling or content; the voices are computer-generated. If you find a mistake, please tell us through [GitHub Issues](https://github.com/NourMarzouka/snow-fort-game/issues) so we can fix it. The game is provided as is, without any warranty, and the designer is not responsible for how it is used or for any consequences or harm resulting from its use. Children should play under parental supervision, and the game is not a replacement for a teacher.

## للمطوّرين / For developers

- `index.html` is the whole game. The syllables, words, fields, cards and sentences are between `/*VOICE-DATA-START*/` and `/*VOICE-DATA-END*/`.
- To record new sentences:
  1. `node tools/list_phrases.js`
  2. `python tools/make_voices.py` (it needs `HUMAIN_VOICE_API_KEY`)
- `node tools/build_single.js` builds the offline file. It needs ffmpeg.
