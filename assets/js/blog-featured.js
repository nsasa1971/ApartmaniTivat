// ============================================================
//  ISTAKNUTI ČLANCI (SEO): prikazuju se prvi na /blog/ i u sekciji "Savjeti" na početnoj.
//  H1 = naslov kartice i naslov stranice članka (jedini izvor; koristi ga i blog-seo.js).
//  `guideCards` su samo podaci za kartice vodiča (cijeli tekst je u guides-content.js, da
//  početna ne učitava duge tekstove); test provjerava da se slažu sa guides-content.js.
// ============================================================
import { guideSlugs } from './blog-content.js';

export const featuredIds = ['vodic-tivat', 'plaze-lustica', 'vodic-budva'];

export const H1 = {
  "vodic-tivat": {
    sr: "Šta videti u Tivtu: vodič kroz znamenitosti i plan za jedan dan",
    en: "What to See in Tivat: Sights, Tips and a One-Day Plan",
    ru: "Что посмотреть в Тивате: достопримечательности и план на день",
  },
  "plaze-lustica": {
    sr: "Najljepše plaže u Tivtu i okolini",
    en: "Tivat Beaches: the Best Beaches in and around Tivat, Montenegro",
    ru: "Пляжи Тивата: лучшие пляжи в Тивате и окрестностях",
  },
  "vodic-budva": {
    sr: "Tivat – Budva: kako doći i šta videti u Budvi (izlet za jedan dan)",
    en: "Tivat to Budva: How to Get There and What to See in a Day",
    ru: "Тиват — Будва: как добраться и что посмотреть за день",
  },
};

export const guideCards = {
  "vodic-tivat": {
    id: "vodic-tivat",
    image: {"src":"assets/img/sight-1.jpg","width":1024,"height":768},
    sr: { slug: guideSlugs.tivat.sr, excerpt: "Od rive Pine i marine Porto Montenegro do starog sela Gornja Lastva: sve što vrijedi vidjeti u Tivtu, uz praktične savjete i plan za jedan dan.", imageAlt: "Tivat" },
    en: { slug: guideSlugs.tivat.en, excerpt: "From the Pine waterfront and Porto Montenegro marina to the old village of Gornja Lastva: everything worth seeing in Tivat, with practical tips and a one-day plan.", imageAlt: "Tivat" },
    ru: { slug: guideSlugs.tivat.ru, excerpt: "От набережной Пине и марины Порто Монтенегро до старой деревни Горня-Ластва: всё, что стоит увидеть в Тивате, практические советы и план на один день.", imageAlt: "Тиват" },
  },
  "vodic-budva": {
    id: "vodic-budva",
    image: {"src":"assets/img/sight-3.jpg","width":1024,"height":768},
    sr: { slug: guideSlugs.budva.sr, excerpt: "Antički Stari grad, pješčane plaže, ostrvo Sveti Nikola i Sveti Stefan: vodič za izlet iz Tivta, uz savjete o gužvama, parkingu i plan za jedan dan.", imageAlt: "Budva" },
    en: { slug: guideSlugs.budva.en, excerpt: "An ancient Old Town, sandy beaches, Sveti Nikola island and Sveti Stefan: a guide for a day trip from Tivat, with tips on traffic, parking and a one-day plan.", imageAlt: "Budva" },
    ru: { slug: guideSlugs.budva.ru, excerpt: "Древний Старый город, песчаные пляжи, остров Святой Николай и Свети-Стефан: путеводитель для поездки из Тивата, советы о пробках и парковке и план на день.", imageAlt: "Будва" },
  },
};
