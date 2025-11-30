const envelope = document.getElementById('envelope');
const message = document.getElementById('message');

// klik amplop untuk buka/tutup
envelope.addEventListener('click', () => {
  const isOpen = envelope.classList.toggle('open');

  // tunggu sedikit agar animasi flap terjadi dulu, lalu tunjukkan pesan
  if(isOpen){
    // ketika membuka: tampilkan pesan setelah animasi flap/heart sedikit jalan
    setTimeout(() => {
      message.classList.remove('hidden');
    }, 420); // nilai disesuaikan dengan durasi CSS agar sinkron
  } else {
    // ketika ditutup: sembunyikan pesan langsung (atau beri delay jika mau)
    message.classList.add('hidden');
  }
});