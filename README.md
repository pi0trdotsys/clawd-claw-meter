<div align="center">

# 🦀 Claw Meter

**A pixel crab that watches your Claude usage so you don't have to.**
**Pikselowy krab, który pilnuje Twojego zużycia Claude'a, żebyś nie musiał.**

[English](#english) · [Polski](#polski) · [Website / Strona](https://pi0trdotsys.github.io/clawd-claw-meter/)

![A pixel crab with a speech bubble showing context usage](assets/hero.svg)

![A short demo: the crab reads, hits an error, fixes it, cheers, shows today's stats and changes colour](assets/demo.gif)

![License: MIT](https://img.shields.io/badge/license-MIT-orange)
![Languages: EN + PL](https://img.shields.io/badge/languages-EN%20%2B%20PL-d97757)
[![Latest version](https://img.shields.io/github/v/release/pi0trdotsys/clawd-claw-meter?label=version&color=7ed957)](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest)
![About 900 lines of crab](https://img.shields.io/badge/crab%20lines-900%2B-ff8a2b)
[![OpenSSF Scorecard](https://img.shields.io/ossf-scorecard/github.com/pi0trdotsys/clawd-claw-meter)](https://scorecard.dev/viewer/?uri=github.com/pi0trdotsys/clawd-claw-meter)

</div>

---

## English

Ever hit a usage limit in the middle of a task? Or watched your context window quietly fill up until the answers got worse? **Claw Meter** puts a small, animated orange crab above your message box. It talks in a speech bubble, shows you what is going on, and gives you a nudge before things get expensive. It also makes your whole Claude desktop app look like a cosy late-night terminal.

### See it in action

The crab and its speech bubble live right above your message box:

![The bubble cycling through tips, numbers, warnings and sleep](assets/crab-bubbles.gif)

Numbers when things are calm, a warning when context is nearly full:

| Everyday numbers | A warning |
| --- | --- |
| ![Context and token usage in the bubble](assets/bar-numbers.png) | ![A panicking crab warning about 88% context](assets/bar-warning.png) |

Ten moods, each with its own little animation:

![The crab's ten moods, animated](assets/crab-moods.gif)

Four colour themes (`accent` setting), and the crab matches:

![Orange, green, purple and cyan themes side by side](assets/themes.png)

> These are previews rendered from the plugin's own drawing code in a mock chat window, so you can see the animations and wording before you install. Colours and spacing in the real app can differ slightly.

### Why you will like it

- **See your usage at a glance.** Context fill in percent and tokens, your 5-hour and 7-day limits with time to reset, the last reply's size, and an estimated session cost. No commands, no digging.
- **No more surprises.** The crab warns you at 70% and 85% context, at 75% and 90% of your limits, and as the estimated cost grows. Each notification pops up once per session, and the bubble keeps the warning in view while it still applies.
- **Spend fewer tokens.** Practical tips about `/compact`, fresh sessions, `CLAUDE.md`, plan mode, subagents, prompt caching and why long tool output hurts.
- **Look after yourself.** A gentle break reminder (every 45 minutes by default, your choice), plus eye, posture, hydration, sleep and focus tips written for people who sit at a computer all day.
- **Get better at your job.** Short, honest advice on debugging, code review, commits, testing, security hygiene and working with other humans.
- **Get better answers.** Prompting tips, handy commands and shortcuts, and safe habits for secrets and scripts.
- **Tips that fit what you are doing.** The crab notices whether you are debugging, testing, refactoring, exploring code, working with git or researching, and picks advice for that.
- **Your day at a glance.** Replies, sessions and estimated cost so far today, plus your average over the last seven days, kept on your machine only.
- **Make it yours.** Orange, green, purple or cyan, for the whole theme and the crab.
- **Small wins.** Ten playful achievements, such as your first green test, a bug squashed, a seven-day streak or an early-bird reply.
- **A character, not a dashboard.** The crab has moods. It works, reads, tests, winces at errors, cheers when a reply is done, panics when context is nearly full, and falls asleep when you leave.
- **Speaks your language.** English and Polish, and it can follow the language you write in.
- **Quiet and light.** Simple stepped animations, no polling, no network calls, and a motion-friendly fallback for people who prefer less movement.

### What the crab says

| Situation | Example |
| --- | --- |
| Your numbers | `Context: 62% (124k of 200k tokens)` · `5-hour limit: 41%, resets in 98 min` |
| A trend | `Context is growing: +9% over the last 3 replies` |
| A warning | `Context 87%. Run /compact or start a fresh session!` |
| A situational tip | `Prompt cache expired: the next reply costs a bit more` |
| Advice for your current work | `Debugging? Reproduce it first, then change one thing at a time.` |
| Your day | `Today so far: 14 replies, 2 sessions, about $1.35` |
| Your week | `Last 7 days: about 38 replies and $2.10 a day` |
| An achievement | `Achievement unlocked: First green test` |
| A break reminder | `A while since your last break. A short one now saves an hour of foggy debugging later.` |
| IT advice | `Change one thing at a time when debugging. Otherwise you will not know what worked.` |
| A prompting tip | `Give an example of the output you expect. One example beats a paragraph of description.` |
| A shortcut | `Type @ and a name to point me at a file without pasting it.` |
| A security habit | `Never paste secrets into a chat. Use placeholders and keep real keys in your environment.` |
| Well-being | `Eye break: look at something 20 feet away for 20 seconds.` |
| A fun fact | `Fun fact: the whole conversation, tool output included, counts toward the context window.` |
| A little personality | `I am not crabby. I am just well-armoured.` |

There are more than **450 lines per language**. Lines come from a shuffle bag, so you see all of them before any repeats.

### The crab's moods

| Mood | When |
| --- | --- |
| Calm | Normal use, with the occasional hop |
| Working | You just sent a message |
| Reading, git, testing | A search or read, a `git` command, or a test run is in progress |
| Happy | A reply just finished |
| Wincing | A tool call failed |
| Worried / Panicking | Context above 70% / 85% |
| Asleep | Five quiet minutes |
| Nightcap | Between 22:00 and 06:00 |

### Install

**Easiest, no commands.** Download the installer, double-click it, press the button:

- Windows: [Install-ClawMeter.cmd](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/Install-ClawMeter.cmd)
- macOS: [Install-ClawMeter-macOS.zip](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/Install-ClawMeter-macOS.zip) (unzip first)

It finds the Claude app, installs the plugin, and tells you to restart Claude. Your system may ask you to confirm once, because the files are not signed (details in [installer/README.md](installer/README.md)).

**With a command.** In a terminal Claude Code session:

```
/plugin install clawd-claw-meter --marketplace pi0trdotsys/clawd-claw-meter
```

From a shell:

```
claude plugin install clawd-claw-meter --marketplace pi0trdotsys/clawd-claw-meter
```

In the desktop app: click **+** next to the prompt box, choose **Plugins**, **Add marketplace**, enter `pi0trdotsys/clawd-claw-meter`, then **Add plugin**. Run `/reload-plugins` if the crab does not appear straight away.

### Settings

| Setting | Values | Default | What it does |
| --- | --- | --- | --- |
| `accent` | `orange`, `green`, `purple`, `cyan` | `orange` | Colour of the theme and the crab |
| `background` | `crab`, `stars`, `dark` | `crab` | A dimmed crab and stars, stars only, or a plain dark background |
| `language` | `auto`, `en`, `pl` | `auto` | `auto` follows the language of your messages |
| `wellbeing` | `true`, `false` | `true` | Turns break reminders and well-being lines on or off |
| `breakEvery` | `off`, `30`, `45`, `60`, `90` | `45` | Minutes between break reminders |

The **Next** button shows another line, **Hide** tucks the crab away, and **Show the crab** brings it back.

### Good to know

- **It does not use your tokens.** The crab never calls a model. It only reads the figures your session already has.
- **It does not send anything anywhere.** No network calls, no analytics. Everything stays on your machine, including today's totals.
- **Cost is an estimate.** It is calculated locally from list prices. On a subscription it may show nothing at all. Your real bill is the one that counts.
- **Where it works.** The crab bar is drawn in the Claude desktop app. The colour theme also applies on supported surfaces. The terminal draws no themes.
- **Well-being lines are general nudges, not medical advice.** If something hurts for long, see a professional.
- **Not affiliated with Anthropic.** This is an unofficial community project, and the crab is original pixel art.

### Make it yours

All the words live in one file: [`hooks/messages.js`](hooks/messages.js). Add a line to a list, or add a whole new language next to `en` and `pl`. Pull requests with new lines (especially new languages) are welcome.

Run the checks with `node --test`. They make sure both languages have the same lists, no line is repeated, lines fit the bubble, and the manifests agree.

### License

MIT. See [LICENSE](LICENSE).

---

## Polski

Zdarzyło Ci się trafić na limit w połowie zadania? Albo patrzeć, jak okno kontekstu po cichu się zapełnia, aż odpowiedzi robią się gorsze? **Claw Meter** stawia nad polem wiadomości małego, animowanego, pomarańczowego kraba. Mówi w dymku, pokazuje, co się dzieje, i szturcha Cię, zanim zrobi się drogo. Przy okazji zamienia całą aplikację desktopową Claude w przytulny, nocny terminal.

### Zobacz, jak działa

Krab i jego dymek mieszkają tuż nad polem wiadomości:

![Dymek przechodzący przez porady, liczby, ostrzeżenia i sen](assets/crab-bubbles.gif)

Liczby, gdy jest spokojnie, i ostrzeżenie, gdy kontekst jest prawie pełny (tutaj po polsku, w nocy):

| Po polsku, nocą | Ostrzeżenie |
| --- | --- |
| ![Krab z czapką nocną i polskim powitaniem](assets/bar-pl.png) | ![Spanikowany krab ostrzegający o 88% kontekstu](assets/bar-warning.png) |

Dziesięć nastrojów, każdy z własną małą animacją:

![Dziesięć nastrojów kraba, animowane](assets/crab-moods.gif)

Cztery kolory (ustawienie `accent`), a krab dopasowuje się do motywu:

![Motywy pomarańczowy, zielony, fioletowy i turkusowy obok siebie](assets/themes.png)

> To podglądy wyrenderowane z kodu rysującego samej wtyczki w makiecie okna czatu, żebyś mógł zobaczyć animacje i teksty przed instalacją. Kolory i odstępy w prawdziwej aplikacji mogą się nieznacznie różnić.

### Dlaczego Ci się spodoba

- **Zużycie jednym rzutem oka.** Zapełnienie kontekstu w procentach i tokenach, limity 5-godzinny i 7-dniowy z czasem do resetu, rozmiar ostatniej odpowiedzi i szacowany koszt sesji. Bez komend i szukania.
- **Koniec niespodzianek.** Krab ostrzega przy 70% i 85% kontekstu, przy 75% i 90% limitów oraz gdy rośnie szacowany koszt. Każde powiadomienie wyskakuje raz na sesję, a dymek przypomina o ostrzeżeniu, dopóki jest aktualne.
- **Mniej tokenów.** Praktyczne wskazówki o `/compact`, świeżych sesjach, `CLAUDE.md`, trybie planu, subagentach, cache promptów i o tym, dlaczego długie wyniki narzędzi szkodzą.
- **Dbaj o siebie.** Delikatne przypomnienie o przerwie (domyślnie co 45 minut, do wyboru) oraz porady o oczach, postawie, nawodnieniu, śnie i skupieniu, pisane dla ludzi siedzących cały dzień przy komputerze.
- **Bądź lepszy w tym, co robisz.** Krótkie, uczciwe rady o debugowaniu, code review, commitach, testach, higienie bezpieczeństwa i pracy z innymi ludźmi.
- **Lepsze odpowiedzi.** Wskazówki, jak pisać prompty, przydatne komendy i skróty oraz bezpieczne nawyki wokół sekretów i skryptów.
- **Porady dopasowane do pracy.** Krab zauważa, czy debugujesz, testujesz, refaktoryzujesz, czytasz kod, pracujesz z gitem albo szukasz informacji, i dobiera do tego wskazówki.
- **Twój dzień w skrócie.** Odpowiedzi, sesje i szacowany koszt z dzisiaj oraz średnia z ostatnich siedmiu dni, zapisywane tylko na Twoim komputerze.
- **Dopasuj do siebie.** Pomarańczowy, zielony, fioletowy albo turkusowy, w całym motywie i u kraba.
- **Małe zwycięstwa.** Dziesięć żartobliwych osiągnięć, np. pierwszy zielony test, pokonany błąd, siedem dni z rzędu albo odpowiedź o świcie.
- **Postać, a nie dashboard.** Krab ma nastroje. Pracuje, czyta, testuje, krzywi się przy błędach, cieszy się z gotowej odpowiedzi, panikuje przy prawie pełnym kontekście i zasypia, gdy odejdziesz.
- **Mówi w Twoim języku.** Po polsku i po angielsku, a może też iść za językiem, w którym piszesz.
- **Cichy i lekki.** Proste, skokowe animacje, bez odpytywania, bez połączeń sieciowych, z łagodniejszym trybem dla osób, które wolą mniej ruchu.

### Co mówi krab

| Sytuacja | Przykład |
| --- | --- |
| Twoje liczby | `Kontekst: 62% (124k z 200k tokenów)` · `Limit 5 h: 41%, reset za 98 min` |
| Trend | `Kontekst rośnie: +9% przez ostatnie 3 odp.` |
| Ostrzeżenie | `Kontekst 87%. Zrób /compact albo zacznij nową sesję!` |
| Wskazówka sytuacyjna | `Cache promptu wygasł: następna odpowiedź kosztuje trochę więcej` |
| Rada do bieżącej pracy | `Debugujesz? Najpierw odtwórz błąd, potem zmieniaj jedną rzecz naraz.` |
| Twój dzień | `Dziś: 14 odpowiedzi, sesji: 2, koszt ok. $1.35` |
| Twój tydzień | `Ostatnie dni (7): średnio 38 odpowiedzi i $2.10 dziennie` |
| Osiągnięcie | `Osiągnięcie odblokowane: Pierwszy zielony test` |
| Przypomnienie o przerwie | `Minęło sporo czasu od ostatniej przerwy. Krótka przerwa teraz oszczędzi godzinę mglistego debugowania.` |
| Rada dla IT | `Zmieniaj jedną rzecz naraz. Inaczej nie będziesz wiedzieć, co zadziałało.` |
| Wskazówka o promptach | `Podaj przykład oczekiwanego wyniku. Jeden przykład bije akapit opisu.` |
| Skrót | `Wpisz @ i nazwę, by wskazać mi plik bez wklejania.` |
| Nawyk bezpieczeństwa | `Nigdy nie wklejaj sekretów do czatu. Używaj zamienników, a prawdziwe klucze trzymaj w środowisku.` |
| Dobrostan | `Przerwa dla oczu: spójrz na coś oddalonego o 6 metrów przez 20 sekund.` |
| Ciekawostka | `Ciekawostka: do okna kontekstu wlicza się cała rozmowa, razem z wynikami narzędzi.` |
| Odrobina charakteru | `Nie jestem marudny. Jestem po prostu dobrze opancerzony.` |

Jest ponad **450 linii na język**. Linie pochodzą z worka losowania, więc zobaczysz wszystkie, zanim którakolwiek się powtórzy.

### Nastroje kraba

| Nastrój | Kiedy |
| --- | --- |
| Spokojny | Zwykła praca, od czasu do czasu podskok |
| Pracuje | Właśnie wysłałeś wiadomość |
| Czyta, git, testuje | Trwa wyszukiwanie lub czytanie, komenda `git` albo uruchomienie testów |
| Szczęśliwy | Odpowiedź właśnie się skończyła |
| Krzywi się | Wywołanie narzędzia się nie powiodło |
| Zaniepokojony / w panice | Kontekst powyżej 70% / 85% |
| Śpi | Pięć spokojnych minut |
| Czapka nocna | Między 22:00 a 6:00 |

### Instalacja

**Najprościej, bez komend.** Pobierz instalator, kliknij go dwa razy i naciśnij przycisk:

- Windows: [Install-ClawMeter.cmd](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/Install-ClawMeter.cmd)
- macOS: [Install-ClawMeter-macOS.zip](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/Install-ClawMeter-macOS.zip) (najpierw rozpakuj)

Znajdzie aplikację Claude, zainstaluje wtyczkę i poprosi o ponowne uruchomienie Claude. System może poprosić o jednorazowe potwierdzenie, bo pliki nie są podpisane (szczegóły w [installer/README.md](installer/README.md)).

**Komendą.** W terminalowej sesji Claude Code:

```
/plugin install clawd-claw-meter --marketplace pi0trdotsys/clawd-claw-meter
```

Z powłoki:

```
claude plugin install clawd-claw-meter --marketplace pi0trdotsys/clawd-claw-meter
```

W aplikacji desktopowej: kliknij **+** obok pola wiadomości, wybierz **Plugins**, **Add marketplace**, wpisz `pi0trdotsys/clawd-claw-meter`, potem **Add plugin**. Jeśli krab nie pojawi się od razu, wpisz `/reload-plugins`.

### Ustawienia

| Ustawienie | Wartości | Domyślnie | Co robi |
| --- | --- | --- | --- |
| `accent` | `orange`, `green`, `purple`, `cyan` | `orange` | Kolor motywu i kraba |
| `background` | `crab`, `stars`, `dark` | `crab` | Przyciemniony krab i gwiazdy, same gwiazdy albo zwykłe ciemne tło |
| `language` | `auto`, `en`, `pl` | `auto` | `auto` idzie za językiem Twoich wiadomości |
| `wellbeing` | `true`, `false` | `true` | Włącza i wyłącza przypomnienia o przerwach oraz linie o dobrostanie |
| `breakEvery` | `off`, `30`, `45`, `60`, `90` | `45` | Co ile minut przypominać o przerwie |

Przycisk **Dalej** pokazuje kolejną linię, **Ukryj** chowa kraba, a **Pokaż kraba** go przywraca.

### Warto wiedzieć

- **Nie zużywa Twoich tokenów.** Krab nigdy nie wywołuje modelu. Czyta tylko liczby, które sesja już ma.
- **Niczego nigdzie nie wysyła.** Żadnych połączeń sieciowych ani analityki. Wszystko zostaje na Twoim komputerze, łącznie z dzisiejszymi sumami.
- **Koszt to szacunek.** Liczony lokalnie według cen katalogowych. Na subskrypcji może nie pokazywać nic. Liczy się Twój prawdziwy rachunek.
- **Gdzie działa.** Pasek z krabem jest rysowany w aplikacji desktopowej Claude. Motyw kolorystyczny działa też na obsługiwanych powierzchniach. Terminal nie rysuje motywów.
- **Linie o dobrostanie to ogólne wskazówki, nie porady medyczne.** Jeśli coś długo boli, zajrzyj do specjalisty.
- **Bez związku z Anthropic.** To nieoficjalny projekt społecznościowy, a krab jest oryginalną grafiką pixel art.

### Dopasuj do siebie

Wszystkie teksty są w jednym pliku: [`hooks/messages.js`](hooks/messages.js). Dodaj linię do listy albo cały nowy język obok `en` i `pl`. Pull requesty z nowymi liniami (zwłaszcza nowymi językami) są mile widziane.

Testy uruchomisz poleceniem `node --test`. Pilnują, żeby oba języki miały te same listy, żadna linia się nie powtarzała, linie mieściły się w dymku, a manifesty były zgodne.

### Licencja

MIT. Zobacz [LICENSE](LICENSE).
