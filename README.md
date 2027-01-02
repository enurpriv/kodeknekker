# Kodeknekker

**Adresse:** https://enurpriv.github.io/kodeknekker/  
**Delekopi (uten GitHub):** https://kodeknekker.enurr.workers.dev, oppdateres av seg selv ved hver fletting

## Hva programmet gjør
Et kodeknekkerspill i nettleseren. Datamaskinen lager en hemmelig fargekode, og du skal gjette den.
Etter hvert forsøk får du små svar-pinner som forteller hvor mange farger som er riktige, og om de står på riktig plass.

Svar-pinner: hvit = riktig farge på riktig plass, svart med lys ring = riktig farge på feil plass.
Etter hvert forsøk spretter et fjes fram (tommel opp eller ned). Seier feires med fyrverkeri, konfetti, ballonger eller stjerneregn, og tap gir et trist fjes.
Spørsmålstegnet øverst til høyre åpner hjelp, tips, historien bak spillet, din egen statistikk og personvern.
«💬 Gi tilbakemelding» nederst i samme vindu sender feil, forslag, ros eller annet (e-post er frivillig) til en egen mottaker, som lager en sak i et privat repo.

Innstillinger: antall farger (4–8), antall plasser (3–6), antall forsøk, og om samme farge kan brukes flere ganger.

Norsk og svensk. Adressen med `#sv` eller `#no` bakerst åpner rett på språket.

## Filer
| Fil | Hva den er |
| --- | --- |
| `index.html` | Hele spillet |
| `sprak.js` | Den svenske teksten og språkvalget. Ny norsk tekst må også inn her |
| `verktoy/sprak-test.js`, `verktoy/enfil.py` | Prøver begge språk i en nettleser, og samler spillet i én fil til den private prøvesiden |
| `manifest.json` | Navn, farge og ikon når spillet installeres som app |
| `sw.js` | Gjør at spillet kan installeres og spilles uten internett |
| `icon-192.png`, `icon-512.png` | App-ikonet |
| `fredoka.woff2`, `nunito.woff2` | Skrifttypene Fredoka og Nunito, se `skrifttyper-lisens.txt` |

## Besøkstelling
Bare delekopien teller besøk, med Cloudflare Web Analytics (sidevisninger, land og type enhet, ikke hvem).
Jobben `.github/workflows/del-cloudflare.yml` setter inn kodelinjen og et avsnitt under «Personvern» i hjelpen der `index.html` har merkene `telling-hjelp` og `telling-kode`.
Adressen på GitHub teller ingenting. Tom `TELLEKODE` i jobben slår tellingen av.

## Status
Versjon 2.1 (2.1.2027): lysegrønn knapp «Flere programmer i Enurs verksted» nederst under «?», synlig på alle faner.

Versjon 2.0 (2.1.2027): hele spillet på norsk og svensk. Flaggene øverst bytter språk, også midt i et spill, og valget huskes.

Versjon 1.8 (2.1.2027): hjelpevinduet er bredere på PC, og fanene går over flere linjer, så alle er synlige på både PC og mobil.

Versjon 1.7 (1.1.2027): ny hjelpefane «Vis på TV», som forklarer hvordan skjermen vises på TV fra telefon og nettbrett.

Versjon 1.6 (30.12.2026): ny hjelpefane «Hvem står bak?», med lenke til Enurs verksted.

Versjon 1.5 (30.12.2026): «Hvem har laget dette?» nederst i hjelpefanen «Personvern».

Versjon 1.4 (29.12.2026): 👍 tommel opp ved siden av tilbakemeldingsknappen under «?». Bare programnavnet sendes, og nettleseren husker at den er gitt.

**Versjon 2.0** (står nederst i hjelpevinduet under «?»). Tallet økes ved hver endring som legges ut.

Ferdig og spillbar. Kan installeres som app på mobilen. Desember 2026: feiringer, reaksjonsfjes, hjelpevindu og statistikk lagt til. Versjon 1.3 (28.12.2026): skrifttypene ligger nå sammen med spillet, så ingenting hentes fra Google. Versjon 1.2 (27.12.2026): knapp for tilbakemelding og hjelpefane «Personvern».

Del av Runes programsamling – se startsiden https://enurpriv.github.io
