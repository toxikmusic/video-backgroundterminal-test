
// Multitouch handler for MPC buttons
document.addEventListener('DOMContentLoaded', function() {
  // Get all the button elements
  const buttons = document.querySelectorAll('.btn');
  
  // Add touch event listeners
  buttons.forEach((button, index) => {
    // Prevent default behavior for touch events
    button.addEventListener('touchstart', function(e) {
      e.preventDefault();
      // Play the corresponding audio
      playFunction('audio' + (index + 1));
      // Add visual feedback
      this.classList.add('active');
    }, false);
    
    button.addEventListener('touchend', function(e) {
      e.preventDefault();
      // Remove visual feedback
      this.classList.remove('active');
    }, false);
    
    button.addEventListener('touchcancel', function(e) {
      e.preventDefault();
      this.classList.remove('active');
    }, false);
  });
});
