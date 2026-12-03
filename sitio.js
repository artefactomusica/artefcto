const playLink = document.querySelector(".play");

if (location.protocol === "https:" || location.protocol === "http:") {
  playLink.setAttribute("role", "button");
  playLink.addEventListener("keydown", (event) => {
    if (event.key === " ") {
      event.preventDefault();
      playLink.click();
    }
  });
  playLink.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const video = document.createElement("iframe");
    video.title = "ArteFacto — Vendaval, grabación multipista de ensayo";
    video.src = "https://www.youtube-nocookie.com/embed/_cQc6k-ebRM?autoplay=1";
    video.referrerPolicy = "strict-origin-when-cross-origin";
    video.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    video.allowFullscreen = true;
    playLink.closest(".poster").replaceWith(video);
    video.focus();
  });
}
