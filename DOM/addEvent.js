// ✅ Button Events
let button = document.querySelector("button");
// 'click' → used for user actions like submitting forms or triggering features
button.addEventListener("click", () => {
  console.log("Button clicked!");
  alert("You clicked the button!");
});

// ✅ Photo Events
let photo = document.querySelector("img");
// 'click' → useful for image zoom, gallery navigation
photo.addEventListener("click", () => {
  console.log("Photo clicked!");
});
// 'mouseover' → hover effects, previews
photo.addEventListener("mouseover", () => {
  console.log("Mouse entered photo area");
});
// 'mouseout' → reset effects when leaving
photo.addEventListener("mouseout", () => {
  console.log("Mouse left photo area");
});

// ✅ Video Events
let video = document.querySelector("video");
// 'play' → track engagement or trigger animations
video.addEventListener("play", () => {
  console.log("Video started playing");
});
// 'pause' → often used to show overlays or resize
video.addEventListener("pause", () => {
  console.log("Video paused");
  video.width = 400;
  video.height = 200;
});
// 'ended' → trigger next video, show replay button, or shrink
video.addEventListener("ended", () => {
  console.log("Video ended");
  video.width = 100;
  video.height = 50;
});
