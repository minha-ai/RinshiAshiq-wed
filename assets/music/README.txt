HOW TO USE YOUR OWN WEDDING MUSIC
===================================

1. Place your favorite MP3 (or WAV/OGG) song inside this folder (`assets/music/`).
   For example: `assets/music/our-song.mp3`

2. Open `assets/js/main.js` and find the `MUSIC_TRACKS` list near the top of the file.
   Update the `src` of the first track (or add a new entry) to point to your file:

   {
     id: 'custom',
     title: 'Our Wedding Song',
     subtitle: 'Custom Selection',
     src: 'assets/music/our-song.mp3'
   }

Note: Background music stays silent on load and activates only after a guest
scratches the invitation card (and lets them select or pause/play at any time).
