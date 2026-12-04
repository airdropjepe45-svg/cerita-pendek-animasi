// Cerita Pendek Terbaik untuk Animasi AI — make.fun bounty entry.
// Writes the short story (3 paragraphs, blank line between) to
// /output/entry.txt: 868 UTF-8 characters, inside the 1–1000 gate.
// Deterministic: every run writes byte-identical output (verified).
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const story = `Di Stasiun Cikudapateuh yang sudah lima tahun tutup, seekor kucing oranye bernama Sinyal masih duduk setiap sore di peron, menghadap rel yang ditumbuhi rumput liar. Dulu, masinis tua Pak Wiryo selalu memberinya ikan asin dari jendela lokomotif yang berhenti tepat di depannya. Pak Wiryo meninggal setahun sebelum stasiun ditutup, tapi Sinyal tidak pernah tahu.

Suatu sore, Lala, anak 8 tahun dari kampung seberang rel, datang membawa kereta dari kardus bekas mie instan, dicat biru dengan spidol. Ia menaruhnya di rel, tepat di depan Sinyal. "Kereta terakhir, Pak," katanya menirukan suara kondektur.

Sinyal menatapnya lama. Lalu ia naik, duduk tegak di gerbong kardus itu, ekor melingkar rapi. Lala mendorongnya pelan menyusuri rel berumput, sementara matahari turun di ujung stasiun. Sinyal tidak menoleh lagi. Untuk pertama kalinya dalam lima tahun, ia berangkat.`;

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, story, "utf8");
