# Servisna radionica — klijentska aplikacija

Projekt iz kolegija Tehnologije weba 2, ak. god. 2026./2027.

- **Autor:** Jan Milašin
- **Domena:** Servisna radionica
- **Glavni entitet:** uređaji (`/devices`)
- **Tehnologije:** Vite, React, React Router, Redux Toolkit, axios, Bootstrap

Jednostranična aplikacija za evidenciju uređaja zaprimljenih na popravak, njihovih
klijenata i radnih naloga. Tablica, pretraga, sortiranje i straničenje vlastita su
implementacija, bez gotovih tabličnih komponenata.

## Pokretanje

Potreban je Node.js 20 ili noviji. Pokreću se dva projekta, svaki u svom terminalu.

### 1. Poslužitelj

Poslužitelj se dobiva uz materijale kolegija (mapa `servisna-radionica`) i nije dio ovog
repozitorija.

```bash
cd servisna-radionica
npm install
npm run dev
```

Radi na `http://localhost:4300` i mora biti pokrenut prije klijentske aplikacije.

### 2. Klijentska aplikacija

U korijenu ovog repozitorija:

```bash
npm ci
```

Izradi datoteku `.env` iz predloška:

```bash
copy .env.example .env
```

Na macOS-u i Linuxu: `cp .env.example .env`

Datoteka `.env` sadrži samo adresu poslužitelja:

```
VITE_API_URL=http://localhost:4300
```

Adresa se nigdje ne nalazi u kodu, nego se čita iz varijable okoline
(`src/services/http.js:4`). Sama datoteka `.env` nije u repozitoriju, nego samo predložak
`.env.example`.

Razvojni poslužitelj:

```bash
npm run dev
```

Aplikacija je na `http://localhost:5173`.

Produkcijska gradnja i pregled:

```bash
npm run build
npm run preview
```

Pregled je na `http://localhost:4173`.

## Ispitni račun

Čitanje je dostupno svima. Prijavom se otključavaju unos, uređivanje i brisanje.

| Adresa e-pošte          | Lozinka      | Uloga     |
| ----------------------- | ------------ | --------- |
| `test@servis.hr`        | `lozinka123` | korisnik  |
| `goran.pavic@servis.hr` | `lozinka123` | djelatnik |

Za sve značajke aplikacije dovoljan je račun `test@servis.hr`.

## Zasloni i rute

| Zaslon                                                             | Ruta                       | Pristup     |
| ------------------------------------------------------------------ | -------------------------- | ----------- |
| Popis uređaja — pretraga, sortiranje, filtar po vrsti, straničenje | `/` i `/devices`           | javno       |
| Detalji uređaja s podacima o klijentu                              | `/devices/:id`             | javno       |
| Radni nalozi odabranog uređaja (ugniježđeno u detaljima)           | `/devices/:id/work-orders` | javno       |
| Unos novog uređaja                                                 | `/devices/new`             | prijavljeni |
| Uređivanje uređaja                                                 | `/devices/:id/edit`        | prijavljeni |
| Prijava                                                            | `/login`                   | javno       |
| Nepostojeća adresa                                                 | sve ostalo                 | javno       |

Sve rute imaju zajednički raspored (`src/pages/Layout.jsx`) i rade pri izravnom upisu
adrese i osvježavanju stranice.

## Tablica ispunjenosti ishoda

