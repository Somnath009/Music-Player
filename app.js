let progress = document.querySelector("#progress-bar");
let song = document.querySelector("#song");
let ctrlBtn = document.querySelector("#ctrlBtn");

let songs = [
  {
    title: "SOFTLY",
    artist: "KARAN AUJLA",
    src: "media/Softly Making Memories 128 Kbps.mp3",
    cover:
      "https://cdn-images.dzcdn.net/images/cover/22f4e4606f6b9a7bad96f74fa42c3778/0x1900-000000-80-0-0.jpg",
  },

  {
    title: "AAM JAHE MUNDE",
    artist: "PARMISH VERMA",
    src: "media/Aam Jahe Munde - Parmish Verma.mp3",
    cover:
      "https://c.saavncdn.com/486/Aam-Jahe-Munde-Slowed-and-Reverb-Punjabi-2022-20220909134432-500x500.jpg",
  },

  {
    title: "BOYFRIEND",
    artist: "KARAN AUJLA",
    src: "media/Boyfriend P Pop Culture 128 Kbps.mp3",
    cover:
      "https://cdn-images.dzcdn.net/images/cover/22f4e4606f6b9a7bad96f74fa42c3778/0x1900-000000-80-0-0.jpg",
  },

  {
    title: "FELL FOR YOU",
    artist: "SHUBH",
    src: "media/Fell For You - Shubh.mp3",
    cover:
      "https://c.saavncdn.com/713/Sicario-Punjabi-2025-20250110163240-500x500.jpg",
  },
  {
    title: "ISHQA",
    artist: "ZEESHAN ALI",
    src: "media/Ishqa-Ve-Mp3-Song-by-Zeeshan-Ali(PagalWorldi.com.co).mp3",
    cover:
      "https://a10.gaanacdn.com/gn_img/albums/Rz4W8evbxD/4W8LZXq0Wx/size_m_1754993011.jpg",
  },
  {
    title: "SITAARE",
    artist: "Amitabh Bhattacharya, Arijit Singh",
    src: "media/Sitaare Ikkis 128 Kbps.mp3",
    cover:
      "https://a10.gaanacdn.com/gn_img/song/g4w3vwrWjJ/w3v9ovNeKj/size_m_1764762915.jpg",
  },
  {
    title: "FINDING HER",
    artist: "KUSHAGRA",
    src: "media/Finding Her Kushagra 128 Kbps.mp3",
    cover:
      "https://a10.gaanacdn.com/gn_img/albums/Oxd3xzPbgV/d3xDo1oE3g/size_m_1735999419.jpg",
  },
];

let currentSong = 0;

function loadSong(index) {
  let s = songs[index];

  song.src = s.src;
  document.querySelector("h1").innerText = s.title;
  document.querySelector("p").innerText = s.artist;
  document.querySelector("img").src = s.cover;

  song.load();
}

loadSong(currentSong);

function playPause() {
  if (ctrlBtn.classList.contains("ri-pause-large-fill")) {
    song.pause();

    ctrlBtn.classList.remove("ri-pause-large-fill");
    ctrlBtn.classList.add("ri-play-large-fill");
  } else {
    song.play();

    ctrlBtn.classList.add("ri-pause-large-fill");
    ctrlBtn.classList.remove("ri-play-large-fill");
  }
}

song.onloadedmetadata = function () {
  progress.max = song.duration;
  progress.value = song.currentTime;
};

if (song.play()) {
  setInterval(() => {
    progress.value = song.currentTime;
  }, 500);
}

progress.onchange = function () {
  song.play();
  song.currentTime = progress.value;

  ctrlBtn.classList.add("ri-pause-large-fill");
  ctrlBtn.classList.remove("ri-play-large-fill");
};

document
  .querySelector(".controls div:nth-child(3)")
  .addEventListener("click", () => {
    currentSong++;

    if (currentSong >= songs.length) {
      currentSong = 0;
    }

    loadSong(currentSong);
    song.play();

    ctrlBtn.classList.add("ri-pause-large-fill");
    ctrlBtn.classList.remove("ri-play-large-fill");
  });

document
  .querySelector(".controls div:nth-child(1)")
  .addEventListener("click", () => {
    currentSong--;

    if (currentSong < 0) {
      currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    song.play();

    ctrlBtn.classList.add("ri-pause-large-fill");
    ctrlBtn.classList.remove("ri-play-large-fill");
  });
