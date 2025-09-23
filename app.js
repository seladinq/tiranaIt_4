// Interactive data
const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};

const products = [
  { title: 'Lakër', isFruit: false, id: 1 },
  { title: 'Hudhër', isFruit: false, id: 2 },
  { title: 'Mollë', isFruit: true, id: 3 },
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing app...');
  initializeInteractiveExamples();
  initializeNavigation();
  initializeSyntaxHighlighting();
  initializeFeedback();
  initializeSearch();
});

// Initialize all interactive examples
function initializeInteractiveExamples() {
  console.log('Initializing interactive examples...');
  renderProfile();
  renderShoppingList();
  initializeAlertButton();
  initializeCounters();
  initializeSharedCounter();
}

// Render the profile example
function renderProfile() {
  const profileContainer = document.getElementById('profile-example');
  if (!profileContainer) {
    console.log('Profile container not found');
    return;
  }
  
  profileContainer.innerHTML = `
    <div class="profile-container">
      <h1>${user.name}</h1>
      <img
        class="profile-avatar"
        src="${user.imageUrl}"
        alt="Foto e ${user.name}"
        style="width: ${user.imageSize}px; height: ${user.imageSize}px"
      />
    </div>
  `;
  console.log('Profile rendered');
}

// Render the shopping list example
function renderShoppingList() {
  const shoppingContainer = document.getElementById('shopping-list-example');
  if (!shoppingContainer) {
    console.log('Shopping list container not found');
    return;
  }
  
  const listItems = products.map(product => `
    <li style="color: ${product.isFruit ? 'magenta' : 'darkgreen'}; padding: 4px 0;">
      ${product.title}
    </li>
  `).join('');
  
  shoppingContainer.innerHTML = `
    <ul class="shopping-list">
      ${listItems}
    </ul>
  `;
  console.log('Shopping list rendered');
}

// Initialize alert button
function initializeAlertButton() {
  const alertButton = document.getElementById('alert-button');
  if (!alertButton) {
    console.log('Alert button not found');
    return;
  }
  
  alertButton.addEventListener('click', function() {
    alert('Më klikuat!');
  });
  console.log('Alert button initialized');
}

// Initialize individual counters
function initializeCounters() {
  let count1 = 0;
  
  const count1Element = document.getElementById('count1');
  const counter1Button = document.getElementById('counter-btn1');
  
  if (!counter1Button || !count1Element) {
    console.log('Counter elements not found:', {
      button: !!counter1Button,
      count: !!count1Element
    });
    return;
  }
  
  counter1Button.addEventListener('click', function() {
    count1++;
    count1Element.textContent = count1;
    console.log('Counter incremented to:', count1);
  });
  
  console.log('Individual counter initialized');
}

// Initialize shared counter
function initializeSharedCounter() {
  let sharedCount = 0;
  
  const sharedCountElement = document.getElementById('shared-count');
  const sharedButtons = document.querySelectorAll('.shared-counter-btn');
  
  if (!sharedCountElement || sharedButtons.length === 0) {
    console.log('Shared counter elements not found:', {
      count: !!sharedCountElement,
      buttons: sharedButtons.length
    });
    return;
  }
  
  sharedButtons.forEach((button, index) => {
    button.addEventListener('click', function() {
      sharedCount++;
      sharedCountElement.textContent = sharedCount;
      console.log(`Shared counter incremented by button ${index + 1} to:`, sharedCount);
    });
  });
  
  console.log('Shared counter initialized with', sharedButtons.length, 'buttons');
}

// Initialize navigation functionality
function initializeNavigation() {
  console.log('Initializing navigation...');
  initializeSmoothScrolling();
  initializeLeftSidebarNavigation();
  initializeScrollSpy();
}

// Initialize left sidebar navigation
function initializeLeftSidebarNavigation() {
  const sidebarLinks = document.querySelectorAll('.left-sidebar .nav-item');
  
  sidebarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active class from all sidebar links
      sidebarLinks.forEach(l => l.classList.remove('active'));
      
      // Add active class to clicked link
      this.classList.add('active');
      
      const href = this.getAttribute('href');
      console.log('Sidebar link clicked:', href);
      
      // Handle different navigation targets
      if (href.startsWith('#')) {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          console.log('Scrolled to:', targetId);
        } else {
          // For demo purposes, scroll to top if target not found
          document.getElementById('quick-start').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          console.log('Target not found, scrolled to quick-start');
        }
      }
    });
  });
  
  console.log('Left sidebar navigation initialized with', sidebarLinks.length, 'links');
}

