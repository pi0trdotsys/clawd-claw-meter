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

Te podglądy tworzy kod rysujący samej wtyczki w makiecie okna czatu. W prawdziwej aplikacji kolory i odstępy mogą się trochę różnić.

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

### Instalacja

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
- **Krab mieszka w aplikacji desktopowej Claude.** Kolory działają też w innych miejscach, które obsługują motywy. Terminal ich nie pokazuje.
- **Porady o samopoczuciu to nie porady medyczne.** Jeśli coś długo boli, idź do specjalisty.

## Prywatność

- **Nie zużywa Twoich tokenów.** Krab nigdy nie wywołuje modelu. Czyta tylko liczby, które sesja już ma.
- **Niczego nigdzie nie wysyła.** Nie ma połączeń sieciowych ani analityki.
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
installer/              instalatory dla Windows i macOS
docs/                   strona internetowa
tests/                  testy
```

Chcesz dodać zdanie? Dopisz je do listy w [`hooks/messages.js`](hooks/messages.js) albo dodaj cały nowy język obok `en` i `pl`. Pull requesty są mile widziane, zwłaszcza z nowymi językami.

Testy uruchomisz poleceniem `node --test`. Sprawdzają, czy oba języki mają te same listy, żadne zdanie się nie powtarza, każde mieści się w dymku, a manifesty są zgodne. [CI](.github/workflows/ci.yml) uruchamia je przy każdej zmianie.

## Status projektu

Aktywny. Nowe wersje opisuje [lista zmian](CHANGELOG.md).

## Licencja

[MIT](LICENSE)

Nieoficjalny projekt społecznościowy, niezwiązany z Anthropic. Krab to oryginalna grafika pikselowa.
