
(() => {
  const pages = [...document.querySelectorAll('main > .page')];
  const top = document.querySelector('.topbar-in');
  const logo = top.querySelector('.homebtn');
  logo.setAttribute('aria-label', '교복길라잡이 홈');
  logo.insertAdjacentHTML('beforeend', '<svg class="suite-logo-filter" aria-hidden="true" width="0" height="0"><filter id="uniform-muted-logo" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="table" tableValues=".118 .118 .325 .325 .325"/><feFuncG type="table" tableValues=".227 .227 .510 .510 .510"/><feFuncB type="table" tableValues=".373 .373 .706 .706 .706"/></feComponentTransfer></filter></svg>');
  logo.insertAdjacentHTML('beforeend', '<img class="suite-logo" src="design/brand-logo.webp" width="85" height="40" alt="교행e">');
  const sections = [
    ['home', '홈'],
    ['docs', '한 번에 끝내기', '공문 예시와 붙임 서식', 'M16 12h-4v18h16V12h-4 M17 10h6v5h-6z M15 20l1 1 2-2 M21 20h4 M15 25l1 1 2-2 M21 25h4'],
    ['flow', '추진 절차', '담당별 흐름과 단계별 안내', 'M15 10h10v6H15z M10 24h8v6h-8z M22 24h8v6h-8z M20 16v4 M14 24v-4h12v4'],
    ['basedata', '기초자료 입력', '공문과 서식에 쓸 학교 정보', 'M24 13H11v15h18v-8 M14 17h6 M14 21h4 M20 24l1-4 7-7 3 3-7 7z'],
    ['figures', '확인할 숫자', '상한 가격과 공고·납품 기한', 'M11 13h18v16H11z M11 18h18 M15 10v6 M25 10v6 M15 22h2m3 0h2m3 0h1 M15 25h2m3 0h2'],
    ['g2b', '나라장터 입찰', '사전공개부터 계약까지', 'M14 14l5-5 8 8-5 5z M14 14l-2 2 8 8 2-2 M23 13l2-2 4 4-2 2 M17 20l-7 7 3 3 7-7 M21 30h10'],
    ['suui', '수의계약', '추정가격 계산과 계약 절차', 'M28 21v-6l-5-5H12v20h16v-3 M23 10v5h5 M16 17h4 M16 21h5 M15 26c2-4 3-4 4-1s2 1 4 0h8'],
    ['forms', '서식 내려받기', '교복 구매 안내 서식 모음', 'M20 30h-8V10h10l5 5v4 M22 10v5h5 M15 17h4 M15 21h5 M26 22v8 M22 26l4 4 4-4'],
    ['pitfalls', '자주 하는 실수', '꼭 확인할 실수 사례', 'M18.5 11.5a1.7 1.7 0 0 1 3 0l9 15.5a1.8 1.8 0 0 1-1.6 2.7H11.1a1.8 1.8 0 0 1-1.6-2.7z M20 17v5 M20 25v.2']
  ];
  const shortcuts = [
    ['전북교행길라잡이', '행정 계산기·도구 모음', 'https://jeonbuk-gyohaeng.pages.dev/', 'portal'],
    ['본예산 길라잡이', '본예산 편성 일정·공문', 'https://lynqook-gif.github.io/budget-guide/', 'budget'],
    ['식단표 편집기', '식단표 작성·인쇄', 'https://lynqook-gif.github.io/food/', 'food'],
    ['법인회계Master', '법인 예산·결산·이사회', 'https://law.lynqook.workers.dev/', 'law'],
    ['급식췍', '급식 체크', 'https://lynqook-gif.github.io/meal-check/', 'meal-check'],
    ['재물콕', '휴대폰으로 재물조사', 'https://jaemul.lynqook.workers.dev/', 'inventory']
  ];
  const taskIcon = path =>
    '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
    '<rect width="40" height="40" rx="9" fill="#edf4fb"/>' +
    '<path fill="none" stroke="#284866" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" d="' + path + '"/></svg>';
  const shortcutIcon = icon =>
    '<img src="design/shortcuts/' + icon + '.svg" width="40" height="40" alt="">';
  const cardContent = (title, desc, iconMarkup, arrow) =>
    iconMarkup +
    '<span class="suite-card-copy"><strong>' + title + '</strong><small>' + desc + '</small></span>' +
    '<span class="suite-arrow" aria-hidden="true">' + arrow + '</span>';

  top.insertAdjacentHTML('beforeend',
    '<button type="button" class="suite-menu-toggle" aria-label="메뉴" aria-controls="suite-nav" aria-expanded="false">' +
    '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button>' +
    '<nav id="suite-nav" class="suite-nav" aria-label="주 메뉴">' +
    sections.map(([id, title]) => '<button type="button" data-go="' + id + '">' + title + '</button>').join('') +
    '</nav><a class="suite-contact" href="https://open.kakao.com/o/g4Tap2Ri" target="_blank" rel="noopener">문의·건의 ↗</a>');

  const home = document.querySelector('.homepage');
  home.innerHTML =
    '<header class="suite-hero"><h1>교행e의 교복길라잡이</h1><p>교복 학교주관구매 절차와 공문·서식을 한곳에서 확인해요.</p></header>' +
    '<section aria-label="업무 메뉴" class="suite-grid">' +
    sections.slice(1).map(([id, title, desc, icon]) => '<button type="button" class="suite-card" data-go="' + id + '">' + cardContent(title, desc, taskIcon(icon), '→') + '</button>').join('') +
    '</section><section class="suite-updates"><div class="suite-section-head"><h2>업데이트 소식</h2><button type="button" class="suite-history">전체 내역 보기 ↗</button></div>' +
    '<div class="suite-note"><time datetime="2026-12-07">2026. 12. 7.</time><div><strong>사이트를 새 모습으로 바꿨어요</strong><p>예전 화면이 보이면 Ctrl+F5</p></div></div></section>' +
    '<section class="suite-sites"><h2>교행e 사이트 바로가기</h2><div class="suite-grid">' +
    shortcuts.map(([title, desc, href, icon]) => '<a class="suite-card" href="' + href + '" target="_blank" rel="noopener">' + cardContent(title, desc, shortcutIcon(icon), '↗') + '</a>').join('') +
    '</div></section>';

  const dialog = document.createElement('dialog');
  dialog.className = 'suite-release';
  dialog.setAttribute('aria-labelledby', 'suite-release-title');
  dialog.innerHTML = '<header><h2 id="suite-release-title">업데이트 소식</h2><form method="dialog"><button type="submit" aria-label="닫기">×</button></form></header>' +
    '<div class="suite-release-body"><time datetime="2026-12-07">2026. 12. 7.</time><h3>사이트를 새 모습으로 바꿨어요</h3><p>예전 화면이 보이면 Ctrl+F5</p>' +
    '<time datetime="2026-11-16">2026. 11. 16.</time><h3>사이트 바로가기에 급식췍·재물콕 추가</h3><p>급식 체크와 휴대폰 재물조사 도구를 바로 열 수 있어요.</p>' +
    '<time datetime="2026-10-26">2026. 10. 26.</time><h3>입찰공고 붙임 한 파일로</h3><ul><li>입찰공고 붙임을 한글 파일 하나로 합침: 공고문 + 붙임 1~3 + 제안서 관련 서식 1~13(매뉴얼 [7] 전체, 33쪽)</li><li>공고문 옆 [채워서 받기] 한 번이면 붙임까지 학교명·일정·금액 등이 모두 채워짐</li><li>서식마다 맨 위에 매뉴얼과 같은 제목 줄([ 7-1 ] [붙임 1] … / [ 7-6 ] [서식 1] …)을 다시 넣음</li></ul><time datetime="2026-10-25">2026. 10. 25.</time><h3>디자인 일괄 수정</h3><ul><li>교행e 도구 5개(전북교행길라잡이·법인회계Master·본예산 길라잡이·식단표 편집기·교복길라잡이) 화면을 같은 모양으로 정리했어요.</li><li>글씨를 더 크고 또렷하게, 메뉴와 선택한 칸을 알아보기 쉽게 바꿨어요.</li><li>문의·건의는 카카오 오픈채팅으로 받아요.</li><li>기능과 입력해 둔 자료는 그대로예요.</li></ul><time datetime="2026-10-24">2026. 10. 24.</time><h3>교무·행정 버튼 고침</h3><ul><li>세부 흐름도에서 교무·행정을 누르면 업체 칸만 밝게 남던 문제를 고쳤어요. 이제 고른 담당 칸만 밝게 보여요.</li></ul><time datetime="2026-10-21">2026. 10. 21.</time><h3>붙임 서식 [채워서 받기] 34종 · 입찰 공고번호</h3><ul><li>척척따라하기 붙임 서식 34종을 기초자료(학교명·학년도·일정·금액·위원 등)로 채워 한글 파일로 받을 수 있어요. (사이트에서만)</li><li>기초자료에 &#39;입찰 공고번호&#39; 칸을 추가했어요. 입찰 공고문·참가 신청서의 &#39;공고 제○○호&#39;에 들어가요.</li><li>입찰공고 공문과 나라장터 Step 2에 7번 서식 20종(공고문·업체 제출 서식)을 붙임 파일로 바로 넣었어요.</li></ul><time datetime="2026-10-20">2026. 10. 20.</time><h3>매뉴얼(2026. 9.) 기준 점검</h3><ul><li>[척따] 붙임 파일을 새 매뉴얼 서식으로 교체</li><li>수의계약 안내 화면 추가</li><li>입찰공고 예시 견본품 기간(1개월 이상) 반영, 유찰 수의계약 근거(시행령 제26조) 수정</li></ul><time datetime="2026-10-12">2026. 10. 12.</time><h3>디자인 수정</h3><ul><li>업무 메뉴와 본문 정렬을 통일했어요.</li><li>본문과 입력 영역의 글자 크기·대비를 높였어요.</li><li>문의 안내를 한 곳으로 통합했어요.</li></ul>' +
    '</div>';
  const originalNews = document.querySelector('.news');
  if (originalNews) dialog.querySelector('.suite-release-body').append(originalNews.cloneNode(true));
  document.body.append(dialog);
  home.querySelector('.suite-history').addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  const menu = document.getElementById('suite-nav');
  const toggle = top.querySelector('.suite-menu-toggle');
  const roles = top.querySelector('.roleswitch');
  document.querySelector('main').prepend(roles);
  const setMenu = open => toggle.setAttribute('aria-expanded', String(open));
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') toggle.focus();
    setMenu(false);
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  const sync = () => {
    const id = pages.find(page => !page.hidden)?.dataset.page;
    const current = sections.some(([key]) => key === id) ? id : 'flow';
    menu.querySelectorAll('button').forEach(button => {
      if (button.dataset.go === current) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    roles.hidden = id === 'home';
  };
  const observer = new MutationObserver(sync);
  pages.forEach(page => observer.observe(page, {attributes: true, attributeFilter: ['hidden']}));
  sync();
})();


/* 2026-12-18 교행e캘박 다운로드 안내 (작은 안내 칸, 크레딧 줄 바로 위 · 인쇄 때 숨김) */
(function () {
  if (document.getElementById('calbak-dl')) return;
  var URL = 'https://github.com/lynqook-gif/gyohaenge-calbak/releases/latest/download/Gyohaenge-Calbak-Setup.exe';
  var css = '' +
    '.calbak-dl{box-sizing:border-box;display:flex;align-items:center;gap:12px;flex-wrap:wrap;width:min(100% - 32px,1110px);margin:20px auto 12px;padding:12px 16px;' +
    'border:1px solid #d3dfea;border-left:4px solid #85CED1;border-radius:10px;background:#f5f9fc;color:#1e3a5f;font-size:14px;line-height:1.5;text-align:left}' +
    '.calbak-dl *{box-sizing:border-box}' +
    '.calbak-dl-ic{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:9px;background:#1e3a5f;color:#85CED1}' +
    '.calbak-dl-ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.calbak-dl-tx{flex:1 1 260px;min-width:0}' +
    '.calbak-dl-tx b{font-weight:800;color:#1e3a5f}' +
    '.calbak-dl-tx .calbak-dl-sub{color:#4a5d73}' +
    '.calbak-dl-tx small{display:block;margin-top:2px;font-size:12.5px;color:#5b6b7d}' +
    '.calbak-dl-btn{flex:none;display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:8px;background:#1e3a5f;color:#fff !important;font-weight:700;font-size:13.5px;text-decoration:none !important;white-space:nowrap}' +
    '.calbak-dl-btn:hover,.calbak-dl-btn:focus-visible{background:#2a6c98}' +
    '.calbak-dl-btn:focus-visible{outline:2px solid #85CED1;outline-offset:2px}' +
    '@media (max-width:560px){.calbak-dl{gap:10px;padding:12px}.calbak-dl-btn{width:100%;justify-content:center}}' +
    '@media print{.calbak-dl{display:none !important}}';
  var st = document.createElement('style'); st.id = 'calbak-dl-style'; st.textContent = css;
  document.head.appendChild(st);
  var box = document.createElement('aside');
  box.id = 'calbak-dl'; box.className = 'calbak-dl no-print'; box.setAttribute('aria-label', '교행e캘박 다운로드');
  box.innerHTML =
    '<span class="calbak-dl-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg></span>' +
    '<span class="calbak-dl-tx"><b>교행e캘박 받기</b> <span class="calbak-dl-sub">— 학교 일정을 바탕화면 달력으로 (Windows 10·11, 무료)</span>' +
    '<small>처음 설치 때 \'Windows의 PC 보호\' 창이 뜨면 \'추가 정보 → 실행\'을 누르세요. 이후 업데이트는 자동입니다.</small></span>' +
    '<a class="calbak-dl-btn" href="' + URL + '" rel="noopener">⬇ 교행e캘박 다운로드</a>';
  // 놓을 자리: data-calbak-anchor가 있으면 그 앞, 없으면 '제작자:' 크레딧 줄을 감싼 바닥글 앞, 그것도 없으면 맨 아래
  var anchor = document.querySelector('[data-calbak-anchor]');
  if (!anchor) {
    var cands = document.querySelectorAll('footer, .credit, .cr, .design-author-credit, [class*="credit"], div, span');
    for (var i = cands.length - 1; i >= 0; i--) {
      var el = cands[i];
      if (el.closest('dialog,[hidden],template')) continue;
      if (/^\s*제작자\s*:/.test(el.textContent || '') && el.children.length < 6) { anchor = el.closest('footer') || el; break; }
    }
  }
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor);
  else document.body.appendChild(box);
})();
