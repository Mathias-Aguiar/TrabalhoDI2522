
document.addEventListener('DOMContentLoaded', () => {
  const headerTypes = Array.from(document.querySelectorAll('.header-type'));
  const headerImages = Array.from(document.querySelectorAll('.header-image'));
  const headerTexts = Array.from(document.querySelectorAll('.header-text'));
  const headerBgs = Array.from(document.querySelectorAll('.header-bg'));
  const headerColors = Array.from(document.querySelectorAll('.header-color'));
  const headerBorders = Array.from(document.querySelectorAll('.header-border'));
  const headerWidths = Array.from(document.querySelectorAll('.header-width'));
  const headerAligns = Array.from(document.querySelectorAll('.header-align'));
  const headerPreview = document.getElementById('headerPreview');

  function updateHeaderPreview() {
    headerPreview.innerHTML = '';
    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.gap = '8px';
    row.style.alignItems = 'center';

    for (let i = 0; i < 3; i++) {
      const type = headerTypes[i]?.value || 'text';
      const container = document.createElement('div');
      container.style.boxSizing = 'border-box';
      container.style.width = (headerWidths[i]?.value || 30) + '%';
      container.style.background = headerBgs[i]?.value || '#fff';
      container.style.color = headerColors[i]?.value || '#000';
      container.style.border = headerBorders[i]?.value || 'none';
      container.style.display = 'flex';
      container.style.justifyContent = headerAligns[i]?.value || 'center';
      container.style.alignItems = 'center';
      container.style.minHeight = '60px';
      container.style.overflow = 'hidden';
      container.style.padding = '6px';
      container.className = 'header-element';

      if (type === 'image' || type === 'banner') {
        const img = document.createElement('img');
        img.alt = 'imagem';
        img.style.maxWidth = '100%';
        img.style.maxHeight = '100px';
        img.style.objectFit = 'contain';
        img.src = headerImages[i]?.dataset.preview || '';
        container.appendChild(img);
      } else if (type === 'text') {
        const d = document.createElement('div');
        d.textContent = headerTexts[i]?.value || '';
        d.style.wordBreak = 'break-word';
        container.appendChild(d);
      } else if (type === 'form') {
        const f = document.createElement('form');
        const inp = document.createElement('input');
        inp.placeholder = 'buscar...';
        inp.style.padding = '6px';
        inp.style.border = '1px solid #ccc';
        f.appendChild(inp);
        container.appendChild(f);
      }

      row.appendChild(container);
    }

    headerPreview.appendChild(row);
  }

  headerTypes.forEach(sel => {
    sel.addEventListener('change', (e) => {
      const i = Number(e.target.dataset.index);
      const isText = e.target.value === 'text';
      const textControls = document.querySelector(`.header-text-controls[data-index="${i}"]`);
      const imgControls = document.querySelector(`.header-image-controls[data-index="${i}"]`);
      if (textControls) textControls.classList.toggle('d-none', !isText);
      if (imgControls) imgControls.classList.toggle('d-none', isText);

      const typesNow = headerTypes.map(h => h.value);
      if (!typesNow.includes('image')) {
        headerTypes[0].value = 'image';
        document.querySelector(`.header-text-controls[data-index="0"]`)?.classList.add('d-none');
        document.querySelector(`.header-image-controls[data-index="0"]`)?.classList.remove('d-none');
      }
      if (!typesNow.includes('text')) {
        if (headerTypes[1]) {
          headerTypes[1].value = 'text';
          document.querySelector(`.header-text-controls[data-index="1"]`)?.classList.remove('d-none');
          document.querySelector(`.header-image-controls[data-index="1"]`)?.classList.add('d-none');
        } else {
          headerTypes[0].value = 'text';
          document.querySelector(`.header-text-controls[data-index="0"]`)?.classList.remove('d-none');
          document.querySelector(`.header-image-controls[data-index="0"]`)?.classList.add('d-none');
        }
      }

      updateHeaderPreview();
    });
  });

  headerImages.forEach(inp => {
    inp.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) {
        delete e.target.dataset.preview;
        updateHeaderPreview();
        return;
      }
      const r = new FileReader();
      r.onload = () => {
        e.target.dataset.preview = r.result;
        updateHeaderPreview();
      };
      r.readAsDataURL(file);
    });
  });

  [...headerTexts, ...headerBgs, ...headerColors, ...headerBorders, ...headerWidths, ...headerAligns].forEach(el => {
    if (!el) return;
    el.addEventListener('input', updateHeaderPreview);
    el.addEventListener('change', updateHeaderPreview);
  });

  updateHeaderPreview();

  const footerText = document.getElementById('footerText');
  const footerSize = document.getElementById('footerSize');
  const footerColor = document.getElementById('footerColor');
  const footerBg = document.getElementById('footerBg');
  const footerAlign = document.getElementById('footerAlign');
  const footerPreview = document.getElementById('footerPreview');

  function updateFooterPreview() {
    footerPreview.textContent = footerText.value;
    footerPreview.style.fontSize = (footerSize.value || 14) + 'px';
    footerPreview.style.color = footerColor.value || '#000';
    footerPreview.style.background = footerBg.value || 'transparent';
    footerPreview.style.textAlign = footerAlign.value || 'center';
    footerPreview.style.padding = '6px';
  }
  [footerText, footerSize, footerColor, footerBg, footerAlign].forEach(el => {
    if (!el) return;
    el.addEventListener('input', updateFooterPreview);
    el.addEventListener('change', updateFooterPreview);
  });
  updateFooterPreview();

  const newsForm = document.getElementById('newsForm');
  const imageFile = document.getElementById('imageFile');
  const titulo = document.getElementById('titulo');
  const texto = document.getElementById('texto');
  const bgColor = document.getElementById('bgColor');
  const textColor = document.getElementById('textColor');
  const borda = document.getElementById('borda');
  const margem = document.getElementById('margem');
  const cardsList = document.getElementById('cardsList');

  newsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const file = imageFile.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const card = document.createElement('div');
      card.className = 'card-preview';
      card.style.background = bgColor.value || '#fff';
      card.style.color = textColor.value || '#000';
      card.style.border = borda.value || '1px solid #000';
      card.style.margin = `${margem.value || 10}px 0`;
      const img = document.createElement('img');
      img.src = reader.result || '';
      img.alt = 'imagem';
      img.style.maxWidth = '100%';
      img.style.display = 'block';
      img.style.marginBottom = '8px';
      const h = document.createElement('h5');
      h.textContent = titulo.value;
      const p = document.createElement('p');
      p.textContent = texto.value;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'btn btn-sm btn-outline-danger mt-2';
      rm.textContent = 'Remover';
      rm.addEventListener('click', () => card.remove());
      card.appendChild(img);
      card.appendChild(h);
      card.appendChild(p);
      card.appendChild(rm);
      cardsList.appendChild(card);
      newsForm.reset();
    };
    if (file) reader.readAsDataURL(file);
  });

  const saveBtn = document.getElementById('saveHtml');
  const loadBtn = document.getElementById('loadHtml');
  const clearBtn = document.getElementById('clearStorage');
  const storedHtmlArea = document.getElementById('storedHtml');

  function buildFullHtml() {
    const codigoDiv = `<div id="codigoDaDIV">\n${document.getElementById('pagePreview').innerHTML}\n</div>`;
    const full = [
      '<!DOCTYPE html>',
      '<html lang="pt-br">',
      '<head>',
      '<meta charset="UTF-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
      '<title>Título da Página</title>',
      '</head>',
      '<body>',
      codigoDiv,
      '</body>',
      '</html>'
    ].join('\n');
    return full;
  }

  saveBtn.addEventListener('click', () => {
    const fullHtml = buildFullHtml();
    try {
      localStorage.setItem('savedPageHtml', fullHtml);
      storedHtmlArea.value = fullHtml;
      saveBtn.textContent = 'Salvo ✓';
      setTimeout(() => { saveBtn.textContent = 'Salvar HTML no localStorage'; }, 1200);
    } catch (err) {
      saveBtn.textContent = 'Erro ao salvar';
      setTimeout(() => { saveBtn.textContent = 'Salvar HTML no localStorage'; }, 1500);
    }
  });

  loadBtn.addEventListener('click', () => {
    const stored = localStorage.getItem('savedPageHtml');
    if (stored) {
      storedHtmlArea.value = stored;
    } else {
      storedHtmlArea.value = '';
      storedHtmlArea.placeholder = 'Nenhum código salvo';
      loadBtn.textContent = 'Nenhum código';
      setTimeout(() => { loadBtn.textContent = 'Carregar HTML'; }, 1200);
    }
  });

  clearBtn.addEventListener('click', () => {
    localStorage.removeItem('savedPageHtml');
    storedHtmlArea.value = '';
    clearBtn.textContent = 'Limpo ✓';
    setTimeout(() => { clearBtn.textContent = 'Limpar localStorage'; }, 1200);
  });

  const existing = localStorage.getItem('savedPageHtml');
  if (existing) storedHtmlArea.value = existing;

});