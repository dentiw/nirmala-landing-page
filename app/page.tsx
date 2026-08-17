const features = [
  { icon: "✦", title: "Murni dari Alam", text: "Dipilih dari sumber pegunungan yang terlindungi." },
  { icon: "◌", title: "Beragam Ukuran", text: "Praktis untuk setiap aktivitas dan kebutuhan." },
  { icon: "♢", title: "Terjaga Kualitasnya", text: "Melalui proses filtrasi dan uji mutu berlapis." },
  { icon: "✓", title: "Ramah Lingkungan", text: "Kemasan ringan yang dapat didaur ulang." },
];

const awards = [
  ["01", "Top Brand", "2022–2025"],
  ["02", "Indonesia Best Brand", "2023–2025"],
  ["03", "Green Product Award", "2024"],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Nirmala Beranda">
          <span className="brand-mark">N</span><span>NIRMALA</span>
        </a>
        <nav aria-label="Navigasi utama">
          <a href="#home">Beranda</a><a href="#story">Cerita Kami</a><a href="#quality">Kualitas</a><a href="#contact">Kontak</a>
        </nav>
        <a className="header-cta" href="#shop">Beli Sekarang <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">KEBAIKAN ALAM, UNTUK SETIAP HARI</p>
          <h1>Jernih yang<br /><em>menghidupkan.</em></h1>
          <p className="hero-lead">Air mineral murni dari mata air pegunungan Indonesia. Kesegaran alami untuk menemani setiap langkahmu.</p>
          <a className="primary-btn" href="#story">Kenali Nirmala <span>→</span></a>
        </div>
        <div className="hero-visual" role="img" aria-label="Botol air mineral Nirmala di tepi danau pegunungan">
          <div className="sun" /><div className="mountain m1" /><div className="mountain m2" />
          <div className="bottle"><div className="cap" /><div className="label"><b>NIRMALA</b><small>MINERAL WATER</small><i>murni dari alam</i></div></div>
          <span className="float-note note-one">100%<small>MINERAL ALAMI</small></span>
          <span className="float-note note-two">pH 7.8<small>SEIMBANG</small></span>
        </div>
        <div className="hero-foot"><span>01</span><span className="line" /><p>Setiap tetes membawa<br />cerita dari alam.</p></div>
      </section>

      <section className="features" id="quality">
        <div className="section-intro"><p className="eyebrow">MENGAPA NIRMALA</p><h2>Kebaikan dalam<br /><em>setiap tegukan.</em></h2></div>
        <div className="feature-grid">{features.map((item, index) => <article key={item.title}><span className="feature-no">0{index + 1}</span><span className="feature-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>

      <section className="story" id="story">
        <div className="story-photo"><div className="water-rings" /><p>±1.200m<small>DI ATAS PERMUKAAN LAUT</small></p></div>
        <div className="story-copy"><p className="eyebrow">CERITA DARI SUMBER</p><h2>Dimulai dari<br /><em>tempat yang murni.</em></h2><p>Jauh di ketinggian pegunungan, air hujan tersaring perlahan melewati lapisan batuan vulkanik. Perjalanan alami inilah yang memberi Nirmala mineral seimbang dan rasa yang lembut.</p><a href="#shop">Jelajahi perjalanan kami <span>↗</span></a></div>
      </section>

      <section className="awards">
        <div className="award-title"><p className="eyebrow">PENGHARGAAN</p><h2>Diakui karena<br /><em>konsistensi.</em></h2></div>
        <div className="award-list">{awards.map(([no,title,year]) => <article key={title}><span>{no}</span><div className="medal">✦</div><h3>{title}</h3><p>{year}</p></article>)}</div>
      </section>

      <section className="shop" id="shop"><p className="eyebrow">TERSEDIA DI</p><h2>Temukan kesegaran<br /><em>di dekatmu.</em></h2><div className="shops"><a href="#">tokopedia</a><a href="#">blibli</a><a href="#">Shopee</a><a href="#">Lazada</a><a href="#">Alfamart</a></div></section>

      <footer id="contact"><div className="footer-brand"><div className="brand"><span className="brand-mark">N</span><span>NIRMALA</span></div><p>Air mineral pilihan dari alam Indonesia.<br />Jernih, seimbang, dan penuh kebaikan.</p></div><div><b>Produk</b><a href="#">Natural 330 ml</a><a href="#">Natural 600 ml</a><a href="#">Natural 1.500 ml</a></div><div><b>Perusahaan</b><a href="#story">Tentang Kami</a><a href="#quality">Kualitas</a><a href="#">Karier</a></div><div><b>Terhubung</b><a href="#">Instagram</a><a href="#">TikTok</a><a href="#">YouTube</a></div><p className="copyright">© 2026 Nirmala Indonesia. Dibuat dengan menghargai alam.</p></footer>
    </main>
  );
}