| Ishod | Zahtjev                                                                                     | Gdje                                                                                                                                                                                                                                                    |
| ----- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| I1    | Funkcionalna obrada podataka (`filter`, `sort`, `reduce`)                                   | `src/logic/deviceFilters.js:10`, `src/logic/deviceFilters.js:24`, `src/pages/DevicesListPage.jsx:55`                                                                                                                                                    |
| I1    | Nepromjenjivost — nastaju nove vrijednosti                                                  | `src/logic/deviceFilters.js:24`, `src/pages/DeviceFormPage.jsx:46`                                                                                                                                                                                      |
| I1    | Modularna struktura                                                                         | `src/components/`, `src/hooks/`, `src/logic/`, `src/services/`, `src/store/`                                                                                                                                                                            |
| I1    | Dva vlastita hooka, svaki na više mjesta                                                    | `src/hooks/useFetch.js:3` (`DeviceDetailPage.jsx:18`, `DeviceWorkOrdersPage.jsx:8`, `DeviceFormPage.jsx:22`), `src/hooks/useAuth.js:4` (`Layout.jsx:5`, `LoginPage.jsx:8`, `ProtectedRoute.jsx:5`, `DevicesListPage.jsx:22`, `DeviceDetailPage.jsx:15`) |
| I1    | Čiste funkcije izdvojene iz komponenata                                                     | `src/logic/deviceFilters.js:8`, `src/logic/deviceValidation.js:4`                                                                                                                                                                                       |
| I2    | Moderni JavaScript (bez `var`, arrow funkcije, template literals, destrukturiranje, moduli) | `src/services/devices.js:7`, `src/services/http.js:45`, `src/pages/DeviceFormPage.jsx:46`                                                                                                                                                               |
| I2    | Servisni sloj; bazna adresa iz varijable okoline                                            | `src/services/http.js:4`, `src/services/devices.js:1`                                                                                                                                                                                                   |
| I2    | Sva četiri REST glagola                                                                     | `src/services/http.js:84` (GET), `:86` (POST), `:88` (PUT), `:90` (DELETE)                                                                                                                                                                              |
| I2    | Pet stanja zahtjeva                                                                         | `src/pages/DevicesListPage.jsx:42` (mirovanje), `:47` (učitavanje), `:143` (prazno), `:51` (pogreška), `:148` (uspjeh)                                                                                                                                  |
| I2    | Obrada pogrešaka: nedostupan poslužitelj, 401 i 5xx                                         | `src/services/http.js:38`, `:47`, `:67`; tehnički tekst u konzoli `:36`                                                                                                                                                                                 |
| I3    | Sedam ruta: parametrizirana, ugniježđena, zajednički raspored, 404                          | `src/App.jsx:25`, `:26`, `:14`, `:37`                                                                                                                                                                                                                   |
| I3    | Šest vlastitih komponenata s propsima, jedna prima `children`; `key` je `id`                | `src/components/` (`ConfirmButton.jsx:1` prima `children`), `src/pages/DevicesListPage.jsx:165`                                                                                                                                                         |
| I3    | Obrazac: provjera unosa, pogreške poslužitelja uz polje, zaštita od dvostruke predaje       | `src/pages/DeviceFormPage.jsx:53`, `:66`, `:51`                                                                                                                                                                                                         |
| I3    | Zaštićene rute s povratkom na traženu adresu                                                | `src/components/ProtectedRoute.jsx:8`, `src/pages/LoginPage.jsx:14`                                                                                                                                                                                     |
| I3    | Responzivnost i pristupačnost tipkovnicom; oznaka uz svako polje                            | `src/pages/DevicesListPage.jsx:91`, `src/components/SortableHeader.jsx:5`, `src/components/FormField.jsx:4`                                                                                                                                             |
| I4    | Redux Toolkit s dva slicea                                                                  | `src/store/store.js:5`                                                                                                                                                                                                                                  |
| I4    | Asinkrone radnje uz praćenje tijeka zahtjeva                                                | `src/store/devicesSlice.js:4`, `:46`, `:50`, `:55`                                                                                                                                                                                                      |
| I4    | Perzistencija prijave; istek tokena obrađen na jednom mjestu                                | `src/store/authSlice.js:25`, `src/main.jsx:16`, `src/services/http.js:47`, `src/main.jsx:14`                                                                                                                                                            |
| I4    | Keširanje s poništavanjem nakon izmjene                                                     | `src/store/devicesSlice.js:36`, `:53`, `:60`, `src/pages/DevicesListPage.jsx:37`                                                                                                                                                                        |
| I4    | Jedan izvor istine; izvedene vrijednosti se izračunavaju                                    | `src/pages/DevicesListPage.jsx:24`, `:60`                                                                                                                                                                                                               |

## Upotreba jezičnih modela

Tijekom izrade projekta upotrebljavao sam jezični model Claude (Anthropic): za planiranje
strukture projekta, za pisanje dijelova koda uz objašnjenja koja sam pregledao, za provjeru
pokrivenosti zahtjeva po ishodima i za sastavljanje ove datoteke. Svaki redak predanog koda
pregledao sam i razumijem zašto je tako napisan.
