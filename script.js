// IMAGE DATA

const images = [

    {
        title: "Mountain Escape",
        category: "nature",
        description: "Beautiful mountain landscape",
        alt: "Snow-capped mountain peaks rising above a rugged alpine landscape",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
    },

    {
        title: "Ocean Waves",
        category: "nature",
        description: "Peaceful blue ocean",
        alt: "Blue ocean waves rolling toward a sunlit sandy shore",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },

    {
        title: "Wild Forest",
        category: "nature",
        description: "A beautiful green forest",
        alt: "Dense green forest with tall trees and a leafy canopy",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b"
    },

    {
        title: "Modern Building",
        category: "architecture",
        description: "Modern architectural design",
        alt: "Contemporary building with clean lines and a bright white facade",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625"
    },

    {
        title: "City Architecture",
        category: "architecture",
        description: "Beautiful city structures",
        alt: "Distinctive city buildings viewed against the urban skyline",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2"
    },

    {
        title: "Historic Building",
        category: "architecture",
        description: "Classic architectural beauty",
        alt: "Historic building showcasing ornate classical architectural details",
        url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455"
    },

    {
        title: "Wild Lion",
        category: "animals",
        description: "The king of the jungle",
        alt: "A lion resting in the wild with its golden mane in view",
        url: "https://images.unsplash.com/photo-1546182990-dffeafbe841d"
    },

    {
        title: "Beautiful Bird",
        category: "animals",
        description: "A colorful bird in nature",
        alt: "Colorful bird perched outdoors among green foliage",
        url: "https://images.unsplash.com/photo-1444464666168-49d633b86797"
    },

    {
        title: "Cute Fox",
        category: "animals",
        description: "A fox in the wild",
        alt: "Red fox standing alert in its natural woodland habitat",
        url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5"

    },

    {
        title: "Fresh Garden Salad",
        category: "food",
        description: "A colorful bowl of fresh greens and vegetables",
        alt: "Fresh salad bowl filled with leafy greens, tomatoes, and vegetables",
        url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
    },

    {
        title: "Wood-Fired Pizza",
        category: "food",
        description: "Crispy pizza topped with cheese and fresh ingredients",
        alt: "Golden wood-fired pizza topped with melted cheese and fresh toppings",
        url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
    },

    {
        title: "Rustic Pasta",
        category: "food",
        description: "A comforting plate of pasta ready to enjoy",
        alt: "A plated serving of pasta with sauce and herbs",
        url: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327"
    },

    {
        title: "Weekend Brunch",
        category: "food",
        description: "A beautifully arranged meal for a relaxed brunch",
        alt: "A colorful brunch spread arranged on a table",
        url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"

    },

    {
        title: "Alpine Lake",
        category: "travel",
        description: "A peaceful lake nestled among mountain peaks",
        alt: "Still alpine lake reflecting forested mountains and a clear sky",
        url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    },

    {
        title: "Mountain Trail",
        category: "travel",
        description: "A scenic mountain landscape inviting exploration",
        alt: "Wide mountain landscape with a trail winding through the scenery",
        url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e"
    },

    {
        title: "City at Dusk",
        category: "travel",
        description: "A lively city skyline glowing after sunset",
        alt: "City skyline and illuminated buildings at dusk",
        url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390"
    },

    {
        title: "Coastal Escape",
        category: "travel",
        description: "A dramatic coastline and its inviting blue waters",
        alt: "Blue coastal water meeting a rugged shoreline beneath open skies",
        url: "https://images.unsplash.com/photo-1530789253388-582c481c54b0"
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
            '<p class="no-results">No images found</p>';

        return;

    }

    visibleImages.forEach((image, index) => {

        const item = document.createElement("div");

        item.className = "gallery-item";


        const img = document.createElement("img");

        img.src = image.url;

        img.alt = image.alt;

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
