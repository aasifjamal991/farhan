'use strict';

// Select all navigation links and pages
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// Add click event listeners to all navigation links
navigationLinks.forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    // Get the target page ID from the href attribute
    const targetPageId = this.getAttribute("href").substring(1);

    // Activate the target page and deactivate others
    pages.forEach(page => {
      if (page.id === targetPageId) {
        page.classList.add("active"); // Show target page
      } else {
        page.classList.remove("active"); // Hide other pages
      }
    });

    // Toggle active class on navbar links
    navigationLinks.forEach(nav => nav.classList.remove("active"));
    this.classList.add("active");

    // Scroll to the top of the page
    window.scrollTo(0, 0);
  });
});

// Handle direct hash navigation on page load
if (window.location.hash) {
  const targetHash = window.location.hash.substring(1);
  const targetPage = document.getElementById(targetHash);

  if (targetPage) {
    // Activate the target page
    pages.forEach(page => page.classList.remove("active"));
    targetPage.classList.add("active");

    // Highlight the corresponding navbar link
    navigationLinks.forEach(nav => {
      if (nav.getAttribute("href") === `#${targetHash}`) {
        nav.classList.add("active");
      } else {
        nav.classList.remove("active");
      }
    });

    // Scroll to the top of the page
    window.scrollTo(0, 0);
  }
}
// Sidebar toggle functionality
const sidebar = document.querySelector("[data-sidebar]"); // Sidebar element
const sidebarToggleButton = document.querySelector("[data-sidebar-btn]"); // Toggle button

// Add event listener to the toggle button
sidebarToggleButton.addEventListener("click", function () {
  sidebar.classList.toggle("active"); // Add/remove 'active' class to toggle visibility
});
const blogPosts = [
  {
    title: "The Art of Storytelling Through Photography",
    image: "assets/images/blog1.jpg",
    content: "Photography is an incredible art form that transcends language...",
    link: "blog-post1.html"
  },
  {
    title: "Documenting Conflict Zones",
    image: "assets/images/blog2.jpg",
    content: "An insight into how photojournalists capture the essence...",
    link: "blog-post2.html"
  },
  {
    title: "Capturing Emotions in Motion",
    image: "assets/images/blog3.jpg",
    content: "The powerful storytelling potential of motion in photography...",
    link: "blog-post3.html"
  },
  {
    title: "Mastering Composition in Photography",
    image: "assets/images/blog4.jpg",
    content: "A look at the key principles of composition in photography...",
    link: "blog-post4.html"
  }
];

const blogContainer = document.getElementById("blog-posts");

blogPosts.forEach(post => {
  console.log(post); // Debugging step: log the content of each post object

  // Creating the HTML structure for each blog post
  const postElement = `
    <div class="blog-post">
      <img src="${post.image}" alt="${post.title}">
      <div class="blog-content">
        <h3 class="blog-title">${post.title}</h3>
        <p>${post.content}</p>
        <a href="${post.link}" class="read-more">Read More</a>
      </div>
    </div>
  `;

  // Append the generated HTML to the blog container
  blogContainer.innerHTML += postElement;
});

