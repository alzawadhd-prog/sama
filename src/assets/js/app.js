import '@salla.sa/twilight';
salla.onReady(() => {
  document.querySelectorAll('[data-menu-toggle]').forEach(btn =>
    btn.addEventListener('click', () => document.getElementById('mobile-menu').classList.toggle('hidden')));
  salla.event.cart.onItemAdded(() => salla.notify.success('تمت إضافة الفستان إلى السلة'));
});