// Initialize smooth scrolling for table of contents
function initializeSmoothScrolling() {
  const tocLinks = document.querySelectorAll('.toc-list a');
  
  tocLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Update active state
        updateActiveNavItem(this);
        console.log('TOC link clicked, scrolled to:', targetId);
      }
    });
  });
  
  console.log('TOC smooth scrolling initialized with', tocLinks.length, 'links');
}

// Update active navigation item
function updateActiveNavItem(activeLink) {
  // Remove active class from all TOC links
  document.querySelectorAll('.toc-list a').forEach(link => {
    link.classList.remove('active');
  });
  
  // Add active class to clicked link
  activeLink.classList.add('active');
}

// Initialize scroll spy functionality
function initializeScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const tocLinks = document.querySelectorAll('.toc-list a');
  
  if (sections.length === 0 || tocLinks.length === 0) {
    console.log('Scroll spy elements not found:', {
      sections: sections.length,
      tocLinks: tocLinks.length
    });
    return;
  }
  
  // Set initial active state
  const firstTocLink = tocLinks[0];
  if (firstTocLink) {
    firstTocLink.classList.add('active');
  }
  
  const observerOptions = {
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        const correspondingLink = document.querySelector(`.toc-list a[href="#${id}"]`);
        
        if (correspondingLink) {
          // Remove active class from all links
          tocLinks.forEach(link => link.classList.remove('active'));
          
          // Add active class to current link
          correspondingLink.classList.add('active');
        }
      }
    });
  }, observerOptions);
  
  sections.forEach(section => {
    observer.observe(section);
  });
  
  console.log('Scroll spy initialized for', sections.length, 'sections');
}

// Initialize basic syntax highlighting
function initializeSyntaxHighlighting() {
  // Check if Prism is loaded
  if (typeof Prism !== 'undefined') {
    Prism.highlightAll();
    console.log('Prism syntax highlighting applied');
  } else {
    // Fallback basic highlighting
    const codeBlocks = document.querySelectorAll('pre code');
    codeBlocks.forEach(block => {
      let html = block.innerHTML;
      
      // Basic JavaScript syntax highlighting
      if (block.classList.contains('language-javascript')) {
        html = html
          .replace(/\b(function|return|const|let|var|if|else|import|export|default|from)\b/g, '<span style="color: #d73a49; font-weight: bold;">$1</span>')
          .replace(/\b(true|false|null|undefined)\b/g, '<span style="color: #005cc5;">$1</span>')
          .replace(/'([^']*?)'/g, '<span style="color: #032f62;"\'$1\'</span>')
          .replace(/"([^"]*?)"/g, '<span style="color: #032f62;">"$1"</span>')
          .replace(/\/\/.*$/gm, '<span style="color: #6a737d; font-style: italic;">$&</span>')
          .replace(/&lt;(\/?[^&]*?)&gt;/g, '<span style="color: #22863a;">&lt;$1&gt;</span>');
      }
      
      // Basic CSS syntax highlighting
      if (block.classList.contains('language-css')) {
        html = html
          .replace(/([.#]?[a-zA-Z-]+)\s*\{/g, '<span style="color: #6f42c1;">$1</span> {')
          .replace(/([a-zA-Z-]+)\s*:/g, '<span style="color: #d73a49;">$1</span>:')
          .replace(/:\s*([^;]+);/g, ': <span style="color: #032f62;">$1</span>;')
          .replace(/\/\*[\s\S]*?\*\//g, '<span style="color: #6a737d; font-style: italic;">$&</span>');
      }
      
      block.innerHTML = html;
    });
    console.log('Fallback syntax highlighting applied');
  }
}

// Search functionality
function initializeSearch() {
  const searchInput = document.querySelector('.search-input');
  if (!searchInput) {
    console.log('Search input not found');
    return;
  }
  
  let searchTimeout;
  
  searchInput.addEventListener('input', function() {
    clearTimeout(searchTimeout);
    const query = this.value.toLowerCase().trim();
    
    if (query.length < 2) {
      clearSearchHighlights();
      return;
    }
    
    searchTimeout = setTimeout(() => {
      performSearch(query);
    }, 300);
  });
  
  searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      this.value = '';
      clearSearchHighlights();
    }
  });
  
  console.log('Search functionality initialized');
}

