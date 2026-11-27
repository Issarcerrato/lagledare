# Lagledaren – systemkoncept

En app där lagledaren sköter allt kring laget på ett ställe: matcher, planer, föräldrar, kassa, aktiviteter och lagets Instagram. Fotboll först, men byggd så att andra lagidrotter kan läggas till senare.

**Grundtanke:** lagledaren ska kunna öppna appen på söndagskvällen, se veckan på 30 sekunder och skicka allt som behöver skickas på fem minuter.

---

## 1. Startsidan – "Veckan"

Det första man ser. Inte en meny, utan det som kräver handling:

- **Nästa händelse** (träning/match) med tid, plats, kallelse skickad ja/nej.
- **Att göra** – genererat av appen: "Matchen på lördag saknar domare", "3 föräldrar har inte svarat", "Kassan: 4 obetalda avgifter", "Ingen post på Instagram sedan 12 dagar".
- **Matchförslag** som AI hittat sedan sist.
- **Obesvarade föräldrafrågor.**

Allt annat är en flik bort.

## 2. Matcher – önskemål + AI-matchning

**Flöde:**
1. Lagledaren sätter en **matchprofil**: ålder/spelform (t.ex. P2016, 7 mot 7), nivå, dagar (lör), tider (09–13), radie (25 km från hemmaplan), hemma/borta/båda.
2. Appen tar emot **matchannonser** från WhatsApp-grupper (se nedan).
3. AI läser varje annons och plockar ut: lag, ålder, spelform, datum, tid, plats, nivå, kontakt.
4. Annonser jämförs mot profilen och mot **kalendern** (krockar ej med egna bokningar) och får en träffprocent.
5. Bra träffar visas som förslag → ett tryck skickar ett **färdigt DM** till den som lagt upp matchen.
6. När matchen är bekräftad: in i kalendern, kallelse till föräldrar förbereds, plan/domare läggs som att-göra.

**Viktigt om WhatsApp (ärlig bedömning):**
- WhatsApp har inget officiellt sätt för en app att *läsa* vanliga gruppchattar. Inofficiella verktyg som loggar in som din telefon bryter mot villkoren och kan leda till att numret stängs av. Det ska vi inte bygga på.
- **Realistiska vägar, i ordning:**
  1. **Dela till appen** – lagledaren trycker länge på en annons i WhatsApp → Dela → Lagledaren. Appen (som PWA/app) tar emot texten och AI tolkar direkt. Ett tryck per annons, fullt lagligt.
  2. **Vidarebefordra till appens nummer** – ett WhatsApp Business-nummer som tar emot vidarebefordrade meddelanden via Meta Cloud API. Lagledaren kan markera flera annonser och skicka på en gång.
  3. **Klistra in / exportera chatt** – kopiera flera annonser eller exportera chatten; AI delar upp och tolkar.
- **Svar till motståndaren:** appen öppnar WhatsApp med färdig text (`wa.me`-länk) till rätt nummer – lagledaren trycker bara Skicka. Helautomatiska DM till privatpersoner är både tekniskt begränsat och sådant som ofta flaggas som spam; ett tryck är rätt nivå.
- Samma motor kan senare läsa annonser från Facebook-grupper, mejl och förbundens matchbörser.

## 3. Kalender

- Allt i en vy: träningar, matcher, planbokningar, hallar, föräldramöte, lagaktiviteter, deadlines (anmälan till cup, avgifter).
- Färgkod per typ. Vecka- och månadsvy.
- **Prenumerationslänk (iCal)** så föräldrar får lagets kalender i sin egen telefon – det minskar frågorna mer än något annat.
- Krockvarning (två händelser samma tid, plan bokad men ingen match).

## 4. Plan- och hallbokning

- Register över lagets planer/hallar: adress, kontaktperson, bokningssystem (länk), kostnad, nyckel/kod.
- Bokningar loggas och kopplas till händelser. Påminnelse när säsongsbokningar ska sökas.
- Senare: integration mot kommunernas bokningssystem där sådana API:er finns.

