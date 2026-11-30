// IMAGE DATA

const images = [

    {
        title: "Mountain Escape",
        category: "nature",
        description: "Beautiful mountain landscape",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
    },

    {
        title: "Ocean Waves",
        category: "nature",
        description: "Peaceful blue ocean",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },

    {
        title: "Wild Forest",
        category: "nature",
        description: "A beautiful green forest",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b"
    },

    {
        title: "Modern Building",
        category: "architecture",
        description: "Modern architectural design",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625"
    },

    {
        title: "City Architecture",
        category: "architecture",
        description: "Beautiful city structures",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2"
    },

    {
        title: "Historic Building",
        category: "architecture",
        description: "Classic architectural beauty",
        url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455"
    },

    {
        title: "Wild Lion",
        category: "animals",
        description: "The king of the jungle",
        url: "https://images.unsplash.com/photo-1546182990-dffeafbe841d"
    },

    {
        title: "Beautiful Bird",
        category: "animals",
        description: "A colorful bird in nature",
        url: "https://images.unsplash.com/photo-1444464666168-49d633b86797"
    },

    {
        title: "Cute Fox",
        category: "animals",
        description: "A fox in the wild",
        url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5"
    }

];


// SELECT HTML ELEMENTS

const galleryGrid = document.getElementById("galleryGrid");

const filterButtons = document.querySelectorAll(".filter-btn");

const searchInput = document.getElementById("searchInput");

const imageCount = document.getElementById("imageCount");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const imageCaption = document.getElementById("imageCaption");

const closeBtn = document.getElementById("closeBtn");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");


// VARIABLES

let selectedCategory = "all";

let visibleImages = [...images];

let currentIndex = 0;


// FILTER AND SEARCH IMAGES

function filterImages() {

    const searchText = searchInput.value.toLowerCase().trim();

    visibleImages = images.filter(image => {

        const categoryMatch =
            selectedCategory === "all" ||
            image.category === selectedCategory;

        const searchMatch =
            image.title.toLowerCase().includes(searchText) ||
            image.description.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;

    });

    displayImages();

}


// DISPLAY IMAGES

function displayImages() {

    galleryGrid.innerHTML = "";

    imageCount.textContent =
        `Showing ${visibleImages.length} of ${images.length} images`;

    if (visibleImages.length === 0) {

        galleryGrid.innerHTML =
            '<p class="no-results">No images found. Try another search!</p>';

        return;

    }

    visibleImages.forEach((image, index) => {

        const item = document.createElement("div");

        item.className = "gallery-item";


        const img = document.createElement("img");

        img.src = image.url;

        img.alt = image.title;

        img.loading = "lazy";


        const overlay = document.createElement("div");

        overlay.className = "image-overlay";


        const heading = document.createElement("h3");

        heading.textContent = image.title;


        const description = document.createElement("p");

        description.textContent = image.description;


        overlay.appendChild(heading);

        overlay.appendChild(description);


        item.appendChild(img);

        item.appendChild(overlay);


        item.addEventListener("click", () => {

            openLightbox(index);

        });


        galleryGrid.appendChild(item);

    });

}


// CATEGORY FILTER

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        selectedCategory = button.dataset.filter;

        filterImages();

    });

});


// SEARCH EVENT

searchInput.addEventListener("input", filterImages);


// OPEN LIGHTBOX

function openLightbox(index) {

    currentIndex = index;

    updateLightbox();

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";

}


// UPDATE LIGHTBOX IMAGE

function updateLightbox() {

    const image = visibleImages[currentIndex];

    lightboxImage.src = image.url;

    lightboxImage.alt = image.title;

    imageCaption.textContent =
        image.title + " - " + image.description;

}


// NEXT IMAGE

function nextImage() {

    currentIndex =
        (currentIndex + 1) % visibleImages.length;

    updateLightbox();

}


// PREVIOUS IMAGE

function previousImage() {

    currentIndex =
        (currentIndex - 1 + visibleImages.length) %
        visibleImages.length;

    updateLightbox();

}


// CLOSE LIGHTBOX

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}


// BUTTON EVENTS

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);

closeBtn.addEventListener("click", closeLightbox);


// CLOSE WHEN CLICKING OUTSIDE IMAGE

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// KEYBOARD SUPPORT

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) {

        return;

    }

    if (event.key === "ArrowRight") {

        nextImage();

    }

    if (event.key === "ArrowLeft") {

        previousImage();

    }

    if (event.key === "Escape") {

        closeLightbox();

    }

});


// INITIAL DISPLAY

filterImages();