//API endpoints
const artworksUrl = "https://api.artic.edu/api/v1/artworks?limit=5";
const exhibitionsUrl = "https://api.artic.edu/api/v1/exhibitions?limit=5";

//DOM elements
const section = document.getElementById("artworks");
const showArtworksBtn = document.getElementById("show-artworks");
const showExhibitionsBtn = document.getElementById("show-exhibitions");

//Fetch and display Artworks
function displayArtworks() {
  section.innerHTML = "<p>Loading artworks...</p>";

  fetch(artworksUrl)
    .then(response => response.json())
    .then(data => {
      section.innerHTML = "";
      const artworks = data.data;

      artworks.forEach(art => {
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
          card.appendChild(img);
        }

        card.appendChild(title);
        card.appendChild(artist);
        section.appendChild(card);
      });
    })
    .catch(error => {
      console.error("Error fetching artwork data:", error);
      section.innerHTML =
        "<p>Unable to load artwork data. Please try again later.</p>";
    });
}

//Fetch and display Exhibitions
function displayExhibitions() {
  section.innerHTML = "<p>Loading exhibitions...</p>";

  fetch(exhibitionsUrl)
    .then(response => response.json())
    .then(data => {
      section.innerHTML = "";
      const exhibitions = data.data;

      exhibitions.forEach(exhibit => {
        const card = document.createElement("div");
        card.classList.add("art-card", "exhibition-card");

        const title = document.createElement("h2");
        title.textContent = exhibit.title || "Untitled Exhibition";

        const location = document.createElement("p");
        location.textContent = exhibit.gallery_title
          ? `Gallery: ${exhibit.gallery_title}`
          : "Gallery unknown";

        const desc = document.createElement("p");
        desc.textContent = exhibit.description
          ? exhibit.description.substring(0, 120) + "..."
          : "No description available.";

        card.appendChild(title);
        card.appendChild(location);
        card.appendChild(desc);
        section.appendChild(card);
      });
    })
    .catch(error => {
      console.error("Error fetching exhibition data:", error);
      section.innerHTML =
        "<p>Unable to load exhibition data. Please try again later.</p>";
    });
}

//Default view: show artworks on page load
displayArtworks();

//Button click events
showArtworksBtn.addEventListener("click", displayArtworks);
showExhibitionsBtn.addEventListener("click", displayExhibitions);