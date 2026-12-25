// Site JavaScript olmadan da okunur; burada yalnızca menü ve örnek sekmeleri var.
{
  const dugme = document.querySelector('.menu-dugme'), menu = document.getElementById('menu');
  document.documentElement.classList.add('js');
  dugme.hidden = false;
  const ayarla = acik => { dugme.setAttribute('aria-expanded', acik); menu.classList.toggle('acik', acik); };
  dugme.addEventListener('click', () => ayarla(dugme.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('acik')) { ayarla(false); dugme.focus(); }
  });

  const liste = document.querySelector('[role=tablist]');
  if (liste) {
    const sekmeler = [...liste.children];
    const panel = s => document.getElementById(s.getAttribute('aria-controls'));
    const sec = s => sekmeler.forEach(x => {
      const bu = x === s;
      x.setAttribute('aria-selected', bu); x.tabIndex = bu ? 0 : -1; panel(x).hidden = !bu;
    });
    sekmeler.forEach(s => {
      panel(s).setAttribute('role', 'tabpanel'); panel(s).setAttribute('aria-labelledby', s.id); panel(s).tabIndex = 0;
      s.addEventListener('click', () => sec(s));
    });
    liste.addEventListener('keydown', e => {
      const i = sekmeler.indexOf(document.activeElement), n = sekmeler.length;
      const j = {ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1}[e.key];
      if (i < 0 || j === undefined) return;
      e.preventDefault(); sec(sekmeler[j]); sekmeler[j].focus();
    });
    liste.hidden = false; sec(sekmeler[0]);
  }

  // Kahramandaki kutu örnek soruları yazar; hareket istemeyenlerde ilk soru sabit kalır
  const soru = document.querySelector('.soru');
  if (soru && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const sorular = [soru.textContent, 'Bursa’da şehirleşme nasıl değişti?', 'Karapınar’da güneş santrali olur mu?', 'Eskişehir’e AVM dikeceğim, nereye koysam?'];
    let i = 0, n = sorular[0].length, sil = true;
    const adim = () => {
      n += sil ? -2 : 1; n = Math.max(0, n);
      soru.textContent = sorular[i].slice(0, n) || '\u200b';
      let bekle = sil ? 18 : 48;
      if (sil && !n) { sil = false; i = (i + 1) % sorular.length; bekle = 350; } else if (!sil && n >= sorular[i].length) { sil = true; bekle = 2600; }
      setTimeout(adim, document.hidden ? 1000 : bekle);
    };
    setTimeout(adim, 2600);
  }
}
