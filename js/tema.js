const sayfa = document.documentElement;
sayfa.dataset.tema = localStorage.getItem("pruvaTheme") || "light";

function temaDegistir() {
  if (sayfa.dataset.tema == "light") {
    sayfa.dataset.tema = "dark";
  } else {
    sayfa.dataset.tema = "light";
  }
  localStorage.setItem("pruvaTheme", sayfa.dataset.tema);
}
