document.addEventListener('DOMContentLoaded', function() {
    // Initialize Fancybox
    $('[data-fancybox]').fancybox({
      buttons: [
        "zoom",
        "slideShow",
        "fullScreen",
        "close"
      ],
      animationEffect: "fade",
      transitionEffect: "slide",
      loop: true
    });
  
    // Special YouTube handling
    $('[data-fancybox="documentary"]').fancybox({
      youtube: {
        autoplay: 1,
        rel: 0
      },
      iframe: {
        preload: true
      }
    });
  
    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    function filterPortfolio(category) {
      portfolioItems.forEach(item => {
        item.style.display = 'none';
        if (category === 'all' || item.classList.contains(category)) {
          item.style.display = 'block';
        }
      });
    }
    
    filterButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        const filterValue = this.dataset.filter;
        filterPortfolio(filterValue);
      });
    });
    
    // Activate first filter by default
    if (filterButtons.length > 0) {
      filterButtons[0].click();
    }
});