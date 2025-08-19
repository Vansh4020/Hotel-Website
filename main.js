// You can expand this for interactive effects, animations, etc.
document.querySelectorAll('a').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.style.backgroundColor = '#fff9c4';
    setTimeout(() => {
      btn.style.backgroundColor = '';
    }, 200);
  });
});
