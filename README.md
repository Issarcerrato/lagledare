# Lagledaren

Prototyp av en app där en lagledare (fotboll) sköter matcher, kalender, utskick, föräldrar, lagkassa och sociala medier på ett ställe.

- **Appen:** `public/index.html` – en fil, öppna i webbläsaren. Data sparas bara i den egna webbläsaren (localStorage). Exempeldata finns förifylld.
- **Spelarprofiler** (under Mer): samma flöde, innehåll och PDF som Spelarprofil-appen, men med lagets spelarlista och färger. Observationerna och profilerna sparas aldrig. PDF-biblioteken ligger i `public/vendor/` och typsnitten i `public/fonts/` (kopierade från Spelarprofil). Ändras frågor eller övningar i Spelarprofil ska `AGES`, `SKILLS` och `EX` i `index.html` uppdateras på samma sätt.
- **Koncept, tankar och byggordning:** [KONCEPT.md](KONCEPT.md)

AI-delarna (tolka matchannonser, svarsförslag, omskrivning av text, videoklipp) är i prototypen enkla regler eller platshållare. I nästa version ersätts de av Claude API.

## Publicera
Sidan publiceras automatiskt på GitHub Pages varje gång en ändring pushas till `main` (se `.github/workflows/pages.yml`). Pusha från GitHub Desktop.

- **Kod:** https://github.com/Issarcerrato/lagledare
- **Live:** https://issarcerrato.github.io/lagledare/
