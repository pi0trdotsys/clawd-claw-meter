<div align="center">

<img src="assets/hero.svg" alt="" width="760">

# Claw Meter

**Pikselowy krab, który pilnuje Twojego zużycia Claude'a, żebyś nie musiał.**

[🇬🇧 English](README.md) · 🇵🇱 Polski

[![CI](https://github.com/pi0trdotsys/clawd-claw-meter/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/clawd-claw-meter/actions/workflows/ci.yml)
[![Wydanie](https://img.shields.io/github/v/release/pi0trdotsys/clawd-claw-meter)](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest)
![Aplikacja desktopowa Claude](https://img.shields.io/badge/Claude-desktop%20app-d97757)
[![Licencja](https://img.shields.io/github/license/pi0trdotsys/clawd-claw-meter)](LICENSE)
[![OpenSSF Scorecard](https://img.shields.io/ossf-scorecard/github.com/pi0trdotsys/clawd-claw-meter)](https://scorecard.dev/viewer/?uri=github.com/pi0trdotsys/clawd-claw-meter)

[**Pobierz**](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest) · [Strona](https://pi0trdotsys.github.io/clawd-claw-meter/) · [Lista zmian](CHANGELOG.md) · [Zgłoś problem](https://github.com/pi0trdotsys/clawd-claw-meter/issues)

</div>

Zdarzyło Ci się trafić na limit w połowie zadania? Albo patrzeć, jak kontekst się zapełnia, aż odpowiedzi robią się gorsze? Claw Meter stawia nad polem wiadomości małego, animowanego kraba. Mówi w dymku, pokazuje, co się dzieje, i szturcha Cię, zanim zrobi się drogo. Przy okazji zamienia całą aplikację Claude w przytulny, nocny terminal.

## Zrzuty ekranu

<p align="center">
  <img src="assets/demo.gif" alt="Krótkie demo: krab czyta, trafia na błąd, naprawia go, cieszy się, pokazuje statystyki dnia i zmienia kolor" width="760">
</p>

| Po polsku, nocą | Ostrzeżenie |
|:---:|:---:|
| <img src="assets/bar-pl.png" alt="Okno czatu z krabem w czapce nocnej i dymkiem: Dzień dobry! Najpierw kawa, potem kod." width="400"> | <img src="assets/bar-warning.png" alt="Spanikowany krab ostrzega, że kontekst jest zapełniony w 88%" width="400"> |

| W terminalu | Na claude.ai |
|:---:|:---:|
| <img src="assets/terminal-pl.png" alt="Sesja w terminalu z krabem ze znaków, ostrzeżeniem o limicie 5 h i trzema wskaźnikami" width="400"> | <img src="assets/browser-pl.png" alt="claude.ai z krabem w rogu i dymkiem z limitami 5-godzinnym i 7-dniowym" width="400"> |

Te podglądy tworzy kod rysujący samej wtyczki w makietach okien. W prawdziwej aplikacji kolory i odstępy mogą się trochę różnić.

## Funkcje

- **Zużycie jednym rzutem oka.** Kontekst w procentach i tokenach, limity 5-godzinny i 7-dniowy z czasem do resetu, rozmiar ostatniej odpowiedzi i szacowany koszt sesji.
- **Ostrzeżenia na czas:** przy 70% i 85% kontekstu, przy 75% i 90% limitów oraz gdy rośnie szacowany koszt. Każde powiadomienie wyskakuje raz na sesję, a dymek przypomina o problemie, dopóki trwa.
- **Porady, które oszczędzają tokeny:** `/compact`, świeże sesje, `CLAUDE.md`, tryb planu, subagenci, cache promptów i to, dlaczego długie wyniki narzędzi szkodzą.
- **Rady dopasowane do pracy.** Krab zauważa, czy debugujesz, testujesz, refaktoryzujesz, czytasz kod, używasz gita, czy szukasz informacji.
- **Pomoc w rzemiośle.** Krótkie, uczciwe zdania o debugowaniu, przeglądzie kodu, commitach, testach, lepszych promptach, przydatnych skrótach i bezpieczeństwie haseł.
- **Troska o Ciebie.** Delikatne przypomnienie o przerwie, domyślnie co 45 minut, oraz porady o oczach, postawie, wodzie, śnie i skupieniu.
- **Twój dzień, tydzień i małe zwycięstwa.** Odpowiedzi, sesje i szacowany koszt z dzisiaj, średnia z ostatnich siedmiu dni i dziesięć żartobliwych osiągnięć, na przykład pierwszy zielony test.
- **Postać, a nie tablica wskaźników.** Krab pracuje, czyta, testuje, krzywi się przy błędach, cieszy się z gotowej odpowiedzi i zasypia, gdy odejdziesz.
- **Po Twojemu.** Po polsku, po angielsku albo w języku, w którym piszesz, i w czterech kolorach motywu i kraba.
- **Cichy i lekki.** Proste animacje, bez ciągłego sprawdzania w tle i bez ruchu, jeśli tak ustawisz w systemie.

## Jak zacząć

### Wybierz swoją wersję

| Gdzie używasz Claude | Co zainstalować | Co dostajesz |
|---|---|---|
| Claude Code w aplikacji desktopowej | wtyczka | animowany krab, wszystkie liczby, motyw |
| Claude Code w terminalu | ta sama wtyczka | krab ze znaków, wszystkie liczby, bez motywu |
| claude.ai w przeglądarce | rozszerzenie | animowany krab, limity 5-godzinny i 7-dniowy, porady i przerwy |
| Zwykłe czaty, także w aplikacji desktopowej i mobilnej | skill | ocena czatu i streszczenie do nowego, gdy o to poprosisz |

### Instalacja wtyczki

**Bez komend.** Pobierz instalator, kliknij go dwa razy i naciśnij przycisk:

- Windows: [Install-ClawMeter.cmd](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/Install-ClawMeter.cmd)
- macOS: [Install-ClawMeter-macOS.zip](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/Install-ClawMeter-macOS.zip), najpierw rozpakuj

Znajdzie aplikację Claude, zainstaluje wtyczkę i poprosi o ponowne uruchomienie Claude. Pliki nie są podpisane, więc system może raz poprosić o potwierdzenie. Szczegóły są w [installer/README.md](installer/README.md) (po angielsku).

**Komendą.** W powłoce:

```bash
claude plugin install clawd-claw-meter --marketplace pi0trdotsys/clawd-claw-meter
```

Albo w sesji Claude Code w terminalu:

```
/plugin install clawd-claw-meter --marketplace pi0trdotsys/clawd-claw-meter
```

**W aplikacji desktopowej.** Kliknij **+** obok pola wiadomości, wybierz **Plugins**, potem **Add marketplace**, wpisz `pi0trdotsys/clawd-claw-meter` i wybierz **Add plugin**. Jeśli krab się nie pojawi, wpisz `/reload-plugins`.

### Instalacja rozszerzenia do przeglądarki

Pobierz [claw-meter-browser.zip](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/claw-meter-browser.zip) i rozpakuj.

- **Chrome, Edge, Brave:** otwórz `chrome://extensions`, włącz **Tryb dewelopera**, wybierz **Załaduj rozpakowane** i wskaż folder.
- **Firefox 140 lub nowszy:** otwórz `about:debugging#/runtime/this-firefox`, wybierz **Tymczasowo wczytaj dodatek** i wskaż `manifest.json`. Firefox zapomni go po zamknięciu, bo dodatek nie jest podpisany.

Kliknij ikonę rozszerzenia, aby zmienić kolor, język i przypomnienia o przerwie.

### Instalacja skilla do zwykłych czatów

Zwykłe czaty nie pozwalają wtyczce rysować na ekranie, więc krab odpowiada tam tylko na prośbę. Pobierz [claw-meter-skill.zip](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/claw-meter-skill.zip), dodaj go w Claude w **Customize > Skills**, a potem napisz „krabie, jak ciężki jest ten czat?”.

### Aktualizacja

```bash
claude plugin marketplace update clawd-claw-meter
claude plugin update clawd-claw-meter@clawd-claw-meter
```

Potem uruchom Claude ponownie.

## Ustawienia

| Ustawienie | Wartości | Domyślnie | Co robi |
|---|---|---|---|
| `accent` | `orange`, `green`, `purple`, `cyan` | `orange` | kolor motywu i kraba |
| `background` | `crab`, `stars`, `dark` | `crab` | przyciemniony krab i gwiazdy, same gwiazdy albo zwykłe ciemne tło |
| `language` | `auto`, `en`, `pl` | `auto` | `auto` idzie za językiem Twoich wiadomości |
| `wellbeing` | `true`, `false` | `true` | przypomnienia o przerwach i porady o dobrym samopoczuciu |
| `breakEvery` | `off`, `30`, `45`, `60`, `90` | `45` | co ile minut przypominać o przerwie |
| `terminal` | `full`, `compact`, `off` | `full` | krab w terminalu; małe okno zawsze dostaje wersję jednolinijkową |

**Dalej** pokazuje kolejne zdanie, **Ukryj** chowa kraba, a **Pokaż kraba** go przywraca.

<p align="center">
  <img src="assets/themes.png" alt="Ta sama rozmowa w kolorze pomarańczowym, zielonym, fioletowym i turkusowym, z krabem w pasującym kolorze" width="760">
</p>

## Co mówi krab

<p align="center">
  <img src="assets/crab-bubbles.gif" alt="Dymek pokazujący po kolei porady, liczby i ostrzeżenia oraz zasypiający krab" width="760">
</p>

| Sytuacja | Przykład |
|---|---|
| Twoje liczby | `Kontekst: 62% (124k z 200k tokenów)` · `Limit 5 h: 41%, reset za 98 min` |
| Trend | `Kontekst rośnie: +9% przez ostatnie 3 odp.` |
| Ostrzeżenie | `Kontekst 87%. Zrób /compact albo zacznij nową sesję!` |
| Coś się zmieniło | `Cache promptu wygasł: następna odpowiedź kosztuje trochę więcej` |
| Bieżąca praca | `Debugujesz? Najpierw odtwórz błąd, potem zmieniaj jedną rzecz naraz.` |
| Twój dzień | `Dziś: 14 odpowiedzi, sesji: 2, koszt ok. $1.35` |
| Twój tydzień | `Ostatnie dni (7): średnio 38 odpowiedzi i $2.10 dziennie` |
| Osiągnięcie | `Osiągnięcie odblokowane: Pierwszy zielony test` |
| Przerwa | `Minęło sporo czasu od ostatniej przerwy. Krótka przerwa teraz oszczędzi godzinę mglistego debugowania.` |
| Praca w IT | `Zmieniaj jedną rzecz naraz. Inaczej nie będziesz wiedzieć, co zadziałało.` |
| Lepszy prompt | `Podaj przykład oczekiwanego wyniku. Jeden przykład bije akapit opisu.` |
| Skrót | `Wpisz @ i nazwę, by wskazać mi plik bez wklejania.` |
| Bezpieczeństwo | `Nigdy nie wklejaj sekretów do czatu. Używaj zamienników, a prawdziwe klucze trzymaj w środowisku.` |
| Samopoczucie | `Przerwa dla oczu: spójrz na coś oddalonego o 6 metrów przez 20 sekund. Reguła 20-20-20 działa.` |
| Ciekawostka | `Ciekawostka: do okna kontekstu wlicza się cała rozmowa, razem z wynikami narzędzi.` |
| Odrobina charakteru | `Nie jestem marudny. Jestem po prostu dobrze opancerzony.` |

W każdym języku jest ponad **450 zdań**. Porady, ciekawostki i żarty są losowane jak karty z potasowanej talii, więc zobaczysz wszystkie, zanim któreś się powtórzy.

## Nastroje kraba

<p align="center">
  <img src="assets/crab-moods.gif" alt="Dziesięć animowanych krabów, po jednym na każdy nastrój" width="800">
</p>

| Nastrój | Kiedy |
|---|---|
| Spokojny | zwykła praca, od czasu do czasu podskok |
| Pracuje | właśnie wysłano wiadomość |
| Czyta, git, testuje | trwa szukanie, polecenie `git` albo test |
| Szczęśliwy | odpowiedź właśnie się skończyła |
| Krzywi się | wywołanie narzędzia się nie udało |
| Zaniepokojony, w panice | kontekst powyżej 70% albo 85% |
| Śpi | pięć spokojnych minut |
| W czapce nocnej | między 22:00 a 6:00 |

## Warto wiedzieć

- **Koszt to szacunek** według cen katalogowych. Przy subskrypcji może się nie pokazywać. Liczy się Twój prawdziwy rachunek.
- **Terminal pokazuje kraba, ale nie motyw.** Do jego przycisków dojdziesz z klawiatury przez `ctrl+x`, a potem `tab`.
- **Rozszerzenie czyta limity z nieudokumentowanego adresu claude.ai.** Jeśli Claude go zmieni, krab o tym powie i dalej będzie dawał porady. Nie widzi rozmiaru kontekstu ani kosztu.
- **Porady o samopoczuciu to nie porady medyczne.** Jeśli coś długo boli, idź do specjalisty.

## Prywatność

- **Nie zużywa Twoich tokenów.** Krab nigdy nie wywołuje modelu. Czyta tylko liczby, które sesja już ma. Wyjątkiem jest skill: działa w czacie, więc jego odpowiedzi liczą się jak każde inne.
- **Niczego nigdzie nie wysyła.** Wtyczka nie łączy się z siecią i nigdzie nie ma analityki. Rozszerzenie pyta o limity tylko claude.ai, korzystając z zalogowania na stronie, i nie czyta Twoich wiadomości.
- **O wszystkim decyduje na Twoim komputerze.** Żeby dobrać nastrój i porady, patrzy na narzędzia i polecenia użyte w sesji oraz na język Twoich wiadomości. Zapisuje tylko sumy dzienne, osiągnięcia, pokazane już ostrzeżenia i wybrany język.

## Technologie

- Wtyczka Claude Code w TypeScripcie i JavaScripcie, około 900 wierszy kraba w jednym pliku
- Pikselowa grafika rysowana jako animowane SVG
- Node.js do testów

## Dla deweloperów

```
hooks/messages.js       wszystko, co mówi krab, po angielsku i po polsku
hooks/logic.js          zasady porad, statystyk i osiągnięć
hooks/register.tsx      krab, motyw i połączenie z Claude
hooks/terminal.js       krab w terminalu
browser/                rozszerzenie do przeglądarki
chat/                   skill do zwykłych czatów
scripts/                budowanie plików wydania
installer/              instalatory dla Windows i macOS
docs/                   strona internetowa
tests/                  testy
```

Chcesz dodać zdanie? Dopisz je do listy w [`hooks/messages.js`](hooks/messages.js) albo dodaj cały nowy język obok `en` i `pl`. Pull requesty są mile widziane, zwłaszcza z nowymi językami.

Rozszerzenie, skill i instalatory zbudujesz do `dist/` poleceniem `node scripts/build.mjs`. `claude plugin test .` sprawdza, jak rysuje wtyczka.

Testy uruchomisz poleceniem `node --test`. Sprawdzają, czy oba języki mają te same listy, żadne zdanie się nie powtarza, każde mieści się w dymku, a manifesty są zgodne. [CI](.github/workflows/ci.yml) uruchamia je przy każdej zmianie.

### Wydawanie wersji

1. Ustaw nowy numer w `.claude-plugin/plugin.json` i `browser/manifest.json` i dodaj wpis na górze [listy zmian](CHANGELOG.md).
2. Scal do `main`, a potem wypchnij tag z tym samym numerem: `git tag v1.2.3 && git push origin v1.2.3`.

[Workflow wydania](.github/workflows/release.yml) uruchamia testy, buduje wszystkie cztery pliki i publikuje je z wpisem z listy zmian jako opisem. Zatrzyma się, jeśli tag, numery wersji i lista zmian się nie zgadzają.

## Status projektu

Aktywny. Nowe wersje opisuje [lista zmian](CHANGELOG.md).

## Licencja

[MIT](LICENSE)

Nieoficjalny projekt społecznościowy, niezwiązany z Anthropic. Krab to oryginalna grafika pikselowa.
