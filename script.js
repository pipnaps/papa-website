(async () => {
  try {
    const res = await fetch('data.json');
    const data = await res.json();

    // --- Site header ---
    const title = document.getElementById('site-title');
    const subtitle = document.getElementById('site-subtitle');
    const c = data['Cài đặt'] || {};
    if (title && c.site_title) title.textContent = c.site_title;
    if (subtitle && c.site_subtitle) subtitle.textContent = c.site_subtitle;

    // --- Donations (trang chủ) ---
    const d = data['Dâng cúng'] || {};
    const dl = document.getElementById('donation-details');
    const note = document.getElementById('donation-note');
    const labels = {
      ngân_hàng: 'Ngân hàng / Bank',
      chủ_tài_khoản: 'Chủ tài khoản / Kontoinhaber',
      iban: 'IBAN',
      bic: 'BIC',
      mục_đích: 'Mục đích / Verwendungszweck',
    };
    if (dl) {
      dl.innerHTML = '';
      for (const [key, label] of Object.entries(labels)) {
        if (d[key]) dl.innerHTML += `<dt>${label}</dt><dd>${d[key]}</dd>`;
      }
    }
    if (note && d.lời_cảm_ơn) {
      note.innerHTML = `<strong>&#x271D; Trân trọng cảm ơn</strong> — ${d.lời_cảm_ơn}`;
    }

    // --- Newsletter ---
    const n = data['Tin Mừng'] || {};
    const img = document.getElementById('newsletter-img');
    const caption = document.getElementById('newsletter-caption');
    if (img && n.ảnh) img.src = n.ảnh;
    if (caption && n.chú_thích) caption.textContent = n.chú_thích;

    // --- Impressum ---
    const im = data['Impressum'] || [];
    if (im.length) {
      // Build VI section
      const viFields = { tên: 'Giáo xứ', địa_chỉ: 'Địa chỉ', đại_diện: 'Đại diện', điện_thoại: 'Điện thoại', email: 'Email' };
      const viBlock = document.getElementById('impressum-vi');
      if (viBlock) {
        viBlock.innerHTML = `<h3><span class="lang-label">VI</span> Thông tin pháp lý</h3>` +
          im.filter(i => viFields[i.field]).map(i =>
            `<p><span class="label">${viFields[i.field]}</span> ${Array.isArray(i.value) ? i.value[1] || i.value[0] : i.value}</p>`
          ).join('');
      }

      // Build DE section
      const deFields = { tên: 'Name', địa_chỉ: 'Adresse', đại_diện: 'Vertreten durch', điện_thoại: 'Telefon', email: 'E-Mail' };
      const deBlock = document.getElementById('impressum-de');
      if (deBlock) {
        deBlock.innerHTML = `<h3><span class="lang-label">DE</span> Angaben gemäß § 5 TMG</h3>` +
          im.filter(i => deFields[i.field]).map(i =>
            `<p><span class="label">${deFields[i.field]}</span> ${Array.isArray(i.value) ? i.value[0] : i.value}</p>`
          ).join('');
      }
    }

  } catch (e) {
    console.log('data.json not loaded — using static content');
  }
})();
