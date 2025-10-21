
document.addEventListener("DOMContentLoaded", function(){
  // Simple fade-in animation for cards
  const cards = document.querySelectorAll('.card');
  cards.forEach((c, i) => {
    c.style.opacity = 0;
    c.style.transform = 'translateY(12px)';
    setTimeout(()=> {
      c.style.transition = 'opacity .5s ease, transform .5s ease';
      c.style.opacity = 1;
      c.style.transform = 'translateY(0)';
    }, 80*i);
  });

  // WhatsApp quick message (adds product name if provided)
  window.openWhatsApp = function(product){
    const num = "254708895688";
    const base = "https://wa.me/" + num + "?text=";
    const msg = product ? encodeURIComponent("Hello, I want to order: " + product + " from Shatuma Enterprises. Please assist with price and payment via M-Pesa.") : encodeURIComponent("Hello, I want to place an order from Shatuma Enterprises. Please advise.");
    window.open(base + msg, "_blank");
  }
});
