const url = "https://api.artic.edu/api/v1/artworks?limit=5";

fetch(url)
  .then(response => response.json())
  .then(data => {
    console.log("API response:", data);
    const artworks = data.data;
    const section = document.getElementById("artworks");

    for (let i = 0; i < artworks.length; i++) {
      const art = artworks[i];
      const card = document.createElement("div");
      card.classList.add("art-card");

      const title = document.createElement("h2");
      title.textContent = art.title || "Untitled";

      const artist = document.createElement("p");
      artist.textContent = art.artist_title
        ? `By ${art.artist_title}`
        : "Artist unknown";

      if (art.image_id) {
        const img = document.createElement("img");
        img.src = `https://www.artic.edu/iiif/2/${art.image_id}/full/843,/0/default.jpg`;
        img.alt = art.title;
        img.loading = "lazy";
        card.appendChild(img);
      }

      card.appendChild(title);
      card.appendChild(artist);
      section.appendChild(card);
    }
  })
  .catch(error => {
    console.error("Error fetching artwork data:", error);
    document.getElementById("artworks").innerHTML =
      "<p>⚠️ Unable to load artwork data. Please try again later.</p>";
  });