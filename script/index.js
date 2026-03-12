console.log("index is connect");

// active class remove
const removeActiveClass = () => {
  const buttons = document.getElementsByTagName("button");

  for (let btn of buttons) {
    btn.classList.remove("bg-[#FF1F3D]", "text-white");
  }
};

// load categories
const loadCategories = () => {
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((res) => res.json())
    .then((data) => displayCategory(data.categories));
};

// load all videos
const loadVideos = (searchText = "") => {
  removeActiveClass();
  document
    .getElementById("btn-all")
    .classList.add("bg-[#FF1F3D]", "text-white");

  fetch(
    `https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`
  )
    .then((res) => res.json())
    .then((data) => displayVideos(data.videos));
};

// load category video
const loadCategoryVideo = (id) => {
  removeActiveClass();
  document
    .getElementById(`btn-${id}`)
    .classList.add("bg-[#FF1F3D]", "text-white");

  const url = `https://openapi.programming-hero.com/api/phero-tube/category/${id}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => displayVideos(data.category));
};

// load  video  details
const loadVideoDetails = (id) => {
  const url = `https://openapi.programming-hero.com/api/phero-tube/video/${id}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => openModal(data.video));
};

//   model open
const openModal = (video) => {
  document.getElementById("video-modal").classList.remove("hidden");
  document.getElementById("video-modal").classList.add("flex");

  document.getElementById("modal-img").src = video.thumbnail;
  document.getElementById("modal-title").innerText = video.title;
  document.getElementById("modal-author").innerText =
    video.authors[0].profile_name;
  document.getElementById("modal-description").innerText = video.description;

  const verifiedBadge = video.authors[0].verified
    ? `<img class="w-4 h-4 ml-1" src="https://img.icons8.com/color/48/verified-badge.png"/>`
    : "";

  document.getElementById("modal-verified").innerHTML = verified;
};

//   model close
const closeModal = () => {
  document.getElementById("video-modal").classList.add("hidden");
  document.getElementById("video-modal").classList.remove("flex");
};

// display categories
const displayCategory = (categories) => {
  const categoryContainer = document.getElementById("category-container");

  for (let cat of categories) {
    const categoryDiv = document.createElement("div");

    categoryDiv.innerHTML = `
    <button id="btn-${cat.category_id}" onclick="loadCategoryVideo(${cat.category_id})"
    class="border-2 hover:bg-[#FF1F3D] hover:text-white text-black px-6 py-2 rounded-lg font-medium">
    ${cat.category}
    </button>
    `;

    categoryContainer.append(categoryDiv);
  }
};

// display videos
const displayVideos = (videos) => {
  const videoContainer = document.getElementById("video-container");
  videoContainer.innerHTML = "";

  videoContainer.classList =
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 p-6";

  if (videos.length == 0) {
    videoContainer.innerHTML = `
    <div class="col-span-full flex flex-col justify-center items-center text-center mt-32">
        <img src="assets/Icon.png" class="w-56" alt="">
        <h2 class="mt-4">Oops!! Sorry, There is no content here</h2>
    </div>
    `;

    return;
  }

  videos.forEach((video) => {
    const card = document.createElement("div");

    card.classList =
      "bg-white rounded-2xl shadow-md overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer group";

    let dateBadge = "";

    if (video.others.posted_date?.length > 0) {
      dateBadge = `
      <span class="absolute right-3 bottom-3 bg-black/80 text-white text-xs px-3 py-1 rounded-full">
      ${video.others.posted_date} ago
      </span>`;
    }

    const verifiedBadge = video.authors[0].verified
      ? `<img class="w-4 h-4 ml-1.5" src="assets/verified.png"/>`
      : "";

    card.innerHTML = `
      <figure class="relative aspect-video overflow-hidden">
        <img src="${video.thumbnail}" 
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
        ${dateBadge}
      </figure>
      
      <div class="p-5">
      
        <div class="flex gap-4">
      
          <img class="w-12 h-12 rounded-full object-cover"
          src="${video.authors[0].profile_picture}"/>
      
          <div>
      
            <h2 class="font-semibold text-lg mb-1">
            ${video.title}
            </h2>
      
            <div class="flex items-center text-sm text-gray-600">
              <p>${video.authors[0].profile_name}</p>
              ${verifiedBadge}
            </div>
      
            <p class="text-gray-500 text-sm">
            ${video.others.views} views
            </p>
      
          </div>
      
        </div>
      
        <button onclick="loadVideoDetails('${video.video_id}')"
        class="mt-4 w-full bg-[#FF1F3D] text-white py-2 rounded-lg font-medium hover:bg-red-600 transition">
        Details
        </button>
      
      </div>
      `;

    videoContainer.append(card);
  });
};

// run

document.getElementById("search-input").addEventListener("keyup", (e) => {
  const input = e.target.value;
  loadVideos(input);
});

loadCategories();
loadVideos();
