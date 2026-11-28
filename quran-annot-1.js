/* Colour coding and stories for the Quran stops, part 1 (50% lists 1–5).
   Format of one word: segment/type+segment/type=German. Types: n Nomen (blau), v Verb (rot), p Partikel (grün), pr Pronomen & Fragewort (schwarz).
   Words are separated by " | ". A word starting with * is a word of the list (used for the gap games). A token without "/" is punctuation.
   t: type of each list word, ex: the example ayah of each list word, story: a short story with the words of the list and its ayat. */
Object.assign(window.QURAN_ANNOT ||= {}, {
q1: {
  t: "pr pr pr pr pr pr pr pr pr pr",
  ex: [
    "هَٰذَا/pr=dies | بَلَاغٌ/n=Botschaft | لِّ/p+لنَّاسِ/n=für die Menschen",
    "هَٰذِهِ/pr=dies | نَاقَةُ/n=Kamelstute | ٱللَّهِ/n=Allahs | لَ/p+كُمْ/pr=für euch | آيَةً/n=als Zeichen",
    "أَنبِئُو/v+نِي/pr=teilt Mir mit | بِ/p+أَسْمَاءِ/n=die Namen | هَٰؤُلَاءِ/pr=dieser",
    "ذَٰلِكَ/pr=dies | ٱلْكِتَابُ/n=das Buch | لَا/p=kein | رَيْبَ/n=Zweifel | فِي/p+هِ/pr=darin",
    "تِلْكَ/pr=jene | أُمَّةٌ/n=Gemeinschaft | قَدْ/p=bereits | خَلَتْ/v=ist vergangen",
    "أُولَٰئِكَ/pr=jene | عَلَىٰ/p=auf | هُدًى/n=Rechtleitung | مِّن/p=von | رَّبِّ/n+هِمْ/pr=ihrem Herrn",
    "تَبَارَكَ/v=segensreich ist | ٱلَّذِي/pr=der | بِ/p+يَدِ/n+هِ/pr=in Seiner Hand | ٱلْمُلْكُ/n=die Herrschaft",
    "فَ/p+ٱتَّقُوا۟/v=so hütet euch | ٱلنَّارَ/n=vor dem Feuer | ٱلَّتِي/pr=das | وَقُودُ/n+هَا/pr=sein Brennstoff | ٱلنَّاسُ/n=die Menschen | وَ/p+ٱلْحِجَارَةُ/n=und die Steine",
    "صِرَاطَ/n=den Weg | ٱلَّذِينَ/pr=derjenigen | أَنْعَمْتَ/v=Du hast Gunst erwiesen | عَلَيْ/p+هِمْ/pr=ihnen",
    "مَا/pr=was | فِي/p=in | بُطُونِ/n=den Bäuchen | هَٰذِهِ/pr=dieses | ٱلْأَنْعَامِ/n=Viehs"
  ],
  story: { ar: "فِي ٱلْمَسْجِدِ", de: "In der Moschee", lines: [
    ["*هَٰذَا/pr=das | مَسْجِدٌ/n=Moschee | كَبِيرٌ/n=groß | .", "Das ist eine große Moschee."],
    ["*هَٰذِهِ/pr=das | مَكْتَبَةُ/n=Bibliothek | ٱلْمَسْجِدِ/n=der Moschee | .", "Das ist die Bibliothek der Moschee."],
    ["*هَٰؤُلَاءِ/pr=das (Pl.) | طُلَّابٌ/n=Studenten | يَقْرَؤُونَ/v=sie lesen | ٱلْقُرْآنَ/n=den Quran | .", "Das sind Studenten, die den Quran lesen."],
    ["*ذَٰلِكَ/pr=jener | ٱلرَّجُلُ/n=der Mann | هُوَ/pr=er | ٱلْإِمَامُ/n=der Imam | .", "Jener Mann ist der Imam."],
    ["*تِلْكَ/pr=jene | ٱلْمَرْأَةُ/n=die Frau | هِيَ/pr=sie | *ٱلَّتِي/pr=die | تُعَلِّمُ/v=sie unterrichtet | ٱلْبَنَاتِ/n=die Mädchen | .", "Jene Frau ist die, die die Mädchen unterrichtet."],
    ["ٱلْكِتَابُ/n=das Buch | *ٱلَّذِي/pr=das | فِي/p=in | يَدِ/n+هِ/pr=seiner Hand | هُوَ/pr=es | ٱلْمُصْحَفُ/n=der Mushaf | .", "Das Buch, das in seiner Hand ist, ist der Mushaf."],
    ["*أُولَٰئِكَ/pr=jene | هُمُ/pr=sie | ٱلنَّاسُ/n=die Leute | *ٱلَّذِينَ/pr=die | يُحِبُّونَ/v=sie lieben | ٱلْهُدَىٰ/n=die Rechtleitung | .", "Jene sind die Leute, die die Rechtleitung lieben."],
    ["قَالَ/v=er sagte | ٱلْإِمَامُ/n=der Imam | : | *هَٰذَا/pr=das | هُوَ/pr=er | ٱلصِّرَاطُ/n=der Weg | ٱلْمُسْتَقِيمُ/n=der gerade | .", "Der Imam sagte: Das ist der gerade Weg."]
  ] }
},
q2: {
  t: "p p p p p p p p p p p v n p n",
  ex: [
    "فَ/p+هَلْ/pr=habt ihr denn | وَجَدتُّم/v=gefunden | مَّا/pr=was | وَعَدَ/v=versprochen hat | رَبُّ/n+كُمْ/pr=euer Herr | حَقًّا/n=als wahr | قَالُوا۟/v=sie sagten | نَعَمْ/p=ja",
    "أَ/pr+لَسْتُ/v=bin Ich nicht | بِ/p+رَبِّ/n+كُمْ/pr=euer Herr | قَالُوا۟/v=sie sagten | بَلَىٰ/p=doch",
    "كَلَّا/p=keineswegs | سَوْفَ/p=bald | تَعْلَمُونَ/v=werdet ihr wissen",
    "فَ/p+ٱعْلَمْ/v=so wisse | أَنَّ/p+هُۥ/pr=dass | لَآ/p=kein | إِلَٰهَ/n=Gott | إِلَّا/p=außer | ٱللَّهُ/n=Allah",
    "إِنْ/p=nicht | هُوَ/pr=es | إِلَّا/p=außer, nur | وَحْىٌ/n=Offenbarung | يُوحَىٰ/v=die eingegeben wird",
    "وَ/p+مَا/p=und nicht | خَلَقْتُ/v=habe Ich erschaffen | ٱلْجِنَّ/n=die Dschinn | وَ/p+ٱلْإِنسَ/n=und die Menschen | إِلَّا/p=außer | لِ/p+يَعْبُدُو/v+نِ/pr=damit sie Mir dienen",
    "أَلَّا/p=dass nicht | تَعْبُدُوٓا۟/v=ihr dient | إِلَّا/p=außer | ٱللَّهَ/n=Allah",
    "لَا/p=nicht | يُكَلِّفُ/v=erlegt auf | ٱللَّهُ/n=Allah | نَفْسًا/n=einer Seele | إِلَّا/p=außer | وُسْعَ/n+هَا/pr=was sie vermag",
    "مَا/p=nicht | ضَلَّ/v=ist irregegangen | صَاحِبُ/n+كُمْ/pr=euer Gefährte | وَ/p+مَا/p=und nicht | غَوَىٰ/v=ist er abgeirrt",
    "لَن/p=niemals | تَنَالُوا۟/v=werdet ihr erlangen | ٱلْبِرَّ/n=die Güte | حَتَّىٰ/p=bis | تُنفِقُوا۟/v=ihr ausgebt | مِ/p+مَّا/pr=von dem, was | تُحِبُّونَ/v=ihr liebt",
    "لَمْ/p=nicht | يَلِدْ/v=hat Er gezeugt | وَ/p+لَمْ/p=und nicht | يُولَدْ/v=wurde Er gezeugt",
    "لَيْسَ/v=es ist nicht | كَ/p+مِثْلِ/n+هِۦ/pr=wie Ihm Gleiches | شَىْءٌ/n=etwas",
    "غَيْرِ/n=nicht | ٱلْمَغْضُوبِ/n=der dem Zorn Verfallenen | عَلَيْ/p+هِمْ/pr=über sie | وَ/p+لَا/p=und nicht | ٱلضَّآلِّينَ/n=der Irregehenden",
    "وَ/p+مَا/p=und nicht | لَ/p+كُم/pr=habt ihr | مِّن/p=von | دُونِ/n=außer | ٱللَّهِ/n=Allah | مِن/p=irgendeinen | وَلِىٍّ/n=Schutzherrn | وَ/p+لَا/p=und keinen | نَصِيرٍ/n=Helfer",
    "وَ/p+يَغْفِرُ/v=und Er vergibt | مَا/pr=was | دُونَ/n=unterhalb | ذَٰلِكَ/pr=dessen | لِ/p+مَن/pr=wem | يَشَآءُ/v=Er will"
  ],
  story: { ar: "سُؤَالُ ٱلْمُعَلِّمِ", de: "Die Frage des Lehrers", lines: [
    ["سَأَلَ/v=er fragte | ٱلْمُعَلِّمُ/n=der Lehrer | : | هَلْ/pr=? | تَعْرِفُونَ/v=kennt ihr | رَبَّ/n+كُمْ/pr=euren Herrn | ؟", "Der Lehrer fragte: Kennt ihr euren Herrn?"],
    ["قَالَ/v=sagten | ٱلطُّلَّابُ/n=die Schüler | : | *نَعَمْ/p=ja | .", "Die Schüler sagten: Ja."],
    ["قَالَ/v=er sagte | : | أَ/pr+*لَيْسَ/v=ist nicht | ٱللَّهُ/n=Allah | رَبَّ/n+كُمْ/pr=euer Herr | ؟ | قَالُوا/v=sie sagten | : | *بَلَىٰ/p=doch | .", "Er sagte: Ist Allah nicht euer Herr? Sie sagten: Doch."],
    ["*لَا/p=kein | إِلَٰهَ/n=Gott | *إِلَّا/p=außer | ٱللَّهُ/n=Allah | .", "Es gibt keinen Gott außer Allah."],
    ["*مَا/p=nicht | لَ/p+نَا/pr=wir haben | رَبٌّ/n=Herr | *غَيْرُ/n+هُ/pr=außer Ihm | .", "Wir haben keinen Herrn außer Ihm."],
    ["*لَنْ/p=niemals | نَعْبُدَ/v=wir werden dienen | أَحَدًا/n=jemandem | *مِنْ/p+دُونِ/n=außer | ٱللَّهِ/n=Allah | .", "Wir werden niemals jemandem außer Allah dienen."],
    ["قَالَ/v=er sagte | ٱلْمُعَلِّمُ/n=der Lehrer | : | أَرْجُو/v=ich hoffe | *أَلَّا/p=dass nicht | تَنْسَوْا/v=ihr vergesst | هَٰذَا/pr=das | .", "Der Lehrer sagte: Ich hoffe, dass ihr das nicht vergesst."],
    ["قَالَ/v=sagte | وَلَدٌ/n=ein Junge | : | *كَلَّا/p=keineswegs | ، | *لَمْ/p=nicht | نَنْسَ/v=wir haben vergessen | شَيْئًا/n=etwas | .", "Ein Junge sagte: Keineswegs, wir haben nichts vergessen."],
    ["قَالَ/v=er sagte | : | *إِنْ/p=nicht | هَٰذَا/pr=dies | *إِلَّا/p=nur | ٱلْحَقُّ/n=die Wahrheit | .", "Er sagte: Das ist nichts als die Wahrheit."]
  ] }
},
q3: {
  t: "pr pr pr pr pr pr pr pr pr pr",
  ex: [
    "هَلْ/pr=ist | أَتَىٰ/v+كَ/pr=zu dir gekommen | حَدِيثُ/n=die Geschichte | ٱلْغَٰشِيَةِ/n=der Überdeckenden",
    "يَسْـَٔلُونَ/v+كَ/pr=sie fragen dich | مَاذَا/pr=was | يُنفِقُونَ/v=sie ausgeben sollen",
    "يَٰٓ/p+أَيُّهَا/pr=o ihr | ٱلَّذِينَ/pr=die | ءَامَنُوا۟/v=glauben | لِمَ/pr=warum | تَقُولُونَ/v=sagt ihr | مَا/pr=was | لَا/p=nicht | تَفْعَلُونَ/v=ihr tut",
    "مَن/pr=wer | ذَا/pr=ist es | ٱلَّذِى/pr=der | يَشْفَعُ/v=Fürsprache einlegt | عِندَ/n+هُۥٓ/pr=bei Ihm | إِلَّا/p=außer | بِ/p+إِذْنِ/n+هِۦ/pr=mit Seiner Erlaubnis",
    "مَتَىٰ/pr=wann | نَصْرُ/n=die Hilfe | ٱللَّهِ/n=Allahs | أَلَآ/p=wahrlich | إِنَّ/p=gewiss | نَصْرَ/n=die Hilfe | ٱللَّهِ/n=Allahs | قَرِيبٌ/n=ist nahe",
    "فَ/p+أَيْنَ/pr=wohin also | تَذْهَبُونَ/v=geht ihr",
    "كَيْفَ/pr=wie | تَكْفُرُونَ/v=könnt ihr verleugnen | بِ/p+ٱللَّهِ/n=Allah | وَ/p+كُنتُمْ/v=wo ihr wart | أَمْوَٰتًا/n=tot | فَ/p+أَحْيَٰ/v+كُمْ/pr=da machte Er euch lebendig",
    "كَم/pr=wie oft | مِّن/p=von | فِئَةٍ/n=Schar | قَلِيلَةٍ/n=kleine | غَلَبَتْ/v=hat besiegt | فِئَةً/n=eine Schar | كَثِيرَةًۢ/n=große | بِ/p+إِذْنِ/n=mit Erlaubnis | ٱللَّهِ/n=Allahs",
    "فَ/p+بِ/p+أَىِّ/pr=welche denn | ءَالَآءِ/n=Wohltaten | رَبِّ/n+كُمَا/pr=eures Herrn | تُكَذِّبَانِ/v=leugnet ihr beide",
    "يَٰ/p+مَرْيَمُ/n=o Maryam | أَنَّىٰ/pr=woher | لَ/p+كِ/pr=hast du | هَٰذَا/pr=dies"
  ],
  story: { ar: "ٱلضَّيْفُ", de: "Der Gast", lines: [
    ["جَاءَ/v=kam | ضَيْفٌ/n=ein Gast | إِلَى/p=zu | ٱلْبَيْتِ/n=dem Haus | .", "Ein Gast kam zum Haus."],
    ["سَأَلَ/v+هُ/pr=fragte ihn | ٱلْوَلَدُ/n=der Junge | : | *مَنْ/pr=wer | أَنْتَ/pr=du | ؟", "Der Junge fragte ihn: Wer bist du?"],
    ["قَالَ/v=er sagte | : | أَنَا/pr=ich | صَاحِبُ/n=Freund | أَبِي/n+كَ/pr=deines Vaters | . | *هَلْ/pr=? | أَبُو/n+كَ/pr=dein Vater | فِي/p=in | ٱلْبَيْتِ/n=dem Haus | ؟", "Er sagte: Ich bin ein Freund deines Vaters. Ist dein Vater zu Hause?"],
    ["قَالَ/v=sagte | ٱلْوَلَدُ/n=der Junge | : | لَا/p=nein | . | فَ/p+سَأَلَ/v=da fragte | ٱلضَّيْفُ/n=der Gast | : | *أَيْنَ/pr=wo | هُوَ/pr=er | ؟ | وَ/p+*مَتَىٰ/pr=und wann | يَرْجِعُ/v=kommt er zurück | ؟", "Der Junge sagte: Nein. Da fragte der Gast: Wo ist er? Und wann kommt er zurück?"],
    ["قَالَ/v=sagte | ٱلْوَلَدُ/n=der Junge | : | *كَيْفَ/pr=wie | أَعْرِفُ/v=soll ich wissen | ؟ | *لِمَ/pr=warum | تَسْأَلُ/v=fragst du | ؟", "Der Junge sagte: Wie soll ich das wissen? Warum fragst du?"],
    ["قَالَ/v=sagte | ٱلضَّيْفُ/n=der Gast | : | *مَاذَا/pr=was | تَقْرَأُ/v=liest du | ؟", "Der Gast sagte: Was liest du?"],
    ["قَالَ/v=er sagte | : | أَقْرَأُ/v=ich lese | سُورَةَ/n=die Sura | ٱلرَّحْمَٰنِ/n=ar-Rahman | .", "Er sagte: Ich lese die Sura ar-Rahman."],
    ["*كَمْ/pr=wie viele | آيَةً/n=Ayat | حَفِظْتَ/v=hast du gelernt | ؟ | وَ/p+*أَيَّ/pr=und welche | آيَةٍ/n=Ayah | تُحِبُّ/v=liebst du | ؟", "Wie viele Ayat hast du auswendig gelernt? Und welche Ayah liebst du?"],
    ["قَالَ/v=er sagte | : | فَ/p+بِ/p+*أَيِّ/pr=welche denn | آلَاءِ/n=Wohltaten | رَبِّ/n+كُمَا/pr=eures Herrn | تُكَذِّبَانِ/v=leugnet ihr beide | ؟", "Er sagte: „Welche der Wohltaten eures Herrn wollt ihr beide denn leugnen?“"],
    ["قَالَ/v=sagte | ٱلضَّيْفُ/n=der Gast | : | *أَنَّىٰ/pr=woher | لَ/p+كَ/pr=hast du | هَٰذَا/pr=dieses | ٱلْعِلْمُ/n=Wissen | ؟", "Der Gast sagte: Woher hast du dieses Wissen?"]
  ] }
},
q4: {
  t: "n n n n n n n n n n n pr",
  ex: [
    "أَ/pr+وَ/p+لَمْ/p=haben … denn nicht | يَرَوْا۟/v=sie gesehen | إِلَى/p=auf | ٱلطَّيْرِ/n=die Vögel | فَوْقَ/n+هُمْ/pr=über ihnen | صَٰٓفَّٰتٍ/n=mit ausgebreiteten Flügeln",
    "جَنَّٰتٍ/n=Gärten | تَجْرِى/v=fließen | مِن/p=von | تَحْتِ/n+هَا/pr=unter ihnen | ٱلْأَنْهَٰرُ/n=die Flüsse",
    "وَ/p+أَصْحَٰبُ/n=und die Gefährten | ٱلْيَمِينِ/n=der Rechten | مَآ/pr=was | أَصْحَٰبُ/n=die Gefährten | ٱلْيَمِينِ/n=der Rechten",
    "وَ/p+أَصْحَٰبُ/n=und die Gefährten | ٱلشِّمَالِ/n=der Linken | مَآ/pr=was | أَصْحَٰبُ/n=die Gefährten | ٱلشِّمَالِ/n=der Linken",
    "وَ/p+كَانَ/v=und es ist | بَيْنَ/n=zwischen | ذَٰلِكَ/pr=dem | قَوَامًا/n=ein Mittelmaß",
    "يَعْلَمُ/v=Er weiß | مَا/pr=was | بَيْنَ/n=zwischen | أَيْدِي/n+هِمْ/pr=ihren Händen | وَ/p+مَا/pr=und was | خَلْفَ/n+هُمْ/pr=hinter ihnen",
    "نَزَّلَ/v=Er hat herabgesandt | عَلَيْ/p+كَ/pr=auf dich | ٱلْكِتَٰبَ/n=das Buch | بِ/p+ٱلْحَقِّ/n=mit der Wahrheit | مُصَدِّقًا/n=bestätigend | لِّ/p+مَا/pr=das, was | بَيْنَ/n=zwischen | يَدَيْ/n+هِ/pr=seinen Händen",
    "لَّا/p=nicht | يَأْتِي/v+هِ/pr=kommt zu ihm | ٱلْبَٰطِلُ/n=das Falsche | مِنۢ/p=von | بَيْنِ/n=zwischen | يَدَيْ/n+هِ/pr=seinen Händen | وَ/p+لَا/p=und nicht | مِنْ/p=von | خَلْفِ/n+هِۦ/pr=hinter ihm",
    "وَ/p+أَمَّا/p=und was betrifft | مَنْ/pr=wen | أُوتِىَ/v=gegeben wurde | كِتَٰبَ/n+هُۥ/pr=sein Buch | وَرَآءَ/n=hinter | ظَهْرِ/n+هِۦ/pr=seinem Rücken",
    "وَ/p+تَرَى/v=und du siehst | ٱلْمَلَٰٓئِكَةَ/n=die Engel | حَآفِّينَ/n=sich scharend | مِنْ/p=von | حَوْلِ/n=rings um | ٱلْعَرْشِ/n=den Thron",
    "وَ/p+حَيْثُ/n=und wo | مَا/p=auch immer | كُنتُمْ/v=ihr seid | فَ/p+وَلُّوا۟/v=so wendet | وُجُوهَ/n+كُمْ/pr=eure Gesichter | شَطْرَ/n+هُۥ/pr=in seine Richtung",
    "فَ/p+أَيْنَمَا/pr=wohin auch immer | تُوَلُّوا۟/v=ihr euch wendet | فَ/p+ثَمَّ/n=dort ist | وَجْهُ/n=das Angesicht | ٱللَّهِ/n=Allahs"
  ],
  story: { ar: "فِي ٱلْحَدِيقَةِ", de: "Im Garten", lines: [
    ["ذَهَبَ/v=ging | زَيْدٌ/n=Zaid | إِلَى/p=in | ٱلْحَدِيقَةِ/n=den Garten | .", "Zaid ging in den Garten."],
    ["رَأَى/v=er sah | ٱلطَّيْرَ/n=die Vögel | *فَوْقَ/n=über | ٱلشَّجَرَةِ/n=dem Baum | .", "Er sah die Vögel über dem Baum."],
    ["وَ/p+جَلَسَ/v=und er setzte sich | *تَحْتَ/n=unter | ٱلشَّجَرَةِ/n=den Baum | *بَيْنَ/n=zwischen | ٱلْأَزْهَارِ/n=die Blumen | .", "Und er setzte sich unter den Baum zwischen die Blumen."],
    ["عَنْ/p=zu | *يَمِينِ/n+هِ/pr=seiner Rechten | نَهْرٌ/n=ein Fluss | ، | وَ/p+عَنْ/p=und zu | *شِمَالِ/n+هِ/pr=seiner Linken | بَيْتٌ/n=ein Haus | صَغِيرٌ/n=klein | .", "Zu seiner Rechten ist ein Fluss und zu seiner Linken ein kleines Haus."],
    ["وَ/p+*خَلْفَ/n=und hinter | ٱلْبَيْتِ/n=dem Haus | جَبَلٌ/n=ein Berg | ، | وَ/p+*وَرَاءَ/n=und jenseits | ٱلْجَبَلِ/n=des Berges | ٱلْبَحْرُ/n=das Meer | .", "Hinter dem Haus ist ein Berg und jenseits des Berges das Meer."],
    ["وَ/p+*حَوْلَ/n=und um … herum | ٱلْحَدِيقَةِ/n=den Garten | أَطْفَالٌ/n=Kinder | يَلْعَبُونَ/v=sie spielen | .", "Und rings um den Garten spielen Kinder."],
    ["جَلَسَ/v=er saß | زَيْدٌ/n=Zaid | *حَيْثُ/n=dort wo | يَرَى/v=er sieht | ٱلنَّهْرَ/n=den Fluss | .", "Zaid saß dort, wo er den Fluss sieht."],
    ["وَ/p+وَضَعَ/v=und er legte | ٱلْمُصْحَفَ/n=den Mushaf | *بَيْنَ/n=zwischen | *يَدَيْ/n+هِ/pr=seine Hände | وَ/p+قَرَأَ/v=und las | .", "Er legte den Mushaf vor sich und las."],
    ["قَالَ/v=er sagte | فِي/p=in | نَفْسِ/n+هِ/pr=sich | : | *أَيْنَمَا/pr=wo auch immer | أَكُونُ/v=ich bin | فَ/p+ٱللَّهُ/n=so ist Allah | مَعِ/n+ي/pr=mit mir | .", "Er sagte zu sich: Wo auch immer ich bin, Allah ist mit mir."]
  ] }
},
q5: {
  t: "p p p p p p p p p p p",
  ex: [
    "أُو۟لَٰٓئِكَ/pr=jene | يُؤْمِنُونَ/v=glauben | بِ/p+هِۦ/pr=daran",
    "رَّضِىَ/v=hat Wohlgefallen | ٱللَّهُ/n=Allah | عَنْ/p+هُمْ/pr=an ihnen | وَ/p+رَضُوا۟/v=und sie haben Wohlgefallen | عَنْ/p+هُ/pr=an Ihm",
    "ذَٰلِكَ/pr=dies | ٱلْكِتَٰبُ/n=das Buch | لَا/p=kein | رَيْبَ/n=Zweifel | فِي/p+هِ/pr=darin",
    "يَوْمَ/n=am Tag | يَكُونُ/v=sind | ٱلنَّاسُ/n=die Menschen | كَ/p+ٱلْفَرَاشِ/n=wie Motten | ٱلْمَبْثُوثِ/n=verstreute",
    "لَّ/p+هُۥ/pr=Ihm gehört | مَا/pr=was | فِى/p=in | ٱلسَّمَٰوَٰتِ/n=den Himmeln | وَ/p+مَا/pr=und was | فِى/p=auf | ٱلْأَرْضِ/n=der Erde",
    "وَ/p+لَ/p+قَدْ/p=und wahrlich | خَلَقْنَا/v=Wir haben erschaffen | ٱلْإِنسَٰنَ/n=den Menschen | مِن/p=aus | سُلَٰلَةٍ/n=einem Auszug | مِّن/p=aus | طِينٍ/n=Lehm",
    "إِنَّ/p+ا/pr=gewiss wir | لِ/p+لَّهِ/n=gehören Allah | وَ/p+إِنَّ/p+آ/pr=und gewiss wir | إِلَيْ/p+هِ/pr=zu Ihm | رَٰجِعُونَ/n=kehren zurück",
    "سَلَٰمٌ/n=Frieden | هِىَ/pr=ist sie | حَتَّىٰ/p=bis | مَطْلَعِ/n=zum Anbruch | ٱلْفَجْرِ/n=der Morgendämmerung",
    "صِرَٰطَ/n=den Weg | ٱلَّذِينَ/pr=derjenigen | أَنْعَمْتَ/v=Du hast Gunst erwiesen | عَلَيْ/p+هِمْ/pr=ihnen",
    "لَا/p=nicht | تَحْزَنْ/v=sei traurig | إِنَّ/p=gewiss | ٱللَّهَ/n=Allah | مَعَ/p+نَا/pr=ist mit uns",
    "وَ/p+ٱلْعَصْرِ/n=bei der Zeit"
  ],
  story: { ar: "رِحْلَةٌ إِلَى مَكَّةَ", de: "Eine Reise nach Mekka", lines: [
    ["سَافَرَ/v=reiste | أَحْمَدُ/n=Ahmad | *مَعَ/p=mit | أَبِي/n+هِ/pr=seinem Vater | *مِنْ/p=von | أَلْمَانِيَا/n=Deutschland | *إِلَىٰ/p=nach | مَكَّةَ/n=Mekka | .", "Ahmad reiste mit seinem Vater von Deutschland nach Mekka."],
    ["سَافَرَا/v=sie beide reisten | *بِ/p+ٱلطَّائِرَةِ/n=mit dem Flugzeug | .", "Sie reisten mit dem Flugzeug."],
    ["*فِي/p=in | ٱلطَّائِرَةِ/n=dem Flugzeug | كَانَ/v=waren | ٱلنَّاسُ/n=die Menschen | *كَ/p+ٱلْإِخْوَةِ/n=wie Brüder | .", "Im Flugzeug waren die Menschen wie Brüder."],
    ["سَأَلَ/v=fragte | أَحْمَدُ/n=Ahmad | أَبَا/n+هُ/pr=seinen Vater | *عَنِ/p=nach | ٱلْكَعْبَةِ/n=der Kaaba | .", "Ahmad fragte seinen Vater nach der Kaaba."],
    ["قَالَ/v=sagte | ٱلْأَبُ/n=der Vater | : | هِيَ/pr=sie | بَيْتٌ/n=ein Haus | *لِ/p+لَّهِ/n=für Allah | *عَلَى/p=auf | ٱلْأَرْضِ/n=der Erde | .", "Der Vater sagte: Sie ist ein Haus für Allah auf der Erde."],
    ["وَصَلَا/v=sie kamen an | فِي/p=in | ٱللَّيْلِ/n=der Nacht | وَ/p+صَلَّيَا/v=und beteten | *حَتَّىٰ/p=bis | ٱلْفَجْرِ/n=zur Morgendämmerung | .", "Sie kamen in der Nacht an und beteten bis zur Morgendämmerung."],
    ["قَالَ/v=sagte | أَحْمَدُ/n=Ahmad | : | *وَ/p+ٱللَّهِ/n=bei Allah | ، | هَٰذَا/pr=das | يَوْمٌ/n=ein Tag | عَظِيمٌ/n=großartig | .", "Ahmad sagte: Bei Allah, das ist ein großartiger Tag."],
    ["قَالَ/v=sagte | ٱلْأَبُ/n=der Vater | : | رَضِيَ/v=möge Wohlgefallen haben | ٱللَّهُ/n=Allah | *عَنْ/p+كَ/pr=an dir | يَا/p=o | بُنَيَّ/n=mein Sohn | .", "Der Vater sagte: Möge Allah an dir Wohlgefallen haben, mein Sohn."]
  ] }
}
});
