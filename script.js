 const searchBox = document.getElementById("search-box");
    const searchForm = document.getElementById("search-form");
    const searchResult = document.getElementById("search-result");
    const showMoreBtn = document.getElementById("show-more-btn");
    const accesskey = "QrGp5EuzIfX3osTjjUDFIEfJPOAYyN3DdX-1T20ZGkc";

    let keyword = "";
    let page = 1;

    async function searchImages() {
      keyword = searchBox.value.trim();
      if (!keyword) return;

      const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accesskey}&per_page=12`;

      const response = await fetch(url);
      const data = await response.json();
      const results = data.results;

      // only clear results for the first page
      if (page === 1) {
        searchResult.innerHTML = "";
      }

      results.forEach((result) => {
        const image = document.createElement("img");
        image.src = result.urls.small;
        image.alt = result.alt_description || keyword;

        const imagelink = document.createElement("a");
        imagelink.href = result.links.html;
        imagelink.target = "_blank";
        imagelink.appendChild(image);
        searchResult.appendChild(imagelink);
      });

      // show the "Show More" button if results exist
      if (results.length > 0) {
        showMoreBtn.style.display = "block";
      } else {
        showMoreBtn.style.display = "none";
      }
    }

    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      page = 1;
      searchImages();
    });

    showMoreBtn.addEventListener("click", () => {
      page++;
      searchImages();
    });