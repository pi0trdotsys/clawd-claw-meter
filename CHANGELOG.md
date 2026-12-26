# Changelog

## 0.13.0
- The crab now lives in the terminal too: drawn with half blocks, with its bubble and gauges for the context and both limits. A small window gets a one-line crab. The new `terminal` setting picks `full`, `compact` or `off`.
- The terminal no longer shows a status line saying that themes cannot be drawn there.
- New browser extension for claude.ai (Chrome, Edge, Firefox): the 5-hour and 7-day limits, warnings, tips and break reminders. It is a separate download, built from `browser/`.
- New skill for regular Claude chats: it judges how heavy a chat has become and writes a handover for a new one. It is a separate download, so it adds nothing to Claude Code sessions.

## 0.12.0
- New app icon: the pixel crab with a usage meter (`icon.png`, `icon.svg`).
- The plugin is now called `clawd-claw-meter`, the same as the GitHub repository. It was `terminal-night` before. Install with `/plugin install clawd-claw-meter --marketplace pi0trdotsys/clawd-claw-meter`. Stored statistics from the old name are not carried over.

## 0.11.0
- About 130 new lines per language, so the library now holds more than 450 per language.
- Three new kinds of lines: prompting tips (how to ask for better answers), commands and shortcuts (Esc, @, !, plan mode, hooks, custom slash commands) and security habits.
- More usage tips, facts about tokens, IT advice, well-being nudges and jokes, plus extra reactions for finished replies, errors and waiting.
- A new test makes sure no line appears twice in a language, even across different lists.
- Double-click installers for Windows (`Install-ClawMeter.cmd`) and macOS (`Install-ClawMeter-macOS.zip`) are attached to the release. They are not part of the plugin itself.

## 0.10.0
- Ten small achievements: first green test, bug squasher (an error, then a passing test), first commit, busy day (25 replies), centurion (100), three and seven days in a row, night owl, early bird, and cool head (context back under 50% after passing 85%).
- A toast and a line in the bubble when you unlock one. Now and then the bubble also shows your count, or a hint about one you have not earned yet.
- Progress is kept in the plugin store on your machine only.

## 0.9.0
- New `breakEvery` setting: break reminders every 30, 45, 60 or 90 minutes, or off.
- A short history in the bubble: your average replies and estimated cost per day over the last seven days.
- Break lines no longer name a fixed number of minutes, so they fit any interval.
- The repository now runs automatic checks on every push: English and Polish must stay in step, manifests must agree, and the rules for work-type detection and the day history have tests.

## 0.8.0
- Four colour themes with the `accent` setting: orange (default), green, purple and cyan. The theme, backdrop and crab all follow it.
- Tips that fit your current work: the crab guesses from recent tool calls whether you are debugging, testing, refactoring, exploring code, using git or researching, and shows matching advice (36 new lines per language).
- Daily stats in the bubble: replies, sessions and estimated cost for today, kept in the plugin store on your machine only.
- New demo GIF and a colour-theme preview in the README, and a project website.

## 0.7.0
- English and Polish (setting `language`: auto, en or pl). In auto mode the crab follows the language of your messages.
- A library of about 290 lines per language: tips, facts about tokens and caching, IT work advice, well-being nudges, greetings by time of day, reactions to finished replies, errors, work and sleep.
- A shuffle bag: every line is shown once before any repeats.
- Break reminder roughly every 45 minutes, and a `wellbeing` switch to turn well-being lines off.
- New README in English and Polish, with a hero image.


## 0.6.0
- Krab reaguje na narzędzia: czyta (lupa) przy Read, Grep, Glob i wyszukiwaniu, gałąź przy git i gh, ptaszek przy testach, tsc i lint.
- Krab krzywi się przez 3 s, gdy narzędzie zwróci błąd.
- Pora dnia: powitanie na starcie sesji, a od 22:00 do 6:00 krab ma czapkę nocną i przygaszone kolory.
- Kolory kodu: motyw kodu `gruvbox-dark-medium` pasujący do pomarańczy.
- Ostrzeżenia zapamiętane dla sesji: po przeładowaniu wtyczki nie powtarzają się, a nowa sesja zaczyna od zera.

## 0.5.0
- Alerty mają priorytet w dymku, gdy kontekst, limity lub koszt są wysokie.
- Przyciski "Dalej" (następna informacja) i "Ukryj" / "Pokaż kraba".
- Trend zużycia kontekstu ("+8% przez ostatnie 3 odp.").
- Podpowiedzi zależne od sytuacji: wygasły cache, długa sesja, dużo wywołań narzędzi, połowa limitu 5 h.
- Nastroje kraba: spokojny, pracuje, szczęśliwy, zaniepokojony, w panice, śpi.
- Reakcje na zdarzenia: praca po wysłaniu wiadomości, radość po odpowiedzi, sen po 5 minutach ciszy.
- Opcja `background`: crab, stars albo dark.
- Mniej odpytywania: dane biorę z zdarzenia pomiaru zamiast pytać o zużycie przy każdej odpowiedzi.

## 0.4.1
- Opis, README i ikona.

## 0.4.0
- Dymek z informacjami o tokenach, limitach i koszcie oraz ostrzeżenia.

## 0.3.x
- Pasek z krabem nad polem wiadomości i szybsze animacje.

## 0.2.0
- Pixel-artowy motyw w pomarańczach.
