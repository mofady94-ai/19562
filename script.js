// script.js - تفاعلات بسيطة للنموذج والقائمة
document.addEventListener('DOMContentLoaded', function(){
  // show year
  document.getElementById('year').textContent = new Date().getFullYear();

  // responsive menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  menuToggle && menuToggle.addEventListener('click', function(){
    if(nav.style.display === 'flex') nav.style.display = 'none';
    else nav.style.display = 'flex';
  });

});

// Handle contact form submit - open WhatsApp with prefilled message
function handleFormSubmit(e){
  e.preventDefault();
  const name = encodeURIComponent(document.getElementById('name').value.trim());
  const phone = encodeURIComponent(document.getElementById('phone').value.trim());
  const msg = encodeURIComponent(document.getElementById('msg').value.trim());
  const base = 'https://wa.me/201093454849';
  const text = encodeURIComponent(`مرحبًا، اسمي: ${decodeURIComponent(name)}%0Aرقم التليفون: ${decodeURIComponent(phone)}%0Aالرسالة: ${decodeURIComponent(msg)}`);
  // Build full link (wa.me supports ?text=)
  const full = base + '?text=' + name + '%0A' + phone + '%0A' + msg;
  // Open in new tab
  window.open(full, '_blank');
  return false;
}
