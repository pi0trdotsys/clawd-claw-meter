# Terminal Night

![Pixel crab](icon.svg)

Pixelowy, ciemny motyw dla aplikacji Claude w odcieniach pomarańczu, z małym krabem, który mówi.

## Co robi
- **Motyw:** ciemne brązowo-czarne tło, pomarańczowe akcenty, czcionka mono, ostre rogi wiadomości.
- **Krab w tle:** przyciemniony, w rogu, żeby nie psuł czytelności.
- **Pasek nad polem wiadomości:** animowany krab z dymkiem pokazującym zużycie kontekstu, limity, koszt sesji (szacunek), tokeny ostatniej odpowiedzi, stan cache promptu oraz porady i ciekawostki.
- **Ostrzeżenia:** komunikat, gdy kontekst przekroczy 70% i 85%, limity 75% i 90%, a koszt $5, $10, $25 i $50.
- **Nastroje kraba:** spokojny, pracuje, szczęśliwy po odpowiedzi, zaniepokojony i w panice przy wysokim zużyciu, śpi po 5 minutach ciszy.
- **Reakcje na narzędzia:** lupa przy czytaniu, gałąź przy git, ptaszek przy testach, krzywa mina przy błędzie.
- **Pora dnia:** powitanie na starcie, nocą czapka nocna i przygaszone kolory.
- **Przyciski:** "Dalej" zmienia informację, "Ukryj" chowa kraba.
- **Opcja tła:** `background` = `crab`, `stars` albo `dark`.
- **Lekkie animacje:** tylko przesunięcia i przezroczystość, skokowo, wyłączane przy ograniczeniu ruchu w systemie.

Działa w aplikacji desktopowej. Koszt jest szacunkiem, nie rachunkiem.

## Instalacja
W terminalowej sesji Claude Code:
```
/plugin install terminal-night --marketplace pi0trdotsys/clawd-claw-meter
```
Z powłoki:
```
claude plugin install terminal-night --marketplace pi0trdotsys/clawd-claw-meter
```
W aplikacji desktopowej: kliknij + obok pola wiadomości, wybierz Plugins, Add marketplace i wpisz `pi0trdotsys/clawd-claw-meter`, potem Add plugin.

## Uwagi
- To nieoficjalny projekt społecznościowy, niepowiązany z Anthropic. Krab jest oryginalną grafiką pixel art.
- Koszt pokazywany w dymku to szacunek, nie rachunek.
- Plik `hooks/make-colors.js` pochodzi z narzędzi Claude Code do tworzenia motywów i nie jest edytowany.

## Licencja
MIT, zobacz `LICENSE`.
