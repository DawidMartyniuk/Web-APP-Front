# Web-APP-Front — Frontend (Vue.js)

Krótkie demo i wizytówka projektu do portfolio. Aplikacja frontendowa zbudowana przy użyciu Vue.js i Vuetify — przykład panelu zarządzania klientami, projektami i estymacjami.

## Najważniejsze

- Prosty, czytelny interfejs (Vuetify)
- Autoryzacja oparta o JWT (lokalnie przechowywany token)
- Przykładowe widoki: lista klientów, projekty, estymacje, panel administracyjny
- Gotowe skrypty do uruchomienia i budowy

## Technologie

- Vue.js 2/3 (w zależności od konfiguracji projektu)
- Vuetify (UI)
- Axios (HTTP)
- CryptoJS (szyfrowanie lokalnych danych)
- Node.js, npm

## Struktura repozytorium (skrót)

```
frontend/
  ├─ public/
  ├─ src/
  │   ├─ assets/
  │   ├─ components/
  │   ├─ router/
  │   └─ main.js
  ├─ package.json
  └─ vue.config.js
```

## Uruchomienie lokalne

1. Sklonuj repo:

```
git clone https://github.com/USERNAME/REPO.git
cd REPO/frontend
```

2. Zainstaluj zależności:

```
npm install
```

3. Uruchom w trybie deweloperskim:

```
npm run serve
```

4. Aplikacja powinna być dostępna pod: http://localhost:8080

## Budowanie

```
npm run build
```

## Konfiguracja środowiska

- Jeśli aplikacja komunikuje się z API, ustaw adres API w pliku konfiguracyjnym lub w zmiennych środowiskowych (np. `VUE_APP_API_BASE_URL`).
- Przykład w PowerShell:

```
$env:VUE_APP_API_BASE_URL = "http://127.0.0.1:8000"
npm run serve
```

## Co warto dodać przed publikacją w portfolio

- Krótki opis problemu, który rozwiązuje aplikacja
- Link do działającego demo (Vercel / Netlify / GitHub Pages)
- Zrzuty ekranu lub krótki film pokazowy
- Instrukcja logowania (jeśli są testowe konto/hasła)
- Krótki changelog i lista najważniejszych commitów

## Autor

Dawid Martyniuk — frontend developer

Kontakt: uzupełnij swój e‑mail lub link do LinkedIn / GitHub

## Licencja

Projekt udostępniony na licencji MIT — dostosuj według potrzeb.
