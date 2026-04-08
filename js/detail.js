/* ============================================================
   EYRIE — detail.js  (상품 상세 페이지 전용)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 수량 & 합계 ── */
  let qty = 1;
  const UNIT_PRICE = 22000;

  function fmt(n) {
    return n.toLocaleString('ko-KR') + '원';
  }

  function updateTotal() {
    const qtyEl    = document.getElementById('qty');
    const totalEl  = document.getElementById('total');
    if (qtyEl)   qtyEl.textContent   = qty;
    if (totalEl) totalEl.textContent = fmt(UNIT_PRICE * qty);
  }

  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const d = btn.textContent.trim() === '+' ? 1 : -1;
      qty = Math.max(1, Math.min(99, qty + d));
      updateTotal();
    });
  });

  /* ── 옵션 선택 ── */
  document.querySelectorAll('.option-btns').forEach(group => {
    group.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  });

  /* ── 썸네일 교체 ── */
  const gradients = {
    'thumb-1': 'linear-gradient(145deg, #B5C9A4, #8AAA78 50%, #6A8A58)',
    'thumb-2': 'linear-gradient(145deg, #C8D5B9, #9AAB8A)',
    'thumb-3': 'linear-gradient(145deg, #D4C8A8, #A8946A)',
    'thumb-4': 'linear-gradient(145deg, #B8C4A0, #8A9E7A)',
  };

  document.querySelectorAll('.thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      // 테두리 초기화
      document.querySelectorAll('.thumb').forEach(t => {
        t.style.borderColor = 'transparent';
      });
      thumb.style.borderColor = 'var(--earth-dark)';

      // inner div의 클래스명으로 그라디언트 결정
      const inner = thumb.querySelector('.thumb-inner');
      const cls   = Array.from(inner.classList).find(c => c.startsWith('thumb-'));
      const mainImage = document.getElementById('mainImage');
      if (mainImage && cls && gradients[cls]) {
        mainImage.style.background = gradients[cls];
      }
    });
  });

  /* ── 찜 토글 ── */
  const wishBtn  = document.getElementById('wishBtn');
  const wishIcon = document.getElementById('wishIcon');
  const wishText = document.getElementById('wishText');
  let wished = false;

  if (wishBtn) {
    wishBtn.addEventListener('click', () => {
      wished = !wished;
      wishIcon.textContent = wished ? '♥' : '♡';
      wishIcon.style.color = wished ? 'var(--terracotta)' : '';
      wishText.textContent = wished ? '찜 완료' : '찜하기';
    });
  }

  /* ── 장바구니 담기 피드백 ── */
  const cartBtn = document.querySelector('.btn-cart');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      cartBtn.textContent        = '✓ 담기 완료!';
      cartBtn.style.background   = 'var(--sage)';
      setTimeout(() => {
        cartBtn.textContent      = '장바구니 담기';
        cartBtn.style.background = '';
      }, 1800);
    });
  }

  /* ── 탭 전환 ── */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById('tab-' + target);
      if (panel) panel.classList.add('active');
      document.querySelector('.detail-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

});