// Perform search and highlight results
function performSearch(query) {
  clearSearchHighlights();
  
  const mainContent = document.querySelector('.main-content');
  if (!mainContent) return;
  
  const walker = document.createTreeWalker(
    mainContent,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function(node) {
        // Skip script and style elements
        const parent = node.parentElement;
        if (parent && (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE' || parent.tagName === 'CODE')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );
  
  const textNodes = [];
  let node;
  
  while (node = walker.nextNode()) {
    if (node.textContent.toLowerCase().includes(query)) {
      textNodes.push(node);
    }
  }
  
  textNodes.forEach(textNode => {
    const parent = textNode.parentElement;
    const text = textNode.textContent;
    const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
    const highlightedText = text.replace(regex, '<mark class="search-highlight">$1</mark>');
    
    if (highlightedText !== text) {
      const wrapper = document.createElement('span');
      wrapper.innerHTML = highlightedText;
      parent.replaceChild(wrapper, textNode);
    }
  });
  
  console.log('Search performed for:', query, 'Found', textNodes.length, 'matches');
}

// Clear search highlights
function clearSearchHighlights() {
  const highlights = document.querySelectorAll('.search-highlight');
  highlights.forEach(highlight => {
    const parent = highlight.parentElement;
    parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
    parent.normalize();
  });
}

// Escape regex special characters
function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Feedback functionality
function initializeFeedback() {
  const feedbackButtons = document.querySelectorAll('.feedback-btn');
  
  feedbackButtons.forEach(button => {
    button.addEventListener('click', function() {
      const isPositive = this.getAttribute('aria-label') === 'Po';
      const message = isPositive ? 'Faleminderit për feedback-un tuaj pozitiv!' : 'Faleminderit për feedback-un. Ne do ta përmirësojmë këtë faqe.';
      
      // Create a temporary notification
      showNotification(message);
      
      // Disable buttons after feedback
      feedbackButtons.forEach(btn => {
        btn.disabled = true;
        btn.style.opacity = '0.5';
      });
    });
  });
  
  console.log('Feedback functionality initialized with', feedbackButtons.length, 'buttons');
}

// Show notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: var(--color-success);
    color: white;
    padding: 12px 20px;
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    z-index: 1001;
    transform: translateX(100%);
    transition: transform 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Theme toggle functionality
function initializeThemeToggle() {
  const themeToggle = document.querySelector('.theme-toggle');
  if (!themeToggle) return;
  
  themeToggle.addEventListener('click', function() {
    const currentScheme = document.documentElement.getAttribute('data-color-scheme');
    const newScheme = currentScheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-color-scheme', newScheme);
    
    // Save preference
    try {
      localStorage.setItem('color-scheme', newScheme);
    } catch (e) {
      console.log('Cannot save theme preference:', e);
    }
  });
  
  // Load saved theme preference
  try {
    const savedScheme = localStorage.getItem('color-scheme');
    if (savedScheme) {
      document.documentElement.setAttribute('data-color-scheme', savedScheme);
    }
  } catch (e) {
    console.log('Cannot load theme preference:', e);
  }
}

// Mobile menu functionality
function initializeMobileMenu() {
  if (window.innerWidth > 768) return;
  
  // Add mobile menu functionality for smaller screens
  const leftSidebar = document.querySelector('.left-sidebar');
  if (!leftSidebar) return;
  
  // Hide sidebar on mobile by default
  leftSidebar.style.display = 'none';
  
  // Create mobile menu toggle if it doesn't exist
  let mobileToggle = document.querySelector('.mobile-menu-toggle');
  if (!mobileToggle) {
    mobileToggle = document.createElement('button');
    mobileToggle.className = 'mobile-menu-toggle btn btn--secondary';
    mobileToggle.innerHTML = '☰ Menu';
    mobileToggle.style.cssText = `
      position: fixed;
      top: 10px;
      left: 10px;
      z-index: 1001;
      display: block;
    `;
    document.body.appendChild(mobileToggle);
    
    mobileToggle.addEventListener('click', function() {
      const isVisible = leftSidebar.style.display !== 'none';
      leftSidebar.style.display = isVisible ? 'none' : 'block';
      if (!isVisible) {
        leftSidebar.style.position = 'fixed';
        leftSidebar.style.top = '0';
        leftSidebar.style.left = '0';
        leftSidebar.style.zIndex = '1000';
        leftSidebar.style.width = '280px';
        leftSidebar.style.height = '100vh';
      }
    });
  }
}

// Handle window resize
window.addEventListener('resize', function() {
  // Reinitialize mobile functionality if needed
  initializeMobileMenu();
});

// Initialize everything when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    initializeInteractiveExamples();
    initializeNavigation();
    initializeSyntaxHighlighting();
    initializeFeedback();
    initializeSearch();
    initializeThemeToggle();
    initializeMobileMenu();
  });
} else {
  initializeInteractiveExamples();
  initializeNavigation();
  initializeSyntaxHighlighting();
  initializeFeedback();
  initializeSearch();
  initializeThemeToggle();
  initializeMobileMenu();
}

// Export functions for potential external use
window.ReactDocsApp = {
  initializeInteractiveExamples,
  initializeNavigation,
  performSearch,
  clearSearchHighlights
};