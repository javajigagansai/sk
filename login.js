// login.js - Luxury Authentication Script for Javaji Silks

document.addEventListener('DOMContentLoaded', () => {
  const USER_CREDENTIALS = [
    { role: "Admin", email: "admin@mail.com", password: "admin@123", name: "Rajah Javaji" },
    { role: "CRM", email: "manager@mail.com", password: "manager@123", name: "Devi Aishwarya" },
    { role: "Manager", email: "manager1@mail.com", password: "manager1@123", name: "Karthik Pillai" },
    { role: "Sales", email: "sales@mail.com", password: "sales@123", name: "Ananya Reddy" }
  ];

  const viewLogin = document.getElementById('view-login');
  const viewSignup = document.getElementById('view-signup');
  const viewLogout = document.getElementById('view-logout');

  const bgLogin = document.getElementById('auth-bg-login');
  const bgSignup = document.getElementById('auth-bg-signup');
  const bgLogout = document.getElementById('auth-bg-logout');

  const captionTitle = document.getElementById('auth-caption-title');
  const captionText = document.getElementById('auth-caption-text');
  const captionTag = document.querySelector('.auth-tag');

  const errorMsg = document.getElementById('admin-error');

  const showAuthSubView = (view, bg, tag, title, text) => {
    viewLogin?.classList.add('hidden');
    viewSignup?.classList.add('hidden');
    viewLogout?.classList.add('hidden');
    view?.classList.remove('hidden');

    bgLogin?.classList.remove('active');
    bgSignup?.classList.remove('active');
    bgLogout?.classList.remove('active');
    bg?.classList.add('active');

    if (captionTag) captionTag.innerText = tag;
    if (captionTitle) captionTitle.innerHTML = title;
    if (captionText) captionText.innerText = text;
  };

  const handleHashChange = () => {
    const hash = window.location.hash || '#login';
    if (hash === '#signup') {
      showAuthSubView(viewSignup, bgSignup, "Exclusive Membership", "Experience Luxury.<br>Join JS Silks.", "Create your account to unlock private collections, bespoke consultations, and member-only privileges.");
    } else if (hash === '#logout') {
      showAuthSubView(viewLogout, bgLogout, "Timeless Weaves", "Thank You.<br>Eternal Beauty.", "We look forward to welcoming you back to our boutique soon.");
    } else {
      showAuthSubView(viewLogin, bgLogin, "Where Tradition Weaves Elegance", "Timeless Tradition.<br>Modern Elegance.", "Discover the finest handwoven Kanchipuram silk sarees crafted with passion for generations.");
    }
  };

  window.addEventListener('hashchange', handleHashChange);
  handleHashChange(); // Initial load

  // Close / Return to Boutique
  document.getElementById('close-login-page')?.addEventListener('click', () => {
    window.location.href = 'index.html';
  });

  // Switch Sub-views click handlers (also updates hash)
  document.getElementById('switch-to-signup')?.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.hash = '#signup';
  });

  document.getElementById('switch-to-login')?.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.hash = '#login';
  });

  document.getElementById('btn-login-again')?.addEventListener('click', () => {
    window.location.hash = '#login';
  });

  document.getElementById('btn-continue-shopping')?.addEventListener('click', () => {
    window.location.href = 'index.html';
  });

  // Login Submit Handler
  document.getElementById('admin-login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('admin-email').value.trim().toLowerCase();
    const pwd = document.getElementById('admin-pwd').value.trim();

    const matchedUser = USER_CREDENTIALS.find(u => u.email.toLowerCase() === email && u.password === pwd);
    
    if (matchedUser) {
      errorMsg?.classList.add('hidden');
      sessionStorage.setItem('js_session_user', JSON.stringify(matchedUser));
      
      // Redirect back to index.html with appropriate dashboard hash
      if (matchedUser.role === 'Admin') {
        window.location.href = 'index.html#/admin/dashboard';
      } else if (matchedUser.role === 'CRM' || matchedUser.role === 'Manager') {
        window.location.href = 'index.html#/manager/dashboard';
      } else {
        window.location.href = 'index.html#/profile';
      }
    } else {
      errorMsg?.classList.remove('hidden');
    }
  });

  // Signup Submit Handler
  document.getElementById('signup-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value.trim();
    
    const customerUser = { role: "Sales", email, password: "password123", name };
    
    // Store dynamically in sessionStorage so index.html knows the session
    sessionStorage.setItem('js_session_user', JSON.stringify(customerUser));
    alert(`Registration Successful! Welcome to the family, ${name}.`);
    window.location.href = 'index.html#/profile';
  });
});
