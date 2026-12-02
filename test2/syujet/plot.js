/* ---------- ВИДЕО ----------
   Добавьте сюда ссылки на YouTube:
   { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX", title: "Название", note: "Описание" }
*/
var VIDEOS = [

];

/* ---------- ССЫЛКИ ---------- */
var LINKS = [
  { url: "https://en.wikipedia.org/wiki/Murder_Drones", title: "Murder_Drones_в_Wikipedia", note: "Сюжет, список серий, производство" },
  { url: "http://www.youtube.com/@LiamVickersAnimation", title: "канал_Лиама_Викерса", note: "Официальный канал создателя" }
];


/* ---------- спойлеры ---------- */
var cards = document.getElementById("cards");
var spoilerBtn = document.getElementById("spoilerToggle");

spoilerBtn.addEventListener("click", function () {
  var on = cards.classList.toggle("revealed");
  spoilerBtn.setAttribute("aria-pressed", String(on));
  spoilerBtn.textContent = on ? "СКРЫТЬ СПОЙЛЕРЫ" : "ПОКАЗАТЬ СПОЙЛЕРЫ";
});


/* ---------- видео ---------- */
function youtubeId(url) {
  var m = String(url).match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

var grid = document.getElementById("videoGrid");
var shown = 0;

VIDEOS.forEach(function (video) {
  var id = youtubeId(video.url);
  if (!id) return;
  shown++;

  var card = document.createElement("article");
  card.className = "vcard";

  var thumb = document.createElement("button");
  thumb.type = "button";
  thumb.className = "vthumb";

  var img = document.createElement("img");
  img.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
  img.alt = "";

  var play = document.createElement("span");
  play.className = "play";
  play.textContent = "▶";

  thumb.appendChild(img);
  thumb.appendChild(play);

  thumb.addEventListener("click", function () {
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
    frame.title = video.title;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    thumb.innerHTML = "";
    thumb.appendChild(frame);
  });

  var info = document.createElement("div");
  info.className = "vinfo";

  var title = document.createElement("h4");
  title.textContent = video.title;
  info.appendChild(title);

  if (video.note) {
    var note = document.createElement("p");
    note.textContent = video.note;
    info.appendChild(note);
  }

  card.appendChild(thumb);
  card.appendChild(info);
  grid.appendChild(card);
});

if (!shown) {
  var empty = document.createElement("div");
  empty.className = "empty";
  empty.textContent = "ВИДЕО СКОРО";
  grid.appendChild(empty);
}


/* ---------- ссылки ---------- */
var linkList = document.getElementById("linkList");

LINKS.forEach(function (item) {
  var row = document.createElement("div");
  row.className = "cmd";

  var prompt = document.createElement("span");
  prompt.className = "prompt";
  prompt.textContent = ">";

  var a = document.createElement("a");
  a.href = item.url;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = item.title;

  if (item.note) {
    var small = document.createElement("small");
    small.textContent = item.note;
    a.appendChild(small);
  }

  row.appendChild(prompt);
  row.appendChild(a);
  linkList.appendChild(row);
});