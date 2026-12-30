// ============================================================
//  SEO dorada članaka koji ciljaju konkretne pretrage (Search Console):
//   - "šta videti u Tivtu" / "tivat šta videti"  → vodic-tivat
//   - "tivat beach(es)", "tivat montenegro beaches" → plaze-lustica
//   - "budva tivat"                                  → vodic-budva
//  Polja po jeziku: seoTitle (≤ 60 znakova, <title> bez naziva brenda), h1, description (≤ 155),
//  faq (3–4 pitanja → vidljiv blok + FAQPage JSON-LD), insert (novi blokovi teksta).
//  Polje `related` (ID-jevi članaka) određuje kartice "Pročitajte i" na kraju članka.
//
//  Naslov i H1 koriste pretragu u obliku u kojem je korisnici ukucavaju ("Šta videti u Tivtu", ekavica);
//  tekst članka ostaje na crnogorskom (ijekavica). Činjenice o udaljenostima su iz content.js
//  (plaža ~300 m, marketi ~50 m, restoran ~70 m, Porto Montenegro ~1 km, Kalardovo ~2 km,
//  Kotor ~15 min i Budva ~30 min vožnje od apartmana); ostalo je preuzeto iz postojećih članaka.
//  POTVRDITI (vlasnik): parking (TQ Plaza), vremena gužve i autobuske veze – iz ranijeg teksta članaka.
//
//  `insert`: [indeks, ...blokovi] – blokovi se ubacuju POSLIJE bloka sa tim indeksom u izvornom
//  članku (isti indeksi u sva tri jezika, pa raspored blokova ostaje isti).
// ============================================================

export const MODIFIED = '2026-12-30';

