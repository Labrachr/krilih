document.addEventListener('DOMContentLoaded', () => {
  const mainImage = document.querySelector('.gallery > img');
  const thumbnails = document.querySelectorAll('.thumbs img');

  thumbnails.forEach(img => {
    img.addEventListener('click', () => {
      if (mainImage) mainImage.src = img.src;
    });
  });

  document.querySelectorAll('.actions button').forEach(button => {
    button.addEventListener('click', () => {
      alert('Fonction à connecter au backend : ' + button.textContent);
    });
  });
});
