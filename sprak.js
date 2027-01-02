/* SPRÅK: spillet er skrevet på norsk, og her ligger den svenske teksten til alt.
   t("norsk tekst") gir teksten på språket som gjelder. {0}, {1} … byttes ut med det som følger etter.
   Endres en norsk tekst, må nøkkelen her endres likt, ellers vises den på norsk. verktoy/sprak-test.js finner det som mangler. */
const SPRAKVALG = "kodeknekker-sprak";
let SPRAK = "no";
const hashSprak = () => (location.hash.match(/^#(no|sv)$/) || [])[1];
function settSprak(l) { SPRAK = l; try { localStorage.setItem(SPRAKVALG, l); } catch (e) {} }
// #sv eller #no i adressen velger språk og huskes. Ellers gjelder valget fra forrige gang.
function sprakFraAdressen() { const l = hashSprak(); if (!l) return false; settSprak(l); try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} return true; }
try { const l = localStorage.getItem(SPRAKVALG); if (l === "no" || l === "sv") SPRAK = l; } catch (e) {}
sprakFraAdressen();

const mangler = new Set();                             // norsk tekst uten svensk utgave, brukes av testen
const t = (s, ...a) => {
  if (SPRAK === "sv" && !(s in SV)) mangler.add(s);
  return (SPRAK === "sv" && SV[s] || s).replace(/\{(\d)\}/g, (_, i) => a[i]);
};

// Egne tegnede flagg, for flagg som emoji vises ikke på Windows
const FLAGG = {
  no: '<path fill="#ba0c2f" d="M0 0h22v16H0z"/><path fill="#fff" d="M6 0h4v16H6zM0 6h22v4H0z"/><path fill="#00205b" d="M7 0h2v16H7zM0 7h22v2H0z"/>',
  sv: '<path fill="#006aa7" d="M0 0h22v16H0z"/><path fill="#fecc02" d="M6.500 0h3v16h-3zM0 6.500h22v3H0z"/>'
};

/* Bytter den faste teksten på siden. Den norske huskes, så det går an å bytte tilbake.
   Et avsnitt med lenker eller fet skrift byttes i ett stykke. Skjemafelt røres ikke, så det som er skrevet, blir stående. */
const fastTekst = (() => {
  let liste = null;
  const samle = () => {
    liste = [];
    const gaa = el => {
      if (/^(SCRIPT|STYLE|SVG)$/i.test(el.tagName)) return;
      for (const a of ["aria-label", "title", "placeholder", "alt"]) if (el.getAttribute(a)) { const n = el.getAttribute(a); liste.push([n, v => el.setAttribute(a, v)]); }
      const tekst = [...el.childNodes].filter(n => n.nodeType === 3 && /\p{L}/u.test(n.data));
      if (tekst.length && !el.querySelector("input,select,textarea")) { const n = el.innerHTML.trim(); liste.push([n, v => { el.innerHTML = v; }]); return; }
      for (const n of tekst) { const s = n.data.trim(), hel = n.data; liste.push([s, v => { n.data = hel.replace(s, () => v); }]); }
      for (const b of el.children) gaa(b);
    };
    gaa(document.body);
  };
  return () => { if (!liste) samle(); document.documentElement.lang = SPRAK; for (const [norsk, sett] of liste) sett(t(norsk)); };
})();

const SV = {
  // Forsiden
  "Kodeknekker": "Kodeknekker",
  "Datamaskinen har gjemt en fargekode. Klarer du å knekke den?": "Datorn har gömt en färgkod. Kan du knäcka den?",
  "Hjelp og informasjon": "Hjälp och information",
  "Velg farge": "Välj färg",
  "Angre": "Ångra",
  "Sjekk forsøket": "Kontrollera",
  "Nytt spill": "Nytt spel",
  "Farger": "Färger",
  "Plasser": "Platser",
  "Forsøk": "Försök",
  "Samme farge flere ganger": "Samma färg flera gånger",
  "Ja": "Ja",
  "Nei": "Nej",
  "Se brettet": "Se brädet",
  "Spill igjen": "Spela igen",
  "Rød": "Röd",
  "Blå": "Blå",
  "Gul": "Gul",
  "Grønn": "Grön",
  "Oransje": "Orange",
  "Lilla": "Lila",
  "Hvit": "Vit",
  "Rosa": "Rosa",
  "Ta bort": "Ta bort",
  // Etter hvert forsøk
  "Alle fargene er med!": "Alla färgerna är med!",
  "Nå mangler bare plassene!": "Nu är det bara platserna kvar!",
  "Riktige farger – bytt om!": "Rätt färger – byt plats på dem!",
  "Ingen treff – det er også nyttig!": "Ingen träff – det är också nyttigt!",
  "Bom! Nå kan du stryke de fargene.": "Bom! Nu kan du stryka de färgerna.",
  "God start!": "Bra start!",
  "Der er vi i gang!": "Då är vi i gång!",
  "Et bra første spor!": "Ett bra första spår!",
  "Bedre enn sist!": "Bättre än sist!",
  "Du nærmer deg!": "Du närmar dig!",
  "Varmere!": "Varmare!",
  "Godt tenkt!": "Bra tänkt!",
  "Står stille …": "Står stilla …",
  "Hmm, like langt.": "Hmm, lika långt.",
  "Prøv noe annet!": "Prova något annat!",
  "Kaldere …": "Kallare …",
  "Det gikk feil vei.": "Det gick åt fel håll.",
  "Hopp tilbake et steg!": "Hoppa tillbaka ett steg!",
  // Seier og tap
  "Utrolig!": "Otroligt!",
  "Tankeleser!": "Tankeläsare!",
  "Mesterlig!": "Mästerligt!",
  "Strålende!": "Strålande!",
  "Glimrende!": "Lysande!",
  "Godt jobbet!": "Bra jobbat!",
  "Bra knekt!": "Snyggt knäckt!",
  "Sånn skal det gjøres!": "Så ska det göras!",
  "Du klarte det!": "Du klarade det!",
  "Seier!": "Seger!",
  "Koden er knekt!": "Koden är knäckt!",
  "Puh, i siste liten!": "Puh, i sista stund!",
  "På hengende håret!": "Med nöd och näppe!",
  "Du knakk koden på {0} forsøk.": "Du knäckte koden på {0} försök.",
  "Du knakk koden på {0} av {1} mulige forsøk.": "Du knäckte koden på {0} av {1} möjliga försök.",
  "Bedre lykke neste gang!": "Bättre lycka nästa gång!",
  "Nesten!": "Nästan!",
  "Den var lur!": "Den var klurig!",
  "Ikke gi opp!": "Ge inte upp!",
  "Ingen flere forsøk. Koden står øverst.": "Inga fler försök. Koden står högst upp.",
  "Koden er vist øverst på brettet. Prøv en ny runde!": "Koden visas högst upp på brädet. Försök med en ny runda!",
  // Statistikken
  "spill spilt": "spel spelade",
  "vunnet": "vunna",
  "færrest forsøk": "minst antal försök",
  "forsøk i snitt": "försök i snitt",
  "seire på rad nå": "segrar i rad nu",
  "lengste rekke": "längsta svit",
  "Statistikken lagres bare på denne enheten.": "Statistiken sparas bara på den här enheten.",
  "Ingen spill ennå. Statistikken lagres bare på denne enheten.": "Inga spel än. Statistiken sparas bara på den här enheten.",
  "Nullstill statistikken": "Nollställ statistiken",
  // Hjelpen
  "Om Kodeknekker": "Om Kodeknekker",
  "Hva går det ut på": "Vad går det ut på",
  "Tips": "Tips",
  "Din statistikk": "Din statistik",
  "Gjett koden": "Gissa koden",
  "Klikk på fargene under brettet. Kulene settes inn i raden som lyser. Klikk på en kule i raden for å ta den bort igjen. Når raden er full, trykker du «Sjekk forsøket».": "Klicka på färgerna under brädet. Kulorna sätts in i raden som lyser. Klicka på en kula i raden för att ta bort den igen. När raden är full trycker du på ”Kontrollera”.",
  "Svar-pinnene": "Svarspinnarna",
  "<span class=\"ex\" style=\"background:#fafafa;box-shadow:0 0 0 1.5px #999\"></span><b>Hvit pinne:</b> riktig farge på riktig plass.": "<span class=\"ex\" style=\"background:#fafafa;box-shadow:0 0 0 1.5px #999\"></span><b>Vit pinne:</b> rätt färg på rätt plats.",
  "<span class=\"ex\" style=\"background:#111;box-shadow:0 0 0 2px #e8e0cc\"></span><b>Svart pinne med lys ring:</b> riktig farge, men på feil plass.": "<span class=\"ex\" style=\"background:#111;box-shadow:0 0 0 2px #e8e0cc\"></span><b>Svart pinne med ljus ring:</b> rätt färg, men på fel plats.",
  "Et tomt hull betyr at en farge ikke er med. Pinnene står alltid i samme rekkefølge, hvite først. De forteller altså ikke hvilken kule de gjelder. Det er det som er gåten.": "Ett tomt hål betyder att en färg inte är med. Pinnarna står alltid i samma ordning, de vita först. De berättar alltså inte vilken kula de gäller. Det är det som är gåtan.",
  "Snarveier på tastaturet": "Genvägar på tangentbordet",
  "Tastene 1 til 8 velger farge, Enter sjekker forsøket og Backspace angrer.": "Tangenterna 1 till 8 väljer färg, Enter kontrollerar försöket och Backspace ångrar.",
  "Innstillinger": "Inställningar",
  "Under knappene kan du velge antall farger, plasser og forsøk, og om samme farge kan brukes flere ganger. En endring starter et nytt spill.": "Under knapparna kan du välja antal färger, platser och försök, och om samma färg kan användas flera gånger. En ändring startar ett nytt spel.",
  "Bytt språk med flaggene øverst, også midt i et spill. Spillet husker valget til neste gang.": "Byt språk med flaggorna högst upp, även mitt i ett spel. Spelet minns valet till nästa gång.",
  "Et logikkspill": "Ett logikspel",
  "Kodeknekker handler om å trekke slutninger. Hvert forsøk er et lite spørsmål til datamaskinen, og pinnene er svaret. Målet er å stille så lure spørsmål at du finner koden på færrest mulig forsøk.": "Kodeknekker handlar om att dra slutsatser. Varje försök är en liten fråga till datorn, och pinnarna är svaret. Målet är att ställa så smarta frågor att du hittar koden på så få försök som möjligt.",
  "Hvor mange koder finnes?": "Hur många koder finns det?",
  "Med innstillingene du har nå ({0} farger, {1} plasser, samme farge kan gjentas) finnes det {2} mulige koder.": "Med inställningarna du har nu ({0} färger, {1} platser, samma färg kan upprepas) finns det {2} möjliga koder.",
  "Med innstillingene du har nå ({0} farger, {1} plasser, ingen like farger) finnes det {2} mulige koder.": "Med inställningarna du har nu ({0} färger, {1} platser, inga lika färger) finns det {2} möjliga koder.",
  "Likevel klarer en god spiller de fleste koder på 4 til 6 forsøk, fordi hvert svar utelukker mange muligheter på én gang.": "Ändå klarar en bra spelare de flesta koder på 4 till 6 försök, eftersom varje svar utesluter många möjligheter på en gång.",
  "<b>Start bredt.</b> Bruk to eller tre forskjellige farger i første forsøk, for eksempel rød, rød, blå, blå. Da lærer du mye om flere farger samtidig.": "<b>Börja brett.</b> Använd två eller tre olika färger i första försöket, till exempel röd, röd, blå, blå. Då får du veta mycket om flera färger samtidigt.",
  "<b>Tell pinnene.</b> Antall hvite pluss svarte forteller hvor mange av fargene dine som er med i koden, uansett plass.": "<b>Räkna pinnarna.</b> Antalet vita plus svarta visar hur många av dina färger som är med i koden, oavsett plats.",
  "<b>Flytt én ting om gangen.</b> Bytter du bare to kuler, ser du tydelig hva som skjedde med pinnene.": "<b>Flytta en sak i taget.</b> Byter du bara två kulor ser du tydligt vad som hände med pinnarna.",
  "<b>Bruk det du vet.</b> Gi aldri et forsøk som ikke kan være riktig ut fra svarene du allerede har fått.": "<b>Använd det du vet.</b> Gör aldrig ett försök som inte kan vara rätt utifrån svaren du redan har fått.",
  "<b>Ingen pinner er også et svar.</b> Da kan du stryke alle de fargene med én gang.": "<b>Inga pinnar är också ett svar.</b> Då kan du stryka alla de färgerna direkt.",
  "Eldre enn du tror": "Äldre än du tror",
  "Kodeknekkerspill har lange røtter. Et papir-og-blyant-spill kalt «Bulls and Cows» ble spilt med tall lenge før det fantes brettspill av denne typen. Der betyr en «okse» riktig siffer på riktig plass og en «ku» riktig siffer på feil plass.": "Spel där man knäcker koder har långa rötter. Ett spel med papper och penna som kallas ”Bulls and Cows” spelades med siffror långt innan det fanns brädspel av den här typen. Där betyder en ”tjur” rätt siffra på rätt plats och en ”ko” rätt siffra på fel plats.",
  "Brettspillet fra 1970": "Brädspelet från 1970",
  "Det kjente brettspillet Mastermind med fargede kuler ble laget i 1970 av Mordecai Meirowitz, en israelsk postmester og telekomekspert. Det ble en stor salgssuksess på 1970-tallet.": "Det kända brädspelet Mastermind med färgade kulor skapades 1970 av Mordecai Meirowitz, en israelisk postmästare och telekomexpert. Det blev en stor försäljningsframgång på 1970-talet.",
  "Matematikken bak": "Matematiken bakom",
  "I 1977 viste dataforskeren Donald Knuth at med 4 plasser og 6 farger kan enhver kode alltid knekkes på 5 forsøk eller færre, hvis man spiller helt perfekt.": "År 1977 visade dataforskaren Donald Knuth att med 4 platser och 6 färger kan varje kod alltid knäckas på 5 försök eller färre, om man spelar helt perfekt.",
  "Statistikken din og språket du har valgt, lagres bare i nettleseren din. Ingen andre ser det.": "Din statistik och språket du har valt sparas bara i din webbläsare. Ingen annan ser det.",
  "Da får vi det du skriver, sammen med programnavn, versjon, nettlesertype og land. Meldingene lagres hos en amerikansk nettjeneste.": "Då får vi det du skriver, tillsammans med programnamn, version, typ av webbläsare, land och att spelet var på svenska. Meddelandena sparas hos en amerikansk webbtjänst.",
  "Tommel opp for Kodeknekker": "Tummen upp för Kodeknekker",
  // Felles med de andre spillene
  "Spillet har ingen reklame og ingen innlogging, og det bruker ikke informasjonskapsler (cookies). Hvis noe av dette endrer seg, står det her.": "Spelet har ingen reklam och ingen inloggning, och det använder inte kakor (cookies). Om något av det här ändras står det här.",
  "Historien": "Historien",
  "Språk": "Språk",
  "Lukk": "Stäng",
  "Slik spiller du": "Så spelar du",
  "Vis på TV": "Visa på tv",
  "Personvern": "Integritet",
  "Hvem står bak?": "Vem ligger bakom?",
  "Norsk eller svensk": "Norska eller svenska",
  "Fra telefon og nettbrett kan skjermen vises på TV-en. TV-en og telefonen må være på samme nett.": "Från telefon och surfplatta kan skärmen visas på tv:n. Tv:n och telefonen måste vara på samma nät.",
  "<b>Samsung-telefon:</b> Åpne spillet, sveip ned fra toppen og trykk på «Smart View». Velg TV-en, og velg å vise hele skjermen. Er noe av bildet borte på TV-en, sett sideforholdet i Smart View tilbake til det vanlige.": "<b>Samsung-telefon:</b> Öppna spelet, svep ned från toppen och tryck på ”Smart View”. Välj tv:n och välj att visa hela skärmen. Saknas en del av bilden på tv:n ändrar du tillbaka bildförhållandet i Smart View till det vanliga.",
  "<b>Andre Android-telefoner:</b> Sveip ned og se etter «Cast» eller «Skjermcasting».": "<b>Andra Android-telefoner:</b> Svep ned och leta efter ”Casta” eller ”Cast”.",
  "<b>iPhone og iPad:</b> Åpne Kontrollsenter og trykk på «Skjermspeiling». Det krever en TV med AirPlay eller en Apple TV.": "<b>iPhone och iPad:</b> Öppna Kontrollcenter och tryck på ”Skärmdubblering”. Det kräver en tv med AirPlay eller en Apple TV.",
  "TV-en viser det samme som telefonen. Det virker både i nettleseren og i appen.": "Tv:n visar samma sak som telefonen. Det fungerar både i webbläsaren och i appen.",
  "<b>Vi henter ikke inn opplysninger som kan knyttes til deg som person.</b> Eneste unntak er det du selv velger å skrive i en tilbakemelding.": "<b>Vi samlar inte in uppgifter som kan knytas till dig som person.</b> Enda undantaget är det du själv väljer att skriva i en återkoppling.",
  "Det som blir på din enhet": "Det som stannar på din enhet",
  "Det vi teller": "Det vi räknar",
  "Besøk på denne siden telles med Cloudflare Web Analytics: antall besøk, land, nettleser, operativsystem, type enhet og hvilken side du kom fra. Vi ser ikke hvem du er.": "Besök på den här sidan räknas med Cloudflare Web Analytics: antal besök, land, webbläsare, operativsystem, typ av enhet och vilken sida du kom från. Vi ser inte vem du är.",
  "Hvis du sender en tilbakemelding": "Om du skickar en återkoppling",
  "<b>E-post er frivillig.</b> Tilbakemeldinger fungerer like fint uten. Skriv den bare hvis du vil åpne for et svar, men det er ikke sikkert du får det. Adressen knyttes kun til den ene tilbakemeldingen, og blir ikke samlet eller brukt på noen annen måte.": "<b>E-post är frivilligt.</b> Återkoppling fungerar lika bra utan. Skriv den bara om du vill kunna få ett svar, men det är inte säkert att du får det. Adressen knyts bara till den här återkopplingen och samlas inte eller används på något annat sätt.",
  "Hvis du gir tommel opp": "Om du ger tummen upp",
  "Da får vi vite at spillet har fått én tommel opp til, og ingenting om hvem som ga den. Antallet lagres hos Cloudflare og kan vises på Enurs verksted. Nettleseren din husker at du har trykket. Trykk en gang til for å ta tommelen tilbake.": "Då får vi veta att spelet har fått en tumme upp till, och ingenting om vem som gav den. Antalet sparas hos Cloudflare och kan visas på Enurs verkstad. Din webbläsare minns att du har tryckt. Tryck en gång till för att ta tillbaka tummen.",
  "Slik er det i dag": "Så är det i dag",
  "Hvem har laget dette?": "Vem har gjort det här?",
  "Dette er et hobbyprosjekt. Ideene er mine, og jeg bestemmer hvordan alt skal virke. Claude, en KI-assistent, tegner og skriver koden etter mine beskrivelser. Ingen programmer regnes som ferdige før jeg har prøvd dem og godkjent at de er blitt slik jeg vil ha dem.": "Det här är ett hobbyprojekt. Idéerna är mina, och jag bestämmer hur allt ska fungera. Claude, en AI-assistent, ritar och skriver koden efter mina beskrivningar. Inga program räknas som färdiga förrän jag har provat dem och godkänt att de har blivit som jag vill ha dem.",
  "Liker du dette spillet?": "Gillar du det här spelet?",
  "Da finner du kanskje flere du liker i Enurs verksted. Alt er gratis, og ingenting må installeres.": "Då hittar du kanske fler som du gillar i Enurs verkstad. Allt är gratis, och inget behöver installeras.",
  "Se flere programmer": "Se fler program",
  "🧰 Flere programmer i Enurs verksted": "🧰 Fler program i Enurs verkstad",
  "Et Enur-spill · versjon {0}": "Ett Enur-spel · version {0}",
  "Meld fra om feil, forslag eller ros": "Berätta om fel, förslag eller beröm",
  "💬 Gi tilbakemelding": "💬 Ge återkoppling",
  "Gi tilbakemelding": "Ge återkoppling",
  "Liker du spillet? Gi en tommel opp": "Gillar du spelet? Ge tummen upp",
  "Tommelen kom ikke fram.": "Tummen kom inte fram.",
  "Takk for tommelen!": "Tack för tummen!",
  "Tommelen er tatt tilbake.": "Tummen är tillbakatagen.",
  "Fikk ikke kontakt. Sjekk nettet og prøv igjen.": "Det gick inte att ansluta. Kontrollera nätet och försök igen.",
  "Har du funnet en feil, har du et forslag, eller er det noe du liker? Skriv det her, så kommer det fram til den som har laget spillet.": "Har du hittat ett fel, har du ett förslag, eller är det något du gillar? Skriv det här, så kommer det fram till den som har gjort spelet.",
  "Hva gjelder det?": "Vad gäller det?",
  "🐞 Feil": "🐞 Fel",
  "💡 Forslag": "💡 Förslag",
  "👍 Ros": "👍 Beröm",
  "💬 Annet": "💬 Annat",
  "Din melding": "Ditt meddelande",
  "Skriv så konkret du kan. Ved feil: hva gjorde du, og hva skjedde?": "Skriv så konkret du kan. Vid fel: vad gjorde du, och vad hände?",
  "{0} av 4000 tegn": "{0} av 4000 tecken",
  "0 av 4000 tegn": "0 av 4000 tecken",
  "<b>E-post</b> (frivillig, kan stå tomt)": "<b>E-post</b> (frivilligt, kan lämnas tomt)",
  "<b>Tilbakemeldingen fungerer like fint uten e-post.</b> Skriv den bare hvis du vil åpne for et svar. Det er ikke sikkert du får svar.": "<b>Återkopplingen fungerar lika bra utan e-post.</b> Skriv den bara om du vill kunna få ett svar. Det är inte säkert att du får svar.",
  "navn@eksempel.no": "namn@exempel.se",
  "Nettside": "Webbplats",
  "Med meldingen følger programnavn, versjon, nettlesertype og land. Ikke skriv passord eller andre personlige opplysninger. Les mer under «Personvern» i hjelpen.": "Med meddelandet följer programnamn, version, typ av webbläsare, land och att spelet är på svenska. Skriv inte lösenord eller andra personliga uppgifter. Läs mer under ”Integritet” i hjälpen.",
  "Takk! Meldingen er sendt.": "Tack! Meddelandet är skickat.",
  "Den blir lest. Skrev du e-post, kan det hende du får svar, men det er ikke sikkert.": "Det blir läst. Skrev du e-post kan det hända att du får svar, men det är inte säkert.",
  "Avbryt": "Avbryt",
  "Send": "Skicka",
  "Skriv litt mer før du sender.": "Skriv lite mer innan du skickar.",
  "E-postadressen ser ikke riktig ut. Rett den, eller la feltet stå tomt.": "E-postadressen ser inte rätt ut. Rätta den, eller lämna fältet tomt.",
  "Sender …": "Skickar …",
  "Meldingen kom ikke fram.": "Meddelandet kom inte fram.",
  " Teksten din er tatt vare på.": " Din text finns kvar.",
};
