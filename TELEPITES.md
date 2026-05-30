# Heti Edzés – Telepítési útmutató

Ez egy **PWA** (Progressive Web App): egy "okos weboldal", ami a telefonodon úgy viselkedik, mint egy rendes app. Offline is megy, képernyő-ébrentartással és hangokkal.

Mivel a hangok, a képernyő-ébrentartás és az offline működés **csak HTTPS-en** működik (a sima fájl-megnyitás `file://` nem elég), az appot először fel kell tölteni egy ingyenes tárhelyre. Két út van – válaszd, amelyik szimpatikusabb.

---

## A) opció: Netlify Drop (leggyorsabb, 2 perc, nem kell fiók)

1. Csomagold ki a `workout-app.zip`-et a gépeden egy mappába.
2. Menj a böngészőben ide: **https://app.netlify.com/drop**
3. Húzd rá a **kicsomagolt `workout-app` mappát** az oldalra (az egész mappát, nem a zipet).
4. Kapsz egy linket, valami ilyesmit: `https://valami-random-nev.netlify.app`
5. Ezt a linket nyisd meg a **telefonod Chrome böngészőjében**.
6. Chrome → jobb felül a három pont → **"Hozzáadás a kezdőképernyőhöz"** / "Telepítés".
7. Kész: ott az ikon a kezdőképernyőn, megnyitható appként.

> Megjegyzés: ingyenes fiók nélkül a link átmeneti. Ha véglegesíteni akarod, regisztrálj (ingyenes), vagy használd a B) opciót.

---

## B) opció: GitHub Pages (ingyenes, állandó, kell egy GitHub fiók)

1. Hozz létre egy ingyenes fiókot: **https://github.com** (ha még nincs).
2. Jobb felül **+** → **New repository**. Adj neki nevet (pl. `edzes`), legyen **Public**, **Create repository**.
3. Az új repó oldalán: **"uploading an existing file"** link (vagy Add file → Upload files).
4. Csomagold ki a zipet, és húzd be **a `workout-app` mappa TARTALMÁT** (tehát az `index.html`, `manifest.json`, `sw.js`, az `icon-*.png`-k, és a `sounds/` meg `data/` mappák) – ne magát a `workout-app` mappát, hanem ami benne van.
5. Lent **Commit changes**.
6. A repóban: **Settings** (fent) → bal oldalt **Pages**.
7. "Build and deployment" alatt **Source: Deploy from a branch**, Branch: **main** / **(root)** → **Save**.
8. Várj 1-2 percet. A Pages oldal tetején megjelenik a link: `https://felhasznalonev.github.io/edzes/`
9. Ezt nyisd meg a **telefonod Chrome böngészőjében**, majd Chrome → három pont → **"Hozzáadás a kezdőképernyőhöz"**.

---

## Használat

- **EDZÉS INDÍTÁSA** – elindul az aktuális terved, időzítővel és hanggal.
- **Edzésterv szerkesztése** – húzd a ⋮⋮ fogantyút az átrendezéshez; a ⚙ gombbal állítod be körönként az ismétléseket/időt és a pihenőt; a ✕ töröl. Alul a "Választható gyakorlatok" listából a **+** gombbal adsz hozzá újat.
- **Beállítások** – nyelv (HU/EN), hangok ki/be, képernyő ébrentartása, alapértelmezett pihenőidők.

## Fontos az első indításnál

- Az **első edzésnél engedélyezd a hangot**: az első koppintásra (EDZÉS INDÍTÁSA) feloldódik a hanglejátszás. Ha néma marad, ellenőrizd, hogy a telefon nincs-e néma módban, és a média-hangerő fel van-e tekerve.
- A **képernyő-ébrentartás** csak akkor működik, ha a böngésző támogatja (Chrome igen). Ha valamiért nem, a Beállításokban ki tudod kapcsolni.

## Saját hangok cseréje

A `sounds/` mappában vannak az mp3-ak. Ha újat veszel fel, ugyanazzal a névvel (pl. `countdown_3_HU.mp3`) cseréld le, és töltsd fel újra. A névkonvenció: `<esemény>_<szám>_<nyelv>.mp3`.
