(() => {
  const dialog = document.querySelector('#original');
  if (!dialog.showModal) return;
  const sets = {
    "tuning": [
      {
        "file": "a439",
        "title": "A.439 · 1896",
        "source": "Science Museum Group · © The Board of Trustees of the Science Museum",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co5930/standard-a-tuning-fork-and-hammer",
        "license": "by-nc-sa/4.0"
      },
      {
        "file": "a440",
        "title": "A440",
        "source": "Science Museum Group · © The Board of Trustees of the Science Museum",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co8713451/a440-tuning-fork",
        "license": "by-nc-sa/4.0"
      }
    ],
    "time": [
      {
        "file": "hotaru",
        "title": "“Hotaru” · 螢",
        "source": "National Diet Library · Shōgaku shōkashū, vol. 1, no. 20",
        "url": "https://dl.ndl.go.jp/pid/992051/1/20"
      }
    ],
    "ongaku": [
      {
        "file": "todaiji-scroll",
        "title": "The eye-opening at Tōdaiji",
        "source": "Shiba Rinken · Tōdaiji Daibutsu engi, 1536 (detail) · Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Daibutsu_Engi_Emaki_(Todaiji).jpg"
      },
      {
        "file": "mondo-cover",
        "title": "Ongaku mondō · 音樂問答",
        "source": "National Archives of Japan · Ministry of Education, 1883",
        "url": "https://www.archives.go.jp/exhibition/digital/meiji/contents3_07/"
      },
      {
        "file": "mondo-question",
        "title": "“What is music?” · 音樂トハ何ヲイフ",
        "source": "National Archives of Japan · First exchange, on the left",
        "url": "https://www.archives.go.jp/exhibition/digital/meiji/contents3_07/"
      }
    ],
    "tacet": [
      {
        "file": "tacet",
        "title": "Is This What We Want?",
        "source": "Vinyl edition · View the 2025 album release",
        "url": "https://www.isthiswhatwewant.com/news"
      }
    ],
    "record": [
      {
        "file": "gates",
        "title": "Strawberry Field · Liverpool",
        "source": "Jooniur · Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Strawberry_Field_entrance.jpg",
        "license": "by-sa/4.0"
      },
      {
        "file": "record",
        "title": "Strawberry Fields Forever",
        "source": "The Beatles · Parlophone · View the original disc photograph at SORC",
        "url": "https://sorc.theshop.jp/items/137410299"
      },
      {
        "file": "imagine",
        "title": "Strawberry Fields · New York",
        "source": "Ron Cogswell · Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File%3A%27Imagine%27_Mosaic_--_Strawberry_Fields_Central_Park_New_York_%28NY%29_April_2016_%2826214909303%29.jpg",
        "license": "by/2.0"
      }
    ],
    "jazz": [
      {
        "file": "bolden",
        "title": "Buddy Bolden and his band",
        "source": "Unknown photographer · Library of Congress",
        "url": "https://blogs.loc.gov/now-see-hear/2014/11/the-elusive-buddy-bolden/"
      }
    ]
  };

  const plate = dialog.querySelector('.plate');
  const photo = plate.querySelector('img');
  const count = dialog.querySelector('.count');
  const credit = dialog.querySelector('.credit');
  const rights = dialog.querySelector('.rights');
  let current, index;

  function zoom(active) {
    plate.classList.toggle('magnify', active);
    plate.setAttribute('aria-pressed', String(active));
    plate.scrollTo(0, 0);
  }

  function show(position) {
    index = (current.length + position) % current.length;
    const item = current[index];
    count.hidden = current.length === 1;
    count.querySelector('span').textContent = (index + 1) + ' / ' + current.length;
    zoom(false);
    // The two record illustrations link out to the original photographs.
    plate.disabled = ['record', 'tacet'].includes(item.file);
    photo.src = 'images/' + item.file + '.webp';
    photo.alt = item.title;
    dialog.querySelector('h3').textContent = item.title;
    credit.textContent = item.source + ' ↗';
    credit.href = item.url;
    rights.hidden = !item.license;
    if (item.license) {
      const link = rights.querySelector('a');
      rights.querySelector('span').textContent = item.file === 'imagine'
        ? ' · ' : ' · Original and cutout · ';
      link.href = 'https://creativecommons.org/licenses/' + item.license + '/';
      link.textContent = 'CC ' + item.license.toUpperCase().replace('/', ' ');
    }
    dialog.scrollTop = 0;
  }

  document.querySelectorAll('.object').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-label', 'View image and source. ' + link.querySelector('img').alt);
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      current = sets[link.closest('article').id];
      show(0);
      dialog.showModal();
    });
  });
  count.firstElementChild.onclick = () => show(index - 1);
  count.lastElementChild.onclick = () => show(index + 1);
  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  dialog.onkeydown = event => {
    if (event.key === 'ArrowRight') show(index + 1);
    if (event.key === 'ArrowLeft') show(index - 1);
  };
  plate.onclick = () => zoom(!plate.classList.contains('magnify'));
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
})();

// Introduction: the table photograph and the four columns of Yu’s story.
(() => {
  const table = document.querySelector('#table-view');
  const book = document.querySelector('#yu-detail');
  if (!table?.showModal || !book?.showModal) return;

  document.querySelector('.our-table button').onclick = () => {
    table.querySelector('img').src = document.querySelector('.our-table img').src;
    table.showModal();
  };
  table.onclick = () => table.close();

  const sheet = book.querySelector('.yu-sheet');
  const scroll = book.querySelector('.yu-scroll');
  function magnify(active) {
    sheet.classList.toggle('large', active);
    sheet.setAttribute('aria-pressed', String(active));
    // Center the columns immediately to the right of the fold.
    scroll.scrollLeft = active ? sheet.offsetWidth * .606 - scroll.clientWidth / 2 : 0;
    scroll.scrollTop = active ? sheet.offsetHeight * .085 : 0;
  }
  sheet.onclick = () => magnify(!sheet.classList.contains('large'));
  for (const button of document.querySelectorAll('.yu button')) {
    button.onclick = () => {
      sheet.querySelector('img').src = document.querySelector('.yu-open img').src;
      book.showModal();
      magnify(false);
    };
  }
  book.onclick = event => {
    if (event.target === book) book.close();
  };
})();
