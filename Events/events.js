const img = document.getElementById("demoImg");

// Hover effect (mouse over)
img.addEventListener("mouseover", () => {
  img.src = "https://picsum.photos/250/150?grayscale"; // hover image
});

// Restore on mouse out
img.addEventListener("mouseout", () => {
  img.src = "https://picsum.photos/250/150"; // original image
});

// Click effect (swap to new image permanently)
img.addEventListener("click", () => {
  img.src = "https://picsum.photos/250/150?random=1"; // new image on click
  alert("Image clicked! Changed to a new one.");
});
