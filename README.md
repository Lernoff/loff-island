<h1 align="center">LOFF</h1>

<p align="center">
  <strong>More room for work in Windows 10 and 11</strong><br>
  Hide the standard taskbar and free a whole strip of the screen for your windows.<br>
  A compact LOFF pill stays at the edge.<br>
  Press <kbd>Win</kbd> to open it
</p>

<p align="center">
  <strong><a href="https://github.com/Lernoff/loff-tablet/releases/download/v1.1.1/LOFF-1.1.1-win64.zip">Download LOFF 1.1.1 for Windows x64</a></strong>
  &nbsp; · &nbsp;
  <a href="https://github.com/Lernoff/loff-tablet/releases/tag/v1.1.1">What's new</a>
  &nbsp; · &nbsp;
  <a href="https://github.com/Lernoff/loff-tablet/releases">All versions</a>
  &nbsp; · &nbsp;
  <a href="./README.ru.md">Русский</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./assets/loff-964fd5a2.png">
    <img src="./assets/loff-964fd5a2.gif" width="876" alt="The Win key opens the island into a panel with apps. A name is typed at once and the apps that fit appear, with a Google row under them. In the settings the island is made matte, its corners are changed and a living background is turned on. A message from Alice arrives in the new look. Held at the lower edge of the screen, the island becomes a bar with apps, tray and volume; pulled away, it is an island at the top again.">
  </picture>
</p>

## First start

1. [Download the ZIP](https://github.com/Lernoff/loff-tablet/releases/download/v1.1.1/LOFF-1.1.1-win64.zip) and unpack it to a permanent folder you can write to.
2. Run **LOFF.exe**. The program is not signed, so Windows may show a warning.
3. Press <kbd>Win</kbd> and choose an app. The island shows the main things by itself, then offers to install and to open its settings. Both are up to you, and administrator rights are not needed.

It runs on Windows 10 version 1809 and newer and on Windows 11, x64. On the first start the Windows taskbar goes away, <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd> brings it back. The gear in the open panel has the settings.

LOFF speaks English and Russian. It starts in the language of Windows; to switch, open System → Language.

<details>
<summary><strong>How to search the screen</strong></summary>

Press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>F</kbd> in any window. The screen freezes. Click a word or drag round an area, and LOFF offers to search, open, copy or translate it. It works with text, tables, pictures and QR codes.

Windows reads the text on your computer. Words and the picture go to Google only when you press Search or Translate.

</details>

<details>
<summary><strong>How to move the island and change its look</strong></summary>

Hold a free place on the island and drag it to any edge of the screen. You can let go while it moves and it flies there by itself. On the page Look → Island it stands on your wallpaper at its real size. Drag its parts to move them, pull one away to remove it. Pull the edge to change the size and the corners. Below are the materials, from graphite to glass, and the accent. A finished look can be saved as a style of your own or to a `.loff` file.

To make the island really short, remove everything but the clock.

To turn it into a bar along the whole side, like a taskbar, hold it at an edge for half a second. Pull it away and it is an island again. The shape of the bar is on the page Look → Bar, living backgrounds are on Look → Background.

<kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd> hides the Windows taskbar and brings it back. To keep the LOFF panel open while you switch windows, turn on "Win keeps it open".

</details>

<details>
<summary><strong>How to turn on notifications and open chats</strong></summary>

Let LOFF have access to Windows notifications. In its notification settings choose Card for the app you want. For the banners of Telegram Desktop itself turn on "Hide Telegram banners". The text is recognized on your computer.

LOFF also reads the list of chats in the window of Telegram Desktop, so messages are seen with banners off too. The window has to be open or minimized, not closed to the tray. Telegram Desktop 6.8.3 or newer is needed. No sign-in is needed, and the list stays on your computer. Reading it is turned off in Notifications.

While the banner of Telegram is there, a click on the card opens the chat. Later it opens the messenger itself. Other Windows notifications open straight in their app, and the notification center doesn't appear.

</details>

<details>
<summary><strong>How to update</strong></summary>

Open System, press "Check" in the row Updates, then "Update". LOFF checks the checksum of the file before it replaces anything. The previous build stays in `backup\LOFF.prev.exe`. Automatic updates can be turned off in System.

Once a day LOFF is counted by an [anonymous counter](https://github.com/Lernoff/loff-count) that shows how many copies are in use. To turn it off, open System → Count me as active.

</details>

---

LOFF is free.
