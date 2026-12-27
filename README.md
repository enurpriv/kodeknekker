# Kodeknekker

**Adresse:** https://enurpriv.github.io/kodeknekker/  
**Delekopi (uten GitHub):** https://kodeknekker.enurr.workers.dev, oppdateres av seg selv ved hver fletting

## Hva programmet gjør
Et kodeknekkerspill i nettleseren. Datamaskinen lager en hemmelig fargekode, og du skal gjette den.
Etter hvert forsøk får du små svar-pinner som forteller hvor mange farger som er riktige, og om de står på riktig plass.

Svar-pinner: hvit = riktig farge på riktig plass, svart med lys ring = riktig farge på feil plass.
Etter hvert forsøk spretter et fjes fram (tommel opp eller ned). Seier feires med fyrverkeri, konfetti, ballonger eller stjerneregn, og tap gir et trist fjes.
Spørsmålstegnet øverst til høyre åpner hjelp, tips, historien bak spillet og din egen statistikk.

Innstillinger: antall farger (4–8), antall plasser (3–6), antall forsøk, og om samme farge kan brukes flere ganger.

## Filer
| Fil | Hva den er |
| --- | --- |
| `index.html` | Hele spillet |
| `manifest.json` | Navn, farge og ikon når spillet installeres som app |
| `sw.js` | Gjør at spillet kan installeres og spilles uten internett |
| `icon-192.png`, `icon-512.png` | App-ikonet |

## Besøkstelling
Bare delekopien teller besøk, med Cloudflare Web Analytics (sidevisninger, land og type enhet, ikke hvem).
Jobben `.github/workflows/del-cloudflare.yml` setter inn kodelinjen og en linje i hjelpen der `index.html` har merkene `telling-hjelp` og `telling-kode`.
Adressen på GitHub teller ingenting. Tom `TELLEKODE` i jobben slår tellingen av.

## Status
**Versjon 1.1** (står nederst i hjelpevinduet under «?»). Tallet økes ved hver endring som legges ut.

Ferdig og spillbar. Kan installeres som app på mobilen. Desember 2026: feiringer, reaksjonsfjes, hjelpevindu og statistikk lagt til.

Del av Runes programsamling – se startsiden https://enurpriv.github.io
