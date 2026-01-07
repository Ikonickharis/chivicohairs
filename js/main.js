// Mobile menu toggle
const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  if (navLinks.classList.contains("active")) {
    navLinks.style.display = "flex";
  } else {
    navLinks.style.display = "none";
  }
});

// Contact form submission
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
  this.reset();
});

// Scroll animations
const animatedElements = document.querySelectorAll(".fade-in, .slide-left, .slide-right");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

animatedElements.forEach(el => observer.observe(el));

// Testimonials Carousel
const track = document.getElementById("testimonial-track");
const testimonials = document.querySelectorAll(".testimonial");
let index = 0;

function showTestimonial() {
  index = (index + 1) % testimonials.length;
  track.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(showTestimonial, 6000); // every 6s

// Products Carousel
let photos = [
  "photos/luxu-hair2.jpg",
  "photos/luxu-hair3.JPG",
  "photos/luxu-hair4.JPG",
  "photos/luxu-hair5.JPG",
  "photos/luxu-hair6.JPG",
  "photos/luxu-hair7.png",
  "photos/luxu-hair8.png",
  "photos/luxu-hair9.png",
  "photos/luxu-hair10.png",
  "photos/luxu-hair11.png",
  "photos/luxu-hair12.png",
  "photos/luxu-hair13.png",
  "photos/luxu-hair14.png",
  "photos/luxu-hair15.png",
  "photos/luxu-hair16.png",
  "photos/luxu-hair17.png",
  "photos/luxu-hair18.png",
  "photos/luxu-hair19.png",
  "photos/luxu-hair20.png",
  "photos/luxu-hair21.png",
  "photos/luxu-hair22.png",
  "photos/luxu-hair23.png",
  "photos/luxu-hair1.jpg"
];

let currentIndex = 0;

function showImage() {
  document.getElementById("carouselImage").src = photos[currentIndex];
}

function nextImage() {
  currentIndex = (currentIndex + 1) % photos.length;
  showImage();
}

function previousImage() {
  currentIndex = (currentIndex - 1 + photos.length) % photos.length;
  showImage();
}

setInterval(nextImage, 4000); // changes every 6 seconds 