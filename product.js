/* One product's overview page: product.html?p=books. Words and pictures come from product-data.js. */
(function () {
  const k = askedFor('p') || KEYS[0], a = INFO[k], d = PD[k], $ = id => document.getElementById(id);
  const name = k === 'books' ? 'Scutoid Books' : a.label, after = KEYS[(KEYS.indexOf(k) + 1) % KEYS.length];
  document.title = name + ' @ Scutoid AI Labs';
  document.querySelector('meta[name=description]').content = d.overview;
  $('ppLogo').src = a.logo; $('ppName').textContent = name; $('ppTag').textContent = d.tag; $('ppLead').textContent = d.overview;
  $('ppBadge').textContent = k === 'books' ? 'First release' : 'In development';
  $('ppPic').className = 'pcard pc-' + k; $('ppPic').innerHTML = '<div class="pc-pic">' + PIC[k] + '</div>';
  $('ppApp').href = 'products.html?app=' + k + '#see-app';
  $('ppNav').innerHTML = KEYS.map(x => `<a href="product.html?p=${x}"${x === k ? ' aria-current="page"' : ''}>${INFO[x].label}</a>`).join('');
  $('ppBody').innerHTML = `
    ${d.points ? `<section id="overview"><h2>What it covers</h2><ul class="ticks pp-ticks">${d.points.map(x => `<li>${x}</li>`).join('')}</ul></section>` : ''}
    <section id="uses"><h2>Business uses</h2><div class="grid3">${d.uses.map(([t, x]) => `<article class="card pad"><h3>${t}</h3><p>${x}</p></article>`).join('')}</div></section>
    <section id="faq"><h2>FAQs</h2>${d.faqs.map(([q, x]) => `<details class="faq"><summary>${q}</summary><p>${x}</p></details>`).join('')}</section>
    <nav class="pp-next" aria-label="More products"><a class="inline" href="products.html#products">All products</a><a class="btn btn-t2" href="product.html?p=${after}">Next: ${INFO[after].label}</a></nav>`;
  const on = $('ppNav').querySelector('[aria-current]'); $('ppNav').scrollLeft = on.offsetLeft - $('ppNav').clientWidth / 3;
})();
