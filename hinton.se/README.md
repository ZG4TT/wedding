# hinton.se – bröllopssidan

Statisk sida för GitHub Pages. Allt som ska ändras finns i **`assets/config.js`**.

## 1. Google-formuläret för O.S.A.

1. Skapa ett nytt formulär i Google Formulär (på kontot där ni vill ha svaren).
2. Lägg till frågorna **i exakt den här formen**:

   | Fråga | Typ | Obligatorisk |
   |---|---|---|
   | Namn | Kort svar | Ja |
   | E-post | Kort svar | Ja |
   | Kommer du? | Flervalsfråga | Ja |
   | Allergier eller specialkost | Kort svar | Nej |
   | Hälsning till brudparet | Stycke | Nej |

   Svarsalternativen till *Kommer du?* måste vara skrivna **exakt** så här, annars sparas inte svaret:
   - `Ja, jag kommer gärna`
   - `Tyvärr kan jag inte komma`

3. Under **Inställningar**: stäng av *Samla in e-postadresser* och *Begränsa till 1 svar*. Annars kräver Google inloggning och svaren från hemsidan försvinner.
4. Under **Svar**: klicka på *Länka till kalkylark* så hamnar alla svar i ett Google-kalkylark.
5. Hämta ID-numren: klicka på ⋮ → **Hämta förifylld länk**. Fyll i något i varje fält och klicka på *Hämta länk*. Länken ser ut ungefär så här:

   `https://docs.google.com/forms/d/e/1FAIpQLSf…XYZ/viewform?entry.111=Test&entry.222=…`

   - Det som står mellan `/d/e/` och `/viewform` är **formId**.
   - Varje `entry.nnnn` hör till frågorna i samma ordning som ovan.

6. Klistra in värdena i `assets/config.js`:

   ```js
   googleForm: {
     formId: "1FAIpQLSf…XYZ",
     fields: {
       namn:        "entry.111",
       epost:       "entry.222",
       kommer:      "entry.333",
       specialkost: "entry.444",
       halsning:    "entry.555"
     }
   }
   ```

7. Testa genom att skicka ett svar från sidan och kontrollera att det dyker upp i kalkylarket.

## 2. Önskelistan i Boon

Kopiera dela-länken till önskelistan från Boon-appen och klistra in den som `boonUrl` i `assets/config.js`. Tills dess står det "Länk kommer snart" på sidan.

## 3. Lägga upp sidan på GitHub Pages

1. Skapa ett nytt **publikt** repository på GitHub, till exempel `hinton.se`.
2. Ladda upp **innehållet** i den här mappen till repots rot (*Add file → Upload files*), så att `index.html` ligger överst.
3. Gå till **Settings → Pages**. Välj *Deploy from a branch*, sedan `main` och `/ (root)`, och spara.
4. Skriv `hinton.se` under **Custom domain** och spara. Filen `CNAME` finns redan med.
5. Rekommenderat: verifiera domänen under din profils **Settings → Pages → Add a domain**. Det skyddar mot att någon annan tar över den.

## 4. DNS för hinton.se

Logga in hos den som hanterar DNS för hinton.se.

> ⚠️ **Rör inte MX-posterna** eller andra poster som hör till Google Workspace. Mejlen till @hinton.se går via dem.

Ändra eller lägg till följande:

| Typ | Namn | Värde |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | `<ditt-github-namn>.github.io` |

Ta bort eventuella gamla A-poster för `@`, till exempel en "parkeringssida" från domänleverantören.

När DNS har slagit igenom kryssar du i **Enforce HTTPS** under Settings → Pages. Det kan ta upp till ett dygn innan rutan går att välja.

## Bra att veta

- Sidan har `noindex`, så den syns inte i Googles sökresultat. Den är ändå öppen för alla som har adressen.
- O.S.A.-formuläret stängs automatiskt efter `rsvpDeadline` (17 mars 2027).
- Typsnitten är Crimson Pro och Pinyon Script (fria, OFL-licens) och ligger lokalt i `assets/fonts`.
- Blommorna kommer från inbjudan (`assets/img`).
