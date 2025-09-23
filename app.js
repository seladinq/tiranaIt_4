// Interactive data matching the original React.dev examples
const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};

const products = [
  { title: 'Cabbage', isFruit: false, id: 1 },
  { title: 'Garlic', isFruit: false, id: 2 },
  { title: 'Apple', isFruit: true, id: 3 },
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  console.log('React.dev Quick Start clone initializing...');
  initializeInteractiveExamples();
  initializeNavigation();
  initializeSyntaxHighlighting();
  initializeFeedback();
  initializeSearch();
  initializeThemeToggle();
  initializeCopyButtons();
  initializeMobileMenu();
});

// Initialize all interactive examples
function initializeInteractiveExamples() {
  console.log('Initializing interactive examples...');
  renderProfile();
  renderShoppingList();
  initializeAlertButton();
  initializeIndividualCounters();
  initializeSharedCounter();
}

// Render the Profile component example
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
        alt="Photo of ${user.name}"
        style="width: ${user.imageSize}px; height: ${user.imageSize}px"
      />
    </div>
  `;
  console.log('Profile component rendered');
}

// Render the ShoppingList component example
function renderShoppingList() {
  const shoppingContainer = document.getElementById('shopping-list-example');
  if (!shoppingContainer) {
    console.log('Shopping list container not found');
    return;
  }
  
  const listItems = products.map(product => `
    <li style="color: ${product.isFruit ? 'magenta' : 'darkgreen'}">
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

// Initialize alert button functionality
function initializeAlertButton() {
  const alertButton = document.getElementById('alert-button');
  if (!alertButton) {
    console.log('Alert button not found');
    return;
  }
  
  alertButton.addEventListener('click', function() {
    alert('You clicked me!');
  });
  console.log('Alert button initialized');
}

// Initialize individual counters (multiple independent counters)
function initializeIndividualCounters() {
  const individualButtons = document.querySelectorAll('.individual-counter');
  
  if (individualButtons.length === 0) {
    console.log('Individual counter buttons not found');
    return;
  }
  
  individualButtons.forEach(button => {
    const counterId = button.getAttribute('data-counter');
    const countElement = document.getElementById(`counter${counterId}-count`);
    let count = 0;
    
    if (!countElement) {
      console.log(`Count element for counter ${counterId} not found`);
      return;
    }
    
    button.addEventListener('click', function() {
      count++;
      countElement.textContent = count;
      console.log(`Individual counter ${counterId} incremented to:`, count);
    });
  });
  
  console.log('Individual counters initialized:', individualButtons.length);
}

// Initialize the main counter example
function initializeMainCounter() {
  let count1 = 0;
  
  const count1Element = document.getElementById('count1');
  const counter1Button = document.getElementById('counter-btn1');
  
  if (!counter1Button || !count1Element) {
    console.log('Main counter elements not found');
    return;
  }
  
  counter1Button.addEventListener('click', function() {
    count1++;
    count1Element.textContent = count1;
    console.log('Main counter incremented to:', count1);
  });
  
  console.log('Main counter initialized');
}

// Initialize shared counter functionality
function initializeSharedCounter() {
  let sharedCount = 0;
  
  const sharedCountElement = document.getElementById('shared-count');
  const sharedButtons = document.querySelectorAll('.shared-counter-btn');
  
  if (!sharedCountElement || sharedButtons.length === 0) {
    console.log('Shared counter elements not found');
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
  initializeLeftSidebarNavigation();
  initializeTableOfContents();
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
      
      // Handle scrolling for internal links
      if (href && href.startsWith('#')) {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          console.log('Scrolled to:', targetId);
        } else {
          // Scroll to top if target not found
          document.getElementById('overview').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          console.log('Target not found, scrolled to overview');
        }
      }
    });
  });
  
  console.log('Left sidebar navigation initialized with', sidebarLinks.length, 'links');
}

// Initialize table of contents
function initializeTableOfContents() {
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
        updateActiveTocItem(this);
        console.log('TOC link clicked, scrolled to:', targetId);
      }
    });
  });
  
  console.log('Table of contents initialized with', tocLinks.length, 'links');
}

