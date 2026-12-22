# PLUVI — strona internetowa

Strona używa React, TypeScript i Vite. Oferta jest dostępna pod adresem /oferta
oraz pod poprzednim adresem /pompy. Pozostałe podstrony to /, /o-nas, /system, /aplikacja,
/konfigurator, /kontakt, /polityka-prywatnosci i /regulamin.

## Lokalnie (PowerShell)

    npm.cmd install
    npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort

Otwórz http://127.0.0.1:5173/. Terminal musi pozostać otwarty.
npm.cmd działa również przy zablokowanych skryptach PowerShell.

## Publikacja

Push na main uruchamia .github/workflows/deploy.yml i wdraża GitHub Pages.
Workflow odczytuje bazową ścieżkę skonfigurowanej witryny, buduje aplikację
i uruchamia scripts/prepare-pages.mjs. Każda podstrona dostaje własny dokument
wejściowy, więc można ją otwierać bezpośrednio i odświeżać. 404.html jest fallbackiem.

Lokalna kontrola paczki dla domeny głównej:

    npm.cmd run build
    node scripts/prepare-pages.mjs
    npm.cmd run preview -- --host 127.0.0.1

## Edycja

- W src/data/content.ts znajdziesz dane firmy i nawigację.
- Stronę główną i opis systemu znajdziesz w src/pages/Home.tsx i src/pages/System.tsx.
- Katalog, porównanie i szczegóły produktów są w src/components/Applications.tsx. Wygląd określa src/offer.css.
- Interaktywny podgląd na /aplikacja i /system korzysta z src/components/AppDemo.tsx oraz src/components/demo/. Zmiany odczytów, ustawień i planu są lokalne i nie są zapisywane po opuszczeniu widoku.
- W src/data/configurator.ts znajdziesz warianty, wyposażenie i treść zapytania.
- Konfigurator korzysta z src/pages/Configurator.tsx, src/components/ProductStage.tsx i src/configurator.css.
- Podstronę o firmie edytuj w src/pages/About.tsx i src/about.css.

Konfigurator zachowuje wybór w adresie. PLUVI GX i PLUVI Electric korzystają ze
sterownika PLUVI 3.3. W wersji Electric łączy się on ze skrzynką elektryczną pompy.
PLUVI Sensor działa samodzielnie lub z GX. Dostępne są cztery warianty pomiarowe
(ciśnienie wody, temperatura, termometr suchy i mokry oraz wilgotność gleby).
Każdy parametr measure dodaje jeden moduł. Osobny link prowadzi do zapytania
o integrację innego urządzenia.

Na stronie głównej odtwarzany jest nowy montaż oryginalnego filmu PLUVI.
W public/videos znajdują się sad.mp4 i pionowy sad-mobile.mp4. Komponent
Hero korzysta z public/images/oferta/poster.webp, kiedy odtwarzanie jest
wyłączone. Automatycznie zatrzymuje film po przewinięciu strony albo ukryciu
karty i respektuje preferencję ograniczenia ruchu.

Przycisk „Obejrzyj film” otwiera minutowy spot z lektorem i opcjonalnymi
polskimi napisami. Film pobiera się po kliknięciu. Przy podmianie nagrania
zaktualizuj public/videos/pluvi-60s.mp4 oraz public/videos/pluvi-60s.vtt.

Przykładowe ścieżki do sprawdzenia po kompilacji

- /aplikacja

- /oferta?produkt=electric
- /konfigurator?model=sensor&measure=temperature
- /konfigurator?model=gx&measure=dry-wet&measure=soil
- /konfigurator?model=custom

Wizualizacje w public/images/oferta/ powstały na podstawie modeli obudów,
zdjęć z sadu i wizualizacji produktu. Pokazują przykładowy montaż. Podgląd
linku korzysta z public/pluvi-oferta.jpg.

Formularz wysyła dane dopiero po zatwierdzeniu przez użytkownika do istniejącego
endpointu PHP na home.pl. Konfigurator oraz prezentacja aplikacji nie łączą się
ze sprzętem i nie składają automatycznych zamówień. Testów nie należy wykonywać
przez wysyłanie zgłoszeń do produkcyjnego endpointu.

## Unicorn Hub — źródła

- Nagroda Publiczności: https://edycja2.unicornhub.pl/2026/06/21/zobacz-co-dzialo-sie-na-demo-day/
- Oficjalny pasek znaków: https://edycja2.unicornhub.pl/wp-content/uploads/2024/08/4_polska_wschodnia_kolor.jpg
- Opis programu: https://edycja2.unicornhub.pl/dokumenty/

Informacja o współfinansowaniu dotyczy udziału w inkubacji, nie przyznania spółce
odrębnej dotacji. Materiały robocze, wewnętrzny audyt treści i źródłowe duże PNG
pozostają lokalne; nie są potrzebne do zbudowania witryny.
