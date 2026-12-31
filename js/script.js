// Ana sayfada iki fotoğraf arasında geçiş yapar.
function fotografDegistir(dugme) {
  const ilk = document.getElementById("ilk");
  const ikinci = document.getElementById("ikinci");

  ilk.hidden = !ilk.hidden;
  ikinci.hidden = !ikinci.hidden;

  if (ilk.hidden) {
    dugme.textContent = "İlk fotoğraf";
  } else {
    dugme.textContent = "İkinci fotoğraf";
  }
}

const pencere = document.getElementById("pencere");
if (pencere) {
  pencere.onclick = function (olay) {
    if (olay.target == pencere) {
      pencere.close();
    }
  };
}

// Örnek form yalnızca ekranda mesaj gösterir.
const mesajFormu = document.getElementById("mesajFormu");
if (mesajFormu) {
  const konu = document.getElementById("konu");
  const mesaj = document.getElementById("mesaj");
  const durum = document.getElementById("durum");

  mesajFormu.onsubmit = function (olay) {
    olay.preventDefault();

    if (konu.value.trim() == "" && mesaj.value.trim() == "") {
      durum.textContent = "Gönderilemedi. Konu ve mesaj alanları eksik.";
      konu.focus();
    } else if (konu.value.trim() == "") {
      durum.textContent = "Gönderilemedi. Konu alanı eksik.";
      konu.focus();
    } else if (mesaj.value.trim() == "") {
      durum.textContent = "Gönderilemedi. Mesaj alanı eksik.";
      mesaj.focus();
    } else {
      durum.textContent = "Deneme gönderimi başarılı. Form eksiksiz dolduruldu.";
    }
  };

  mesajFormu.oninput = function () {
    durum.textContent = "";
  };
}