// Update active table of contents item
function updateActiveTocItem(activeLink) {
  // Remove active class from all TOC links
  document.querySelectorAll('.toc-list a').forEach(link => {
    link.classList.remove('active');
  });
  
  // Add active class to clicked link
  if (activeLink) {
    activeLink.classList.add('active');
  }
}

// Initialize scroll spy functionality for TOC
function initializeScrollSpy() {
  const sections = document.querySelectorAll('section[id], div[id="overview"]');
  const tocLinks = document.querySelectorAll('.toc-list a');
  
  if (sections.length === 0 || tocLinks.length === 0) {
    console.log('Scroll spy elements not found');
    return;
  }
  
  // Set initial active state
  const firstTocLink = tocLinks[0];
  if (firstTocLink) {
    firstTocLink.classList.add('active');
  }
  
  const observerOptions = {
    rootMargin: '-20% 0px -60% 0px',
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

// Initialize syntax highlighting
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
          .replace(/\b(function|return|const|let|var|if|else|import|export|default|from|useState)\b/g, '<span class="token keyword">$1</span>')
          .replace(/\b(true|false|null|undefined)\b/g, '<span class="token boolean">$1</span>')
          .replace(/'([^']*?)'/g, '<span class="token string">\'$1\'</span>')
          .replace(/"([^"]*?)"/g, '<span class="token string">"$1"</span>')
          .replace(/\/\/.*$/gm, '<span class="token comment">$&</span>')
          .replace(/&lt;(\/?[^&]*?)&gt;/g, '<span class="token tag">&lt;$1&gt;</span>')
          .replace(/\b([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g, '<span class="token function">$1</span>(');
      }
      
      // Basic CSS syntax highlighting
      if (block.classList.contains('language-css')) {
        html = html
          .replace(/([.#]?[a-zA-Z-]+)\s*\{/g, '<span class="token selector">$1</span> {')
          .replace(/([a-zA-Z-]+)\s*:/g, '<span class="token property">$1</span>:')
          .replace(/:\s*([^;]+);/g, ': <span class="token value">$1</span>;')
          .replace(/\/\*[\s\S]*?\*\//g, '<span class="token comment">$&</span>');
      }
      
      block.innerHTML = html;
    });
    console.log('Fallback syntax highlighting applied');
  }
}

// Initialize copy buttons for code blocks
function initializeCopyButtons() {
  const copyButtons = document.querySelectorAll('.copy-button');
  
  copyButtons.forEach(button => {
    button.addEventListener('click', function() {
      const codeBlock = this.closest('.code-example').querySelector('code');
      if (codeBlock) {
        const text = codeBlock.textContent;
        
        // Try to use modern clipboard API
        if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(() => {
            showCopyFeedback(this);
          }).catch(() => {
            fallbackCopyText(text);
            showCopyFeedback(this);
          });
        } else {
          fallbackCopyText(text);
          showCopyFeedback(this);
        }
      }
    });
  });
  
  console.log('Copy buttons initialized:', copyButtons.length);
}

// Fallback copy function for older browsers
function fallbackCopyText(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand('copy');
  } catch (err) {
    console.log('Copy failed');
  }
  document.body.removeChild(textArea);
}