## 5. Föräldrar

- **Kontaktlista** per spelare: föräldrar, telefon, mejl, allergier/medicin (känsligt – se Integritet), samtycke till bild på sociala medier.
- **Frågelåda**: frågor samlas på ett ställe med status (ny / besvarad). AI föreslår svar utifrån lagets info ("Vad ska barnen ha på sig?" → besvaras från klädmallen).
- **Vanliga frågor** byggs automatiskt av besvarade frågor.
- **Närvaro/svar** på kallelser.
- **Föräldraroller**: kioskschema, körschema, fruktansvarig, kassör – roterar automatiskt.

## 6. Färdiga meddelanden (mallar)

Kategorier: Kallelse match, Kallelse träning, Kläder & utrustning, Inställt, Ny säsong, Ny plan/tid, Avgift/påminnelse, Cup-info, Föräldramöte, Tack efter säsong.

- Fält som fylls i automatiskt: `{lag}`, `{datum}`, `{tid}`, `{plats}`, `{samling}`, `{motståndare}`, `{kläder}`.
- Välj händelse i kalendern → "Skicka kallelse" → mallen är redan ifylld.
- Kanaler: kopiera till WhatsApp, öppna mejl med alla föräldrar på hemlig kopia (bcc), senare SMS/push.
- AI kan justera ton ("kortare", "mer peppig", "på engelska/arabiska/somaliska") – stor nytta i lag med många språk.

## 7. Föräldramöte (en gång om året)

- En **samlingsmapp** som fylls på under året: lagledaren markerar saker med "Ta upp på föräldramötet" var som helst i appen (fråga, kassapost, händelse).
- Inför mötet genererar appen en **dagordning** + underlag: säsongens matcher, kassarapport, roller som behöver fyllas, kommande cuper, frågor från året.
- Efter mötet: protokoll/sammanfattning skickas till alla med ett tryck. Beslut (t.ex. ny avgift) uppdaterar kassan.

## 8. Lagkassan

- Ett kassaregister oavsett var pengarna ligger: föreningens konto, eget lagkonto, Swish-företag, kontanter i kiosken. Varje post märks med **var**.
- In: avgifter per spelare, försäljning, kiosk, sponsorer. Ut: cuper, material, aktiviteter.
- Kvittobild till varje utgift (fotografera → AI läser belopp och datum).
- Avgiftsstatus per spelare, påminnelse via mall.
- Rapport till föräldramötet och föreningens kassör (CSV/PDF).
- Appen *hanterar inte* pengarna – den håller ordning. Det håller den juridiskt enkel.

## 9. Lagaktiviteter

- Avslutningar, lagkvällar, cuper, försäljning. Checklista per aktivitet, ansvariga föräldrar, budget kopplad till kassan, anmälan/svar.

## 10. Sociala medier – mallar + AI-klipp

- **Varumärkeskit per lag:** logga, två–tre färger, typsnitt, lagnamn, hashtags. Sätts en gång.
- **15–20 mallar** (se lista nedan). Varje mall har fasta platser: klipp/bild, rubrik, resultat, datum, logga.
- Lagledaren laddar upp klipp från matchen → AI väljer bästa sekunderna (mål, jubel, rörelse), klipper till mallens längd, lägger på grafiken och föreslår bildtext.
- **Samtyckeskoll:** spelare utan bildsamtycke markeras; appen varnar innan publicering. Barn ska aldrig namnges med efternamn.
- Planera inlägg i kalendern (t.ex. matchdag kl 08 "Dagens match").

