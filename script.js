document.addEventListener("DOMContentLoaded", () => {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach(question => {
    question.addEventListener("click", () => {
      const parent = question.parentElement;
      const reponse = parent.querySelector(".faq-reponse");
      const icon = question.querySelector(".icon");

      parent.classList.toggle("active");

      if (parent.classList.contains("active")) {
        reponse.style.maxHeight = reponse.scrollHeight + "px";
        reponse.classList.add("open");
        icon.textContent = "–";
      } else {
        reponse.style.maxHeight = null;
        reponse.classList.remove("open");
        icon.textContent = "+";
      }
    });
  });
});


// Sélecteur de langue
const btn_langue = document.querySelector('.btn-langue');
const menu_langue = document.querySelector('.menu-langue');

if (btn_langue && menu_langue) {
  btn_langue.addEventListener('click', (e) => {
    e.stopPropagation();
    menu_langue.classList.toggle('show');
  });

  // Fermer le dropdown quand on clique ailleurs
  document.addEventListener('click', () => {
    menu_langue.classList.remove('show');
  });

  // Empêcher la fermeture quand on clique dans le dropdown
  menu_langue.addEventListener('click', (e) => {
    e.stopPropagation();
  });
}