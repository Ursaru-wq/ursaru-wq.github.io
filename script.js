// Master list of images
const allPhotos = [
    "IMG_0121.jpg", "IMG_0454.JPG", "IMG_0674.jpg", "IMG_0733.jpg",
    "IMG_0807.jpg", "IMG_1836.JPEG", "IMG_7648.jpg", "IMG_7790.JPG",
    "IMG_8014.jpg", "IMG_8082.jpg", "IMG_8118.jpg", "IMG_8291.jpg",
    "IMG_8884.jpg", "IMG_9052.JPG", "IMG_9469.jpg", "IMG_9804.jpg",
    "IMG_9969.jpg", "IMG_9977.jpg"
];

// Distribute photos (Total 18)
const cameraPhotos = allPhotos.slice(0, 5); // 5 photos for camera
const vinylPhotos = allPhotos.slice(5, 8);  // 3 photos for vinyl
const galleryPhotos = allPhotos.slice(8);   // Remaining 10 for the final gallery

// Indexes for carousels
let currentCameraIndex = 0;
let currentVinylIndex = 0;

// Screen 0 to Intro Modal
function openIntroModal() {
    openModal('intro-modal');
}

function closeIntroAndGoToMenu() {
    closeModal('intro-modal');
    transitionScreens(0, 1);
}

// Modal logic
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        if (modalId === 'vinyl-modal') {
            const audio = document.getElementById('vinyl-audio');
            if (audio) {
                audio.play().catch(err => console.error("Audio playback failed:", err));
            }
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        if (modalId === 'vinyl-modal') {
            const audio = document.getElementById('vinyl-audio');
            if (audio) {
                audio.pause();
                audio.currentTime = 0;
            }
        }
    }
}

// Vinyl Carousel Logic
function updateVinylPhoto() {
    const cover = document.getElementById('vinyl-cover');
    cover.style.opacity = 0;
    setTimeout(() => {
        cover.src = 'poze/' + vinylPhotos[currentVinylIndex];
        cover.style.opacity = 1;
    }, 300);
}

function nextVinyl() {
    currentVinylIndex = (currentVinylIndex + 1) % vinylPhotos.length;
    updateVinylPhoto();
}

function prevVinyl() {
    currentVinylIndex = (currentVinylIndex - 1 + vinylPhotos.length) % vinylPhotos.length;
    updateVinylPhoto();
}

// Camera Carousel Logic
function updateCameraPhoto() {
    const lens = document.getElementById('lens-photo');
    lens.style.opacity = 0;
    setTimeout(() => {
        lens.src = 'poze/' + cameraPhotos[currentCameraIndex];
        lens.style.opacity = 1;
    }, 300);
}

function nextCamera() {
    currentCameraIndex = (currentCameraIndex + 1) % cameraPhotos.length;
    updateCameraPhoto();
}

function prevCamera() {
    currentCameraIndex = (currentCameraIndex - 1 + cameraPhotos.length) % cameraPhotos.length;
    updateCameraPhoto();
}

// Main Flow Interactions
function startMainFlow() {
    transitionScreens(1, 2);
}

function goBackToMenu(currentScreenIndex) {
    transitionScreens(currentScreenIndex, 1);
}

function nextScreen(currentScreenIndex) {
    transitionScreens(currentScreenIndex, currentScreenIndex + 1);
}

// Generic Screen Transition Function
function transitionScreens(fromIndex, toIndex) {
    const currentScreen = document.getElementById(`screen-${fromIndex}`);
    const nextScreenElem = document.getElementById(`screen-${toIndex}`);

    if (currentScreen && nextScreenElem) {
        currentScreen.classList.remove('active');

        setTimeout(() => {
            currentScreen.classList.add('hidden');
            nextScreenElem.classList.remove('hidden');

            // Trigger reflow to ensure CSS animation class applies correctly
            void nextScreenElem.offsetWidth;

            nextScreenElem.classList.add('active');

            // Special triggers for specific screens
            if (toIndex === 4) {
                const waterfallText = document.querySelector('.waterfall-text');
                waterfallText.style.animation = 'none';
                setTimeout(() => {
                    waterfallText.style.animation = 'scrollUp 6s linear backwards';
                }, 100);
            }
            if (toIndex === 5) {
                loadGallery();
            }
        }, 500); // Wait for CSS fade out based on class transition (standardized to 500ms feel)
    }
}

// Button dodger
function moveNoButton() {
    const noBtn = document.getElementById('btn-no');

    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Calculate random position but keep it within bounds
    const maxLeft = Math.min(viewportWidth - 100, 300);
    const maxTop = Math.min(viewportHeight - 100, 300);

    const randomLeft = Math.floor(Math.random() * maxLeft) - (maxLeft / 2);
    const randomTop = Math.floor(Math.random() * maxTop) - (maxTop / 2);

    noBtn.style.position = 'absolute';
    noBtn.style.left = `calc(50% + ${randomLeft}px)`;
    noBtn.style.top = `calc(50% + ${randomTop}px)`;
}

// Final Gallery setup
function loadGallery() {
    const grid = document.getElementById('gallery-grid');
    // Clear in case they hit back and forth
    grid.innerHTML = '';

    galleryPhotos.forEach((photo, index) => {
        const img = document.createElement('img');
        img.src = `poze/${photo}`;
        img.className = 'gallery-item';
        img.loading = 'lazy';
        img.alt = 'Memory';

        grid.appendChild(img);

        // Stagger the fade-in animation
        setTimeout(() => {
            img.classList.add('show');
        }, index * 200 + 500); // 500ms initial delay
    });
}

// Initialization of first photos for modals
window.onload = () => {
    document.getElementById('vinyl-cover').src = 'poze/' + vinylPhotos[0];
    document.getElementById('lens-photo').src = 'poze/' + cameraPhotos[0];
};
