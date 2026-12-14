#!/bin/bash
# Claw Meter installer for macOS. Double-click this file (after unzipping). It shows small dialogs and installs
# the plugin for your Claude account on this Mac. Nothing is sent anywhere except the download of the plugin
# from github.com/pi0trdotsys/clawd-claw-meter.

SOURCE="pi0trdotsys/clawd-claw-meter"
PLUGIN="clawd-claw-meter"

PL=0
case "$(defaults read -g AppleLanguages 2>/dev/null)" in
  *pl*) PL=1 ;;
esac

if [ "$PL" = 1 ]; then
  TITLE="Claw Meter: instalator"
  INTRO="Pikselowy krab nad polem wiadomości w aplikacji Claude. Pokazuje zużycie, limity i porady oraz przypomina o przerwach.

Kliknij Zainstaluj, a wtyczka zainstaluje się sama."
  B_INSTALL="Zainstaluj"; B_CLOSE="Zamknij"; B_OK="OK"; B_DOWNLOAD="Otwórz stronę pobierania"
  NOTFOUND="Nie znalazłem aplikacji Claude na tym komputerze. Zainstaluj ją ze strony claude.ai/download, uruchom ją raz i otwórz ten instalator jeszcze raz."
  ALREADY="Wtyczka jest już zainstalowana. Nic więcej nie trzeba robić."
  DONE="Gotowe! Zamknij aplikację Claude i otwórz ją ponownie. Krab pojawi się nad polem wiadomości."
  FAILED="Nie udało się. Komunikat poniżej możesz wysłać osobie, która Ci to udostępniła:"
else
  TITLE="Claw Meter: installer"
  INTRO="A pixel crab above the message box in the Claude app. It shows usage, limits and tips, and reminds you to take breaks.

Click Install and the plugin installs itself."
  B_INSTALL="Install"; B_CLOSE="Close"; B_OK="OK"; B_DOWNLOAD="Open the download page"
  NOTFOUND="I could not find the Claude app on this Mac. Install it from claude.ai/download, start it once, then open this installer again."
  ALREADY="The plugin is already installed. Nothing more to do."
  DONE="All done! Close the Claude app and open it again. The crab will appear above the message box."
  FAILED="That did not work. The message below can be sent to the person who shared this with you:"
fi

# dialog "message" "left button" "right (default) button"  ->  prints the clicked button; fails if cancelled.
dialog() {
  osascript \
    -e 'on run argv' \
    -e 'display dialog (item 1 of argv) with title (item 2 of argv) buttons {(item 3 of argv), (item 4 of argv)} default button (item 4 of argv) with icon note' \
    -e 'return button returned of result' \
    -e 'end run' \
    -- "$1" "$TITLE" "$2" "$3" 2>/dev/null
}

find_claude() {
  if [ -n "$CLAWD_CLAUDE" ]; then echo "$CLAWD_CLAUDE"; return; fi
  local c
  c="$(command -v claude 2>/dev/null)"
  if [ -n "$c" ]; then echo "$c"; return; fi
  for c in "$HOME/.local/bin/claude" "$HOME/.claude/local/claude" "/usr/local/bin/claude" "/opt/homebrew/bin/claude"; do
    if [ -x "$c" ]; then echo "$c"; return; fi
  done
  # The Claude desktop app keeps its own copy under Application Support.
  find "$HOME/Library/Application Support" -maxdepth 6 -path '*claude-code*' -type f -name claude -perm -u+x 2>/dev/null | sort | tail -n 1
}

CHOICE="$(dialog "$INTRO" "$B_CLOSE" "$B_INSTALL")" || exit 0
[ "$CHOICE" = "$B_INSTALL" ] || exit 0

CLAUDE="$(find_claude)"
if [ -z "$CLAUDE" ]; then
  CHOICE="$(dialog "$NOTFOUND" "$B_CLOSE" "$B_DOWNLOAD")"
  [ "$CHOICE" = "$B_DOWNLOAD" ] && open "https://claude.ai/download"
  exit 0
fi

LISTED="$("$CLAUDE" plugin list 2>&1)"
if [ $? -eq 0 ] && printf '%s' "$LISTED" | grep -q "$PLUGIN"; then
  dialog "$ALREADY" "$B_CLOSE" "$B_OK" >/dev/null
  exit 0
fi

OUTPUT="$("$CLAUDE" plugin install "$PLUGIN" --marketplace "$SOURCE" 2>&1)"
if [ $? -eq 0 ]; then
  dialog "$DONE" "$B_CLOSE" "$B_OK" >/dev/null
else
  dialog "$FAILED

$OUTPUT" "$B_CLOSE" "$B_OK" >/dev/null
fi