export const seo = {
  // ---------------------------------------------------------------- šta videti u Tivtu
  'vodic-tivat': {
    modified: MODIFIED,
    related: ['plaze-lustica', 'vodic-kotor', 'vodic-budva'],
    sr: {
      seoTitle: 'Šta videti u Tivtu: znamenitosti i plan za jedan dan',
      h1: 'Šta videti u Tivtu: vodič kroz znamenitosti i plan za jedan dan',
      description:
        'Šta videti u Tivtu: Porto Montenegro, Buća-Luković, podmornica „Heroj“, gradski park i Gornja Lastva. Praktični savjeti i plan za jedan dan.',
      insert: [
        [11, ['h2', 'Znamenitosti Tivta i naši apartmani u Bonićima'], ['p', 'Naši apartmani nalaze se u Bonićima u Tivtu. Plaža je udaljena oko 300 m, dva velika marketa oko 50 m, restoran oko 70 m, a Porto Montenegro oko 1 km. Autobuska stanica i taksi stajalište su u neposrednoj blizini, pa se Tivat lako obilazi bez dugih vožnji. Za izlete u Kotor (oko 15 minuta vožnje od apartmana) i Budvu (oko 30 minuta) pogledajte i naše vodiče.']],
      ],
      faqTitle: 'Česta pitanja: šta videti u Tivtu',
      faq: [
        { q: 'Šta videti u Tivtu za jedan dan?', a: 'Ujutru kafa na rivi Pine, šetnja Velikim gradskim parkom i obilazak podmornice „Heroj“. Poslijepodne ručak u marini Porto Montenegro i kupanje na plaži Plavi horizonti ili na Ponti Seljanovo. Uveče kratka vožnja do Gornje Lastve zbog zalaska sunca nad zalivom.' },
        { q: 'Da li je u Tivtu potreban automobil?', a: 'Za boravak u samom gradu nije: Tivat je ravan, a većina sadržaja je dostupna pješice. Automobil ili taksi znatno olakšavaju izlete na Luštici, do Gornje Lastve i u okolna mjesta. Autobuska stanica i taksi stajalište su u neposrednoj blizini naših apartmana.' },
        { q: 'Koliko su vaši apartmani udaljeni od plaže i Porto Montenegra?', a: 'Apartmani su u Bonićima u Tivtu. Plaža je udaljena oko 300 m, dva velika marketa oko 50 m, restoran oko 70 m, a Porto Montenegro oko 1 km.' },
        { q: 'Gdje se parkira u Tivtu?', a: 'Veliki gradski parkinzi nalaze se kod rive Pine, u blizini parka, i u Porto Montenegru (garaže i otvoreni prostori koji se naplaćuju po satu). U jeku sezone preporučuje se korišćenje tih parkinga jer je ulična mjesta teže pronaći.' },
      ],
    },
    en: {
      seoTitle: 'What to See in Tivat: Sights & a One-Day Plan',
      h1: 'What to See in Tivat: Sights, Tips and a One-Day Plan',
      description:
        'What to see in Tivat, Montenegro: Porto Montenegro, Buća-Luković, the submarine “Heroj”, the town park and Gornja Lastva, plus a one-day plan.',
      insert: [
        [11, ['h2', 'Tivat’s sights and our apartments in Bonići'], ['p', 'Our apartments are in Bonići, Tivat. The beach is about 300 m away, two large supermarkets about 50 m, a restaurant about 70 m and Porto Montenegro about 1 km. The bus station and taxi rank are close by, so Tivat is easy to explore without long drives. For day trips to Kotor (about 15 minutes by car from the apartments) and Budva (about 30 minutes), see our guides as well.']],
      ],
      faqTitle: 'FAQ: what to see in Tivat',
      faq: [
        { q: 'What can you see in Tivat in one day?', a: 'Start with coffee on the Pine waterfront, a stroll through the Large Town Park and a visit to the submarine “Heroj”. In the afternoon have lunch at the Porto Montenegro marina and swim at Plavi Horizonti beach or Ponta Seljanovo. In the evening take a short drive to Gornja Lastva for the sunset over the bay.' },
        { q: 'Do you need a car in Tivat?', a: 'Not for a stay in the town itself: Tivat is flat and most things are within walking distance. A car or taxi makes day trips to Luštica, Gornja Lastva and nearby towns much easier. The bus station and taxi rank are close to our apartments.' },
        { q: 'How far are your apartments from the beach and Porto Montenegro?', a: 'The apartments are in Bonići, Tivat. The beach is about 300 m away, two large supermarkets about 50 m, a restaurant about 70 m and Porto Montenegro about 1 km.' },
        { q: 'Where can you park in Tivat?', a: 'There are large public car parks by the Pine waterfront, near the park, and in Porto Montenegro (garages and open lots charged by the hour). In peak season it is best to use these central car parks because street spaces are harder to find.' },
      ],
    },
    ru: {
      seoTitle: 'Что посмотреть в Тивате: достопримечательности и план',
      h1: 'Что посмотреть в Тивате: достопримечательности и план на день',
      description:
        'Что посмотреть в Тивате: Порто Монтенегро, Буча-Лукович, подводная лодка «Герой», городской парк и Горня-Ластва. Советы и план на один день.',
      insert: [
        [11, ['h2', 'Достопримечательности Тивата и наши апартаменты в Боничи'], ['p', 'Наши апартаменты находятся в Боничи, в Тивате. Пляж примерно в 300 м, два больших магазина — примерно в 50 м, ресторан — примерно в 70 м, а Порто Монтенегро — примерно в 1 км. Автобусная станция и стоянка такси рядом, поэтому Тиват легко осмотреть без долгих поездок. Для поездок в Котор (около 15 минут на машине от апартаментов) и Будву (около 30 минут) смотрите также наши путеводители.']],
      ],
      faqTitle: 'Вопросы и ответы: что посмотреть в Тивате',
      faq: [
        { q: 'Что посмотреть в Тивате за один день?', a: 'Утром — кофе на набережной Пине, прогулка по Большому городскому парку и осмотр подводной лодки «Герой». Днём — обед в марине Порто Монтенегро и купание на пляже Плави-Хоризонти или Понта-Сельяново. Вечером — короткая поездка в Горня-Ластву, чтобы встретить закат над заливом.' },
        { q: 'Нужна ли в Тивате машина?', a: 'Для отдыха в самом городе — нет: Тиват ровный, и большинство мест рядом пешком. Машина или такси заметно упрощают поездки на Луштицу, в Горня-Ластву и в соседние города. Автобусная станция и стоянка такси находятся рядом с нашими апартаментами.' },
        { q: 'Как далеко ваши апартаменты от пляжа и Порто Монтенегро?', a: 'Апартаменты находятся в Боничи, в Тивате. Пляж примерно в 300 м, два больших магазина — примерно в 50 м, ресторан — примерно в 70 м, а Порто Монтенегро — примерно в 1 км.' },
        { q: 'Где парковаться в Тивате?', a: 'Большие городские парковки находятся у набережной Пине, рядом с парком, и в Порто Монтенегро (гаражи и открытые площадки с почасовой оплатой). В разгар сезона лучше пользоваться этими центральными парковками, потому что места на улицах найти труднее.' },
      ],
    },
  },

  // ---------------------------------------------------------------- tivat beaches
  'plaze-lustica': {
    modified: MODIFIED,
    related: ['vodic-tivat', 'porodice', 'kako-doci'],
    sr: {
      seoTitle: 'Plaže u Tivtu: najljepše plaže u okolini i na Luštici',
      h1: 'Najljepše plaže u Tivtu i okolini',
      description:
        'Plaže u Tivtu i na Luštici: Plavi horizonti, Kalardovo, Župa, Almara i Ponta Seljanovo. Koje su pješčane, šta je za djecu i kako izbjeći gužvu.',
      insert: [
        [0, ['h2', 'Plaže blizu naših apartmana'], ['p', 'Od naših apartmana u Bonićima do plaže je oko 300 m, a dva velika marketa i restoran su na oko 50 m, odnosno 70 m.'], ['p', 'Kalardovo je pješčana izletnička plaža duga oko 250 m, na oko 2 km od apartmana, blizu aerodroma i Ostrva cvijeća. More je plitko, pa je pogodna za malu djecu, a ispred plaže je parking. Do nje ne ide autobus, pa su potrebni automobil ili taksi.'], ['p', 'Plaža Župa je mala pješčana plaža (oko 70 m) u mirnoj uvali odmah prije ulaza u Tivat s južne strane, uz gustu borovu šumu koja daje hladovinu.']],
        [2, ['p', 'Plaža je pješčana, duga oko 350 m, potpuno uređena (tuševi i toaleti), a u blizini su ugostiteljski objekti, sportski tereni i parking.']],
      ],
      faqTitle: 'Česta pitanja o plažama u Tivtu',
      faq: [
        { q: 'Koje su najbolje plaže u okolini Tivta?', a: 'Plavi horizonti (pješčana uvala, idealna za porodice), Almara u uvali Oblatno (šljunkovita uvala sa ležaljkama i restoranom), Ponta Seljanovo i Donja Lastva (kupanje u samom Tivtu) te Žanjice i Mirišta na vrhu Luštice (bijeli oblutci i taksi brodić do Plave špilje i ostrva Mamula).' },
        { q: 'Koje su plaže u Tivtu pješčane?', a: 'Pješčane su Plavi horizonti (oko 350 m, sitan pijesak i plitko more), Kalardovo (oko 250 m) i mala plaža Župa (oko 70 m). Almara, Ponta Seljanovo, Žanjice i Mirišta su šljunkovite.' },
        { q: 'Koja je plaža najbolja za djecu?', a: 'Plavi horizonti: sitan pijesak, dug plićak i postepen ulazak u more, uz hladovinu borove i maslinove šume. Kalardovo je takođe plitko i pogodno za malu djecu.' },
        { q: 'Ima li plaža blizu vaših apartmana?', a: 'Plaža je udaljena oko 300 m od apartmana u Bonićima. Kalardovo, pješčana plaža pored aerodroma sa parkingom, nalazi se na oko 2 km (do nje ne ide autobus).' },
      ],
    },
    en: {
      seoTitle: 'Tivat Beaches: Best Beaches Near Tivat, Montenegro',
      h1: 'Tivat Beaches: the Best Beaches in and around Tivat, Montenegro',
      description:
        'Tivat beaches in Montenegro: Plavi Horizonti, Kalardovo, Župa, Almara and Ponta Seljanovo. Which are sandy, best for kids, and how to avoid crowds.',
      insert: [
        [0, ['h2', 'Beaches close to our apartments'], ['p', 'From our apartments in Bonići it is about 300 m to the beach, and two large supermarkets and a restaurant are about 50 m and 70 m away.'], ['p', 'Kalardovo is a sandy excursion beach about 250 m long, roughly 2 km from the apartments, close to the airport and the Island of Flowers. The sea is shallow, which suits small children, and there is parking in front of the beach. There is no bus service, so you need a car or a taxi.'], ['p', 'Župa is a small sandy beach (about 70 m) in a quiet bay just before the entrance to Tivat from the south, next to a dense pine forest that gives natural shade.']],
        [2, ['p', 'The beach is sandy, about 350 m long and fully equipped (showers and toilets), with cafés and restaurants, sports courts and parking nearby.']],
      ],
      faqTitle: 'FAQ: beaches in Tivat',
      faq: [
        { q: 'What are the best beaches near Tivat?', a: 'Plavi Horizonti (a sandy bay, ideal for families), Almara in Oblatno bay (a pebbly cove with sun loungers and a restaurant), Ponta Seljanovo and Donja Lastva (swimming in Tivat itself), and Žanjice and Mirišta at the tip of Luštica (white pebbles and a taxi boat to the Blue Cave and Mamula island).' },
        { q: 'Which beaches in Tivat are sandy?', a: 'Plavi Horizonti (about 350 m, fine sand and shallow water), Kalardovo (about 250 m) and the small Župa beach (about 70 m) are sandy. Almara, Ponta Seljanovo, Žanjice and Mirišta are pebbly.' },
        { q: 'Which beach is best for children?', a: 'Plavi Horizonti: fine sand, long shallows and a gradual entry into the sea, with shade from pine and olive woods. Kalardovo is also shallow and suits small children.' },
        { q: 'Is there a beach near your apartments?', a: 'The beach is about 300 m from the apartments in Bonići. Kalardovo, a sandy beach next to the airport with parking, is about 2 km away (no bus service).' },
      ],
    },
    ru: {
      seoTitle: 'Пляжи Тивата: лучшие пляжи рядом с Тиватом и на Луштице',
      h1: 'Пляжи Тивата: лучшие пляжи в Тивате и окрестностях',
      description:
        'Пляжи Тивата и Луштицы: Плави-Хоризонти, Калардово, Жупа, Альмара и Понта-Сельяново. Где песок, куда с детьми и как избежать толп.',
      insert: [
        [0, ['h2', 'Пляжи рядом с нашими апартаментами'], ['p', 'От наших апартаментов в Боничи до пляжа около 300 м, а два больших магазина и ресторан находятся примерно в 50 и 70 м.'], ['p', 'Калардово — песчаный пляж для однодневных поездок длиной около 250 м, примерно в 2 км от апартаментов, недалеко от аэропорта и острова Цветов. Море мелкое, поэтому он подходит для маленьких детей, а перед пляжем есть парковка. Автобус сюда не ходит, нужны машина или такси.'], ['p', 'Жупа — небольшой песчаный пляж (около 70 м) в тихой бухте сразу перед въездом в Тиват с юга, рядом с густым сосновым лесом, который даёт естественную тень.']],
        [2, ['p', 'Пляж песчаный, длиной около 350 м, полностью благоустроенный (души и туалеты); рядом кафе и рестораны, спортивные площадки и парковка.']],
      ],
      faqTitle: 'Вопросы и ответы: пляжи Тивата',
      faq: [
        { q: 'Какие пляжи рядом с Тиватом самые лучшие?', a: 'Плави-Хоризонти (песчаная бухта, идеальна для семей), Альмара в бухте Облатно (галечная бухта с шезлонгами и рестораном), Понта-Сельяново и Доня-Ластва (купание прямо в Тивате), а также Жаньице и Мириште на краю Луштицы (белая галька и лодка-такси до Голубой пещеры и острова Мамула).' },
        { q: 'Какие пляжи в Тивате песчаные?', a: 'Песчаные — Плави-Хоризонти (около 350 м, мелкий песок и мелководье), Калардово (около 250 м) и небольшой пляж Жупа (около 70 м). Альмара, Понта-Сельяново, Жаньице и Мириште — галечные.' },
        { q: 'Какой пляж лучше для детей?', a: 'Плави-Хоризонти: мелкий песок, длинное мелководье и постепенный вход в море, тень от соснового и оливкового леса. Калардово тоже мелкое и подходит для маленьких детей.' },
        { q: 'Есть ли пляж рядом с вашими апартаментами?', a: 'Пляж находится примерно в 300 м от апартаментов в Боничи. Калардово — песчаный пляж рядом с аэропортом с парковкой — примерно в 2 км (автобус не ходит).' },
      ],
    },
  },

  // ---------------------------------------------------------------- budva tivat
  'vodic-budva': {
    modified: MODIFIED,
    related: ['vodic-kotor', 'izlet-njegusi', 'vodic-tivat'],
    sr: {
      seoTitle: 'Tivat – Budva: izlet iz Tivta, put i šta videti u Budvi',
      h1: 'Tivat – Budva: kako doći i šta videti u Budvi (izlet za jedan dan)',
      description:
        'Tivat – Budva: oko 30 minuta vožnje od naših apartmana. Autobus ili auto, gužve, parking, Stari grad, Mogren i plan izleta za jedan dan.',
      insert: [
        [0, ['h2', 'Tivat – Budva: koliko traje put i kako doći'], ['p', 'Budva je od naših apartmana u Tivtu udaljena oko 30 minuta vožnje; od samog Tivta to je oko 22–25 km južno magistralom, a u gužvi put može potrajati do 40 minuta. Lokalni autobusi saobraćaju prema Budvi, naročito često ljeti, a autobuska stanica i taksi stajalište su u neposrednoj blizini apartmana.']],
      ],
      faqTitle: 'Česta pitanja: Tivat – Budva',
      faq: [
        { q: 'Koliko je Budva udaljena od Tivta?', a: 'Oko 22–25 km južno od Tivta. Vožnja magistralom traje oko 30 do 40 minuta, zavisno od saobraćaja; od naših apartmana oko 30 minuta.' },
        { q: 'Kako stići iz Tivta u Budvu bez automobila?', a: 'Lokalni autobusi saobraćaju prema Budvi, naročito često ljeti, a autobuska stanica i taksi stajalište su blizu naših apartmana. Druga opcija je taksi.' },
        { q: 'Kada krenuti iz Tivta da se izbjegne gužva?', a: 'U julu i avgustu su moguće gužve, naročito između 10:00 i 12:00 h i između 18:00 i 20:00 h, kod kružnog toka Kotor/Tivat/Budva i na prilazu Budvi. Preporučuje se polazak prije 09:30 h.' },
        { q: 'Gdje parkirati u Budvi?', a: 'Najbolje opcije su velika podzemna javna garaža kod tržnog centra TQ Plaza i otvorena parkirališta u blizini gradske luke i Slovenske plaže. Ne parkirajte u uskim ulicama blizu Starog grada.' },
      ],
    },
    en: {
      seoTitle: 'Tivat to Budva: Day Trip, Getting There & What to See',
      h1: 'Tivat to Budva: How to Get There and What to See in a Day',
      description:
        'Tivat to Budva is about 30 minutes by car from our apartments. Bus or car, traffic, parking, the Old Town, Mogren and a one-day plan.',
      insert: [
        [0, ['h2', 'Tivat to Budva: how long it takes and how to get there'], ['p', 'Budva is about 30 minutes by car from our apartments in Tivat; from Tivat itself it is roughly 22–25 km south along the main road, and in heavy traffic the drive can take up to 40 minutes. Local buses run to Budva, especially often in summer, and the bus station and taxi rank are right next to the apartments.']],
      ],
      faqTitle: 'FAQ: Tivat to Budva',
      faq: [
        { q: 'How far is Budva from Tivat?', a: 'About 22–25 km south of Tivat. The drive along the main road takes roughly 30 to 40 minutes depending on traffic; from our apartments it is about 30 minutes.' },
        { q: 'How do you get from Tivat to Budva without a car?', a: 'Local buses run to Budva, especially often in summer, and the bus station and taxi rank are close to our apartments. A taxi is the other option.' },
        { q: 'When should you leave Tivat to avoid traffic?', a: 'In July and August traffic jams are possible, especially between 10:00 and 12:00 and between 18:00 and 20:00, around the Kotor/Tivat/Budva roundabout and on the approach to Budva. It is best to set off before 09:30.' },
        { q: 'Where can you park in Budva?', a: 'The best options are the large underground public garage by the TQ Plaza shopping centre and the open car parks near the city port and Slovenska Plaža. Do not try to park in the narrow streets near the Old Town.' },
      ],
    },
    ru: {
      seoTitle: 'Из Тивата в Будву: дорога, поездка на день, что смотреть',
      h1: 'Тиват — Будва: как добраться и что посмотреть за день',
      description:
        'Из Тивата в Будву около 30 минут на машине от наших апартаментов. Автобус или авто, пробки, парковка, Старый город, Могрен и план на день.',
      insert: [
        [0, ['h2', 'Тиват — Будва: сколько ехать и как добраться'], ['p', 'До Будвы от наших апартаментов в Тивате около 30 минут на машине; от самого Тивата это примерно 22–25 км к югу по магистрали, а в пробках дорога может занять до 40 минут. До Будвы ходят местные автобусы, особенно часто летом, а автобусная станция и стоянка такси находятся совсем рядом с апартаментами.']],
      ],
      faqTitle: 'Вопросы и ответы: Тиват — Будва',
      faq: [
        { q: 'Как далеко Будва от Тивата?', a: 'Примерно в 22–25 км к югу от Тивата. Дорога по магистрали занимает около 30–40 минут в зависимости от трафика; от наших апартаментов — около 30 минут.' },
        { q: 'Как добраться из Тивата в Будву без машины?', a: 'До Будвы ходят местные автобусы, особенно часто летом, а автобусная станция и стоянка такси находятся рядом с нашими апартаментами. Другой вариант — такси.' },
        { q: 'Когда выезжать из Тивата, чтобы избежать пробок?', a: 'В июле и августе возможны пробки, особенно с 10:00 до 12:00 и с 18:00 до 20:00, у кругового движения Котор/Тиват/Будва и на подъезде к Будве. Лучше выезжать до 09:30.' },
        { q: 'Где парковаться в Будве?', a: 'Лучшие варианты — большой подземный общественный гараж у торгового центра TQ Plaza и открытые парковки рядом с городским портом и Словенской плажей. Не пытайтесь парковаться на узких улицах возле Старого города.' },
      ],
    },
  },
};

/** Spaja SEO polja u članke; ubacuje nove blokove teksta po `insert` indeksima. */
export function applySeo(posts) {
  return posts.map((post) => {
    const o = seo[post.id];
    if (!o) return post;
    const out = { ...post, modified: o.modified, related: o.related };
    for (const lang of ['sr', 'en', 'ru']) {
      const { insert = [], ...fields } = o[lang];
      const byIndex = new Map(insert.map(([i, ...blocks]) => [i, blocks]));
      const body = post[lang].body.flatMap((block, i) => [block, ...(byIndex.get(i) ?? [])]);
      out[lang] = { ...post[lang], ...fields, body };
    }
    return out;
  });
}
