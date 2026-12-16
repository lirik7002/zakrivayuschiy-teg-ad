const saveButton = document.querySelector('.save-button');
const dialog = document.querySelector('.dialog');

saveButton.addEventListener('click', () => dialog.showModal());

// Закрытие по клику на подложку (за пределами окна)
dialog.addEventListener('click', (evt) => {
  const rect = dialog.getBoundingClientRect();
  const isInside =
    evt.clientX >= rect.left &&
    evt.clientX <= rect.right &&
    evt.clientY >= rect.top &&
    evt.clientY <= rect.bottom;

  if (!isInside) {
    dialog.close();
  }
});
