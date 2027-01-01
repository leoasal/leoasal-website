// Blog-Videos: erst Vorschaubild, YouTube-Player lädt erst beim Klick.
// Ohne JavaScript führt der Link direkt zu YouTube.
document.addEventListener("click", function (e) {
  var link = e.target.closest(".video-facade");
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  var box = document.createElement("div");
  box.className = "video-embed";
  var frame = document.createElement("iframe");
  frame.src = "https://www.youtube-nocookie.com/embed/" + link.dataset.video + "?autoplay=1&rel=0";
  frame.title = link.getAttribute("aria-label");
  frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
  frame.allowFullscreen = true;
  box.appendChild(frame);
  link.replaceWith(box);
  frame.focus();
});
