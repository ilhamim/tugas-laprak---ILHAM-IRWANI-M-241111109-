// Simple fade-in animation for sections
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('section').forEach(function(section, i) {
    section.style.opacity = 0;
    setTimeout(function() {
      section.style.transition = 'opacity 1s';
      section.style.opacity = 1;
    }, 300 + i * 200);
  });

  // Contact form validation
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      var name = contactForm.name.value.trim();
      var email = contactForm.email.value.trim();
      var message = contactForm.message.value.trim();
      if (!name || !email || !message) {
        alert('Please fill in all fields.');
        e.preventDefault();
        return false;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        alert('Please enter a valid email address.');
        e.preventDefault();
        return false;
      }
      alert('Thank you for your message!');
    });
  }
});
