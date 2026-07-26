HOW TO ADD YOUR OWN CONTENT
============================

The project is now split into separate files:

  /index.html        -> the page structure
  /styles.css         -> all the visual styling
  /script.js          -> all the interactive logic + your CONFIG
  /images/
      hero.jpg          -> her big portrait photo (Hero page)
      memory1.jpg        -> gallery photo 1
      memory2.jpg        -> gallery photo 2
      memory3.jpg        -> gallery photo 3
      memory4.jpg        -> gallery photo 4
      memory5.jpg        -> gallery photo 5
      memory6.jpg        -> gallery photo 6
      video1.mp4         -> gallery video 1
      video2.mp4         -> gallery video 2
      gift1.jpg          -> gift choice photo 1
      gift2.jpg          -> gift choice photo 2
      gift3.jpg          -> gift choice photo 3
  /music/
      song.mp3           -> the background song

Keep all of these together in the same folder -- just double-click
index.html to open the site (no server or install needed).

If any file is missing, that page will just show an elegant placeholder
instead of breaking -- so you can add the real files whenever you're ready.

EDITING CONTENT
---------------
Open script.js and look for the CONFIG object near the very top.
Everything is editable from there: her name, the gallery captions, the
reasons, the letter, the gift labels, etc.

THE PASSWORD / RIDDLE PAGES
----------------------------
There are two "riddle" pages in the journey (a little treasure-hunt
touch). Right now they use placeholder answers so you can test the
site immediately:

  Riddle 1 -> type: changeme1
  Riddle 2 -> type: changeme2

Before sending the site to her, open script.js, find "riddles:" inside
CONFIG, and replace "changeme1" / "changeme2" with your own real
question, answer, and hint. The check is case-insensitive and ignores
extra spaces, so don't worry about exact capitalization when typing.

THE JOURNEY ORDER
------------------
Loading screen -> "Open Your Surprise" intro -> Hero reveal -> Age reveal
-> Riddle 1 -> Memories -> Reasons -> Riddle 2 -> Letter -> Gift choice ->
Final celebration (with a "Replay The Journey" button that restarts
everything, including the music and the riddles, from the very top).
