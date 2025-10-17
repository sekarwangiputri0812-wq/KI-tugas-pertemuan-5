document.addEventListener("DOMContentLoaded", function () {
  // 1. Pilih elemen yang dibutuhkan
  const tombolMenu = document.getElementById("tombol-menu");
  const navigasi = document.getElementById("menu-navigasi");

  // 2. Pasang event listener 'click' pada tombol
  tombolMenu.addEventListener("click", function () {
    // 3. Toggle kelas 'open' pada elemen navigasi
    navigasi.classList.toggle("open");
  });
});
