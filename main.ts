// Cerita Pendek Terbaik untuk Animasi AI — "Bulan dalam Ember"
// Program ini menulis satu cerita pendek berbahasa Indonesia (maks 1000 karakter)
// ke /output/entry.txt, sesuai aturan kompetisi.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY = `Di desa nelayan kecil, tinggal Bimo, bocah tujuh tahun, dan ibunya yang buta sejak lahir. Setiap malam purnama, Bimo duduk di dermaga dan mendengarkan para nelayan bercerita tentang bulan: bulat, terang, seperti piring perak di langit.

Suatu malam, Bimo melihat pantulan bulan bergetar di dalam ember airnya. Dengan hati-hati ia mengangkat ember itu, berjalan pulang tanpa menumpahkan setetes pun, dan meletakkannya di pangkuan ibunya.

"Bu, ini bulan," bisiknya. "Pegang. Hangat, kan?"

Ibunya menyentuh permukaan air yang dingin, lalu tersenyum. "Bulanmu hangat, Nak," katanya pelan. Setetes air mata jatuh dan membuat riak kecil—bulan di dalam ember itu bergoyang, seolah mengangguk.

Malam itu, untuk pertama kalinya, ibu Bimo "melihat" bulan. Bukan dengan mata, tapi dengan tangan anaknya yang tak pernah menyerah membawakan langit pulang.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
console.log(`Wrote /output/entry.txt (${[...STORY].length} characters)`);