// Show copy feedback
function showCopyFeedback(button) {
  const originalContent = button.innerHTML;
  button.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
    </svg>
  `;
  
  setTimeout(() => {
    button.innerHTML = originalContent;
  }, 1000);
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
    
    if (e.key === 'Enter') {
      e.preventDefault();
      const query = this.value.toLowerCase().trim();
      if (query.length >= 2) {
        jumpToFirstResult(query);
      }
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

// Jump to first search result
function jumpToFirstResult(query) {
  const firstHighlight = document.querySelector('.search-highlight');
  if (firstHighlight) {
    firstHighlight.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }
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
      const isPositive = this.getAttribute('aria-label') === 'Yes';
      const message = isPositive 
        ? 'Thank you for your positive feedback!' 
        : 'Thank you for your feedback. We\'ll work to improve this page.';
      
      showNotification(message, isPositive ? 'success' : 'info');
      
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
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  
  const bgColor = type === 'success' ? 'var(--color-success)' : 'var(--color-info)';
  
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: ${bgColor};
    color: white;
    padding: 12px 20px;
    border-radius: var(--radius-base);
    box-shadow: var(--shadow-lg);
    z-index: 1001;
    transform: translateX(100%);
    transition: transform var(--duration-normal) var(--ease-standard);
    max-width: 300px;
    font-size: var(--font-size-sm);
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
  if (!themeToggle) {
    console.log('Theme toggle not found');
    return;
  }
  
  // Load saved theme preference or use system preference
  const savedScheme = localStorage.getItem('color-scheme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialScheme = savedScheme || (systemPrefersDark ? 'dark' : 'light');
  
  if (savedScheme) {
    document.documentElement.setAttribute('data-color-scheme', initialScheme);
  }
  
  themeToggle.addEventListener('click', function() {
    const currentScheme = document.documentElement.getAttribute('data-color-scheme') || 
                         (systemPrefersDark ? 'dark' : 'light');
    const newScheme = currentScheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-color-scheme', newScheme);
    
    // Save preference
    try {
      localStorage.setItem('color-scheme', newScheme);
    } catch (e) {
      console.log('Cannot save theme preference:', e);
    }
    
    console.log('Theme toggled to:', newScheme);
  });
  
  console.log('Theme toggle initialized');
}

// Mobile menu functionality
function initializeMobileMenu() {
  if (window.innerWidth > 768) return;
  
  const leftSidebar = document.querySelector('.left-sidebar');
  const mainContent = document.querySelector('.main-content');
  
  if (!leftSidebar || !mainContent) return;
  
  // Create mobile menu button
  const mobileToggle = document.createElement('button');
  mobileToggle.className = 'mobile-menu-toggle btn btn--secondary';
  mobileToggle.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
      <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
    Menu
  `;
  
  mobileToggle.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 20px;
    z-index: 1001;
    display: flex;
    align-items: center;
    gap: var(--space-8);
    box-shadow: var(--shadow-lg);
    border-radius: var(--radius-full);
    padding: var(--space-12) var(--space-16);
  `;
  
  document.body.appendChild(mobileToggle);
  
  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'mobile-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
    opacity: 0;
    visibility: hidden;
    transition: all var(--duration-normal) var(--ease-standard);
  `;
  
  document.body.appendChild(overlay);
  
  let isMenuOpen = false;
  
  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
    
    if (isMenuOpen) {
      leftSidebar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 280px;
        height: 100vh;
        z-index: 1000;
        transform: translateX(0);
        display: block;
      `;
      overlay.style.opacity = '1';
      overlay.style.visibility = 'visible';
      mobileToggle.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M6 6l8 8M6 14l8-8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        Close
      `;
    } else {
      leftSidebar.style.display = 'none';
      overlay.style.opacity = '0';
      overlay.style.visibility = 'hidden';
      mobileToggle.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        Menu
      `;
    }
  }
  
  mobileToggle.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', toggleMenu);
  
  // Close menu when clicking on navigation links
  const navLinks = leftSidebar.querySelectorAll('.nav-item');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (isMenuOpen) {
        toggleMenu();
      }
    });
  });
  
  console.log('Mobile menu initialized');
}

// Handle window resize
window.addEventListener('resize', function() {
  // Reinitialize mobile functionality on resize
  if (window.innerWidth <= 768) {
    const existingToggle = document.querySelector('.mobile-menu-toggle');
    if (!existingToggle) {
      initializeMobileMenu();
    }
  } else {
    // Clean up mobile elements on larger screens
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mobileOverlay = document.querySelector('.mobile-overlay');
    
    if (mobileToggle) mobileToggle.remove();
    if (mobileOverlay) mobileOverlay.remove();
    
    // Reset sidebar styles
    const leftSidebar = document.querySelector('.left-sidebar');
    if (leftSidebar) {
      leftSidebar.style.cssText = '';
    }
  }
});

// Export functionality for debugging
window.ReactDocsApp = {
  initializeInteractiveExamples,
  initializeNavigation,
  performSearch,
  clearSearchHighlights,
  showNotification
};

console.log('React.dev Quick Start clone fully loaded!');