// load all categories
function loadCategories() {
  fetch(`https://openapi.programming-hero.com/api/phero-tube/categories`)
    .then((res) => res.json())
    .then((data) => {
      displayCategories(data.categories);
    });
}

// Display Category
function displayCategories(categories) {
  const element = getElementUsingId("category-container");
  for (const category of categories) {
    const catButton = document.createElement("div");
    catButton.innerHTML = `
        <button
        id="btn-${category.category_id}"
        onclick="loadCategoryVideos(${category.category_id})"
          class="bg-[#17171720] rounded-md px-2 py-1 cursor-pointer ease-in hover:bg-red-600 hover:text-white my-7"
        >
          ${category.category}
        </button>
    `;
    element.appendChild(catButton);
  }
}

// load videos
async function loadVideos(searchText = "") {
  onLoading(12);
  const url = `https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
    const data = await res.json();
    displayVideos(data.videos);
    offLoading();
    removeActive();
    getElementUsingId("all-button").classList.add("active");
  } catch (err) {
    console.error("Failed to load videos", err);
  }
}

function displayVideos(videos) {
  const element = getElementUsingId("video-container");
  element.innerHTML = ``;
  const noVideoContainer = getElementUsingId("no-video-container");
  noVideoContainer.innerHTML = ``;
  if (videos.length == 0) {
    noVideoContainer.innerHTML = `
    <div
        class="w-60 h-auto mx-auto shadow-lg my-4 p-7 rounded-md"
      >
        <img
          class="w-full object-cover"
          src="./app/assets/noVideo.png"
          alt="No video"
        />
    </div>
    `;
  }
  videos.forEach((video, i) => {
    const div = document.createElement("div");
    // div.classList.add("w-full");
    div.innerHTML = `
            <div
            onclick= loadVidioDetails('${video.video_id}')
            class="card bg-base-300 shadow-xl cursor-pointer">
            <div class="">
            <figure class="h-52 w-auto relative rounded-lg">
            <img
              class="h-full w-full object-cover"
              src="${video.thumbnail}"
              alt="${video.title}"
            />
            <span
          class="text-xs bg-[#00000099] text-white p-1 rounded-md font-semibold absolute right-1 bottom-1"
          >${formatPublishedTime(video.others?.posted_date)} ago </span
            </figure>
            </div>
          <div class="flex justify-start items-start p-3 gap-x-3">
            <div class="avatar">
              <div
                class="ring-primary ring-offset-base-200 w-8 rounded-full ring-2 ring-offset-2"
              >
                <img
                  src="${video.authors[0].profile_picture}"
                  alt="${video.authors[0]?.profile_name}"
                />
              </div>
            </div>
            <div>
              <h2 class="card-title tex-sm">${video.title}</h2>
              <span class="text-sm text-gray-600">${
                video.authors[0]?.profile_name
              }
              ${
                video.authors[0].verified == true
                  ? "<img src='./app/assets/verified.png' alt = 'verified icon' class='inline w-4 h-4'/>"
                  : ""
              }
              </span>
              <p class="text-sm text-gray-600">${video.others?.views} Views</p>
            </div>
          </div>
        </div>
    `;
    element.appendChild(div);
  });
}
// Load category video
async function loadCategoryVideos(id = "") {
  onLoading(6);
  const url = `https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP response erro: ${res.status}`);
    const data = await res.json();
    const clickedButton = getElementUsingId(`btn-${id}`);
    removeActive();
    clickedButton.classList.add("active");
    displayVideos(data.category);
    offLoading();
  } catch (err) {
    console.error("Load faild for the reasons: ", err);
  }
}

function loadVidioDetails(video_id) {
  const url = `https://openapi.programming-hero.com/api/phero-tube/video/${video_id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      displayVideoDetails(data.video);
    });
}

function displayVideoDetails(video) {
  getElementUsingId("video_details").showModal();
  const videoDetailContainer = getElementUsingId("vide-details-container");
  videoDetailContainer.innerHTML = `
<div class="card bg-base-100 image-full shadow-sm">
  <figure class="w-full">
    <img class="object-cover w-full"
      src="${video.thumbnail}"
      alt="${video.title}" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">${video.title}</h2>
    <p>${video.description}</p>
  </div>
</div>
  `;
}

// Search function

getElementUsingId("searchField").addEventListener("keyup", function (event) {
  const searchQuery = event.target.value;
  loadVideos(searchQuery);
});

// copy write

getElementUsingId("copy-write").innerHTML = `
Copyright © ${new Date().getFullYear()} - All right reserved
`;

loadVideos();

loadCategories();
