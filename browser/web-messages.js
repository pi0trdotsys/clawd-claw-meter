// web-messages.js: what the crab says only on claude.ai. Everything else comes from hooks/messages.js.

export const WEB = {
  en: {
    noLimits: 'I cannot read your limits right now. Settings > Usage on claude.ai has them.',
    longChat: n => `${n} replies here since I started counting. New topic? A new chat uses less of your limit.`,
    today: n => `Today in this browser: ${n} ${n === 1 ? 'reply' : 'replies'}`,
    close: 'Tuck the crab away',
    tips: [
      'Claude rereads the whole chat for every reply. Short chats stretch your limit.',
      'New topic, new chat. The old one only adds weight.',
      'Before leaving a long chat, ask for a summary and paste it into the new one.',
      'Edit your last message instead of sending a correction. The chat stays shorter.',
      'Ask three small questions in one message. It often beats three separate ones.',
      'Put files you use often in a Project, so you do not attach them every time.',
      'Attach only the pages you need. A whole PDF is a lot of reading.',
      'Pick a smaller model for simple questions and save the big one for hard work.',
      'Turn off connectors and search you do not need in this chat. They take room too.',
      'Write your lasting preferences once, in the settings, not in every chat.',
      'Ask for the short version first. You can always ask for more.',
      'Check facts that matter. Ask for sources and open them.',
    ],
  },
  pl: {
    noLimits: 'Nie mogę teraz odczytać limitów. Znajdziesz je na claude.ai w Settings > Usage.',
    longChat: n => `Odpowiedzi w tym czacie, odkąd liczę: ${n}. Nowy temat? Nowy czat zużyje mniej limitu.`,
    today: n => `Dziś w tej przeglądarce, odpowiedzi: ${n}`,
    close: 'Schowaj kraba',
    tips: [
      'Claude czyta cały czat od nowa przy każdej odpowiedzi. Krótkie czaty oszczędzają limit.',
      'Nowy temat, nowy czat. Stary tylko dokłada ciężaru.',
      'Zanim opuścisz długi czat, poproś o streszczenie i wklej je do nowego.',
      'Zamiast wysyłać poprawkę, edytuj ostatnią wiadomość. Czat zostanie krótszy.',
      'Zadaj trzy małe pytania w jednej wiadomości. Często to lepsze niż trzy osobne.',
      'Często używane pliki trzymaj w projekcie, żeby nie dołączać ich za każdym razem.',
      'Dołączaj tylko potrzebne strony. Cały PDF to mnóstwo czytania.',
      'Do prostych pytań wybierz mniejszy model, a duży zostaw na trudne zadania.',
      'Wyłącz konektory i wyszukiwanie, których ten czat nie potrzebuje. Też zajmują miejsce.',
      'Stałe preferencje zapisz raz w ustawieniach, a nie w każdym czacie.',
      'Najpierw poproś o krótką wersję. O więcej zawsze możesz dopytać.',
      'Sprawdzaj ważne fakty. Poproś o źródła i je otwórz.',
    ],
  },
}
