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
}
