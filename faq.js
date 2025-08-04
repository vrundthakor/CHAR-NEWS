const question = document.querySelectorAll(".faq-container h3");
question.forEach((q) => {
  q.addEventListener('click', () => {
    const ans = q.nextElementSibling;
    if (ans.style.display === 'block') {
      ans.style.display = 'none';
    } else {
      ans.style.display = 'block';
    }
  });
});