**Mallförslag:**
1. Matchdag – "Idag spelar vi!"
2. Resultat – slutresultat med lagloggor
3. Målklipp – kort klipp med "MÅL!"-grafik
4. Veckans höjdpunkter – 3–4 klipp i följd
5. Träningsglimt – lugn musik, vardagsklipp
6. Veckans övning – förklarande text över klipp
7. Laget presenterar – lagbild + säsong
8. Ledarna – presentation av tränarna
9. Cup-start – "Nu kör vi [cup]!"
10. Cup-sammanfattning
11. Tack till sponsor
12. Inställt/ändrat – info-kort
13. Säsongsstart
14. Säsongsavslutning
15. Kiosk/försäljning – "Kom och handla!"
16. Födelsedag i laget (utan efternamn)
17. Fair play/värderingar
18. Tack föräldrar/funktionärer
19. Nästa match – nedräkning
20. Före/efter – "Så har vi utvecklats"

## Mina tankar – det som gör appen bättre än summan av delarna

1. **Allt hänger ihop.** En bekräftad match skapar själv kalenderhändelse, kallelseutkast, planbokning-att-göra, Instagram-utkast "Matchdag" och kioskschema. Det är där tiden sparas.
2. **Fler än en ledare.** Ett lag har ofta 2–4 ledare. Roller: huvudledare, tränare, kassör, sociala medier-ansvarig. Delad data, logg över vem som gjorde vad.
3. **Föräldravy (senare).** En enkel länk där föräldrar ser kalendern, svarar på kallelser och ställer frågor – utan att behöva ladda ner något.
4. **Spelform och regler.** Följ SvFF:s spelformer per ålder (5 mot 5, 7 mot 7 osv.) – används vid matchning och i kallelser. Ingen tabell eller resultatfokus för de yngsta.
5. **Domare.** Många barnlag behöver ordna egen domare – att-göra per hemmamatch.
6. **Säsongsmall.** Ny säsong = kopiera förra årets struktur (planer, mallar, roller) med ett tryck.
7. **Koppling till Spelarprofil-appen.** Samma spelarlista kan användas för spelarprofiler i slutet av säsongen.

## Integritet (måste vara rätt från dag 1)

- Barns uppgifter och föräldrars kontaktuppgifter = personuppgifter (GDPR). Allergier/medicin är **känsliga** uppgifter – lagra minimalt, kryptera, bara ledare ser dem.
- Samtycke till bild per spelare, spara datum.
- Radera allt om en spelare som slutar.
- AI-tjänster får inte träna på lagets data; skicka bara det som behövs (t.ex. annonstexten, inte spelarlistan).

## Teknik (förslag)

| Del | Version 1 (prototyp) | Version 2 (riktig app) |
|---|---|---|
| App | En HTML-fil, sparas i webbläsaren | PWA (installeras från webben) → senare iOS/Android |
| Data | localStorage | Supabase (inloggning, delning mellan ledare, säker lagring i EU) |
| AI | Enkel regelbaserad tolkning i prototypen | Claude API för annonstolkning, svarsförslag, texter, klippval |
| WhatsApp | Klistra in annons, `wa.me`-länk för svar | Dela-till-app (Web Share Target) + WhatsApp Business Cloud API för vidarebefordran |
| Video | Mallar som förhandsvisning | Molnrendering (t.ex. Remotion/FFmpeg) med AI-klippval |
| Hosting | GitHub Pages | GitHub Pages + Supabase |

## Ordning att bygga i

1. **Kärnan:** lag, spelare/föräldrar, kalender, mallar för meddelanden. (Ger nytta från vecka 1.)
2. **Matcher:** matchprofil, klistra-in/dela annons, AI-tolkning, svar via WhatsApp.
3. **Kassan + aktiviteter + föräldramöte.**
4. **Inloggning och flera ledare** (Supabase).
5. **Sociala medier:** varumärkeskit, bildmallar först, video sist (dyrast och svårast).
6. Föräldravy.

## Öppna frågor till Issar

- Namn på appen? ("Lagledaren" är arbetsnamn.)
- Ska den vara gratis för lag, med betalning per förening – eller något helt annat?
- Vilket lag kan vara pilot?
- Vilka WhatsApp-grupper används idag för matchannonser, och hur ser annonserna ut? (Några riktiga exempel gör AI-tolkningen mycket bättre.)
