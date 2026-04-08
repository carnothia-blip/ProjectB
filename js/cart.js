/* ============================================================
   EYRIE — cart.js  (장바구니 페이지 전용)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const FREE_SHIP = 50000;

  /* ── 상품 데이터 (id: { qty, unit }) ── */
  const items = {
    item1: { qty: 1, unit: 22000 },
    item2: { qty: 1, unit: 27000 },
    item3: { qty: 1, unit: 17700 },
  };

  function fmt(n) {
    return n.toLocaleString('ko-KR') + '원';
  }

  /* ── 합계 재계산 ── */
  function recalc() {
    let subtotal = 0;
    for (const [id, d] of Object.entries(items)) {
      if (document.getElementById(id)) {
        subtotal += d.qty * d.unit;
      }
    }

    const remain   = Math.max(0, FREE_SHIP - subtotal);
    const pct      = Math.min(100, (subtotal / FREE_SHIP) * 100);
    const shipping = remain === 0 ? 0 : 3000;
    const total    = Math.max(0, subtotal - 20000 + shipping);

    /* 요약 패널 */
    const subtotalEl  = document.getElementById('subtotalDisplay');
    const shippingEl  = document.getElementById('shippingDisplay');
    const totalEl     = document.getElementById('totalDisplay');
    if (subtotalEl) subtotalEl.textContent  = fmt(subtotal);
    if (shippingEl) {
      shippingEl.textContent = remain === 0 ? '무료' : fmt(3000);
      shippingEl.className   = 'summary-val' + (remain === 0 ? ' free' : '');
    }
    if (totalEl) totalEl.textContent = fmt(total);

    /* 무료배송 프로그레스 */
    const fillEl = document.getElementById('progressFill');
    const msgEl  = document.getElementById('shippingMsg');
    if (fillEl) fillEl.style.width = pct + '%';
    if (msgEl) {
      msgEl.innerHTML = remain === 0
        ? '<span class="free">🎉 무료배송 달성!</span>'
        : `<strong>${fmt(remain)}</strong> 더 담으면 <span class="free">무료배송</span>!`;
    }

    /* 상품 수 */
    const countEl = document.getElementById('itemCount');
    if (countEl) {
      countEl.textContent = Object.keys(items).filter(id => document.getElementById(id)).length;
    }
  }

  /* ── 수량 변경 ── */
  document.querySelectorAll('.cart-item').forEach(item => {
    const id = item.id;

    item.querySelectorAll('.item-qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const d        = btn.textContent.trim() === '+' ? 1 : -1;
        const data     = items[id];
        if (!data) return;
        data.qty       = Math.max(1, Math.min(99, data.qty + d));
        const qtyEl    = item.querySelector('.item-qty-val');
        const priceEl  = item.querySelector('.item-price-now');
        if (qtyEl)   qtyEl.textContent   = data.qty;
        if (priceEl) priceEl.textContent = fmt(data.qty * data.unit);
        recalc();
      });
    });
  });

  /* ── 항목 삭제 ── */
  document.querySelectorAll('.item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.cart-item');
      if (!item) return;
      item.classList.add('removing');
      setTimeout(() => {
        delete items[item.id];
        item.remove();
        recalc();
      }, 300);
    });
  });

  /* ── 체크박스 개별 ── */
  document.querySelectorAll('.cart-item .custom-check').forEach(check => {
    check.addEventListener('click', () => {
      check.classList.toggle('checked');
      check.textContent = check.classList.contains('checked') ? '✓' : '';
      syncAllCheck();
    });
  });

  /* ── 전체 선택 ── */
  const allCheck = document.getElementById('allCheck');
  if (allCheck) {
    allCheck.addEventListener('click', () => {
      const isChecked = allCheck.classList.contains('checked');
      allCheck.classList.toggle('checked', !isChecked);
      allCheck.textContent = isChecked ? '' : '✓';

      document.querySelectorAll('.cart-item .custom-check').forEach(c => {
        c.classList.toggle('checked', !isChecked);
        c.textContent = isChecked ? '' : '✓';
      });
    });
  }

  function syncAllCheck() {
    const all     = document.querySelectorAll('.cart-item .custom-check');
    const checked = document.querySelectorAll('.cart-item .custom-check.checked');
    if (!allCheck) return;
    const isAll = all.length === checked.length;
    allCheck.classList.toggle('checked', isAll);
    allCheck.textContent = isAll ? '✓' : '';
  }

  /* ── 선택 삭제 ── */
  const deleteBtn = document.querySelector('.delete-selected');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', () => {
      document.querySelectorAll('.cart-item').forEach(item => {
        const check = item.querySelector('.custom-check');
        if (check?.classList.contains('checked')) {
          item.classList.add('removing');
          setTimeout(() => {
            delete items[item.id];
            item.remove();
            recalc();
          }, 300);
        }
      });
    });
  }

  /* ── 추천 상품 담기 피드백 ── */
  document.querySelectorAll('.rec-add').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      btn.textContent           = '✓';
      btn.style.background      = 'var(--sage)';
      btn.style.borderColor     = 'var(--sage)';
      btn.style.color           = '#fff';
      setTimeout(() => {
        btn.textContent         = '+';
        btn.style.background    = '';
        btn.style.borderColor   = '';
        btn.style.color         = '';
      }, 1500);
    });
  });

  /* ── 초기 계산 ── */
  recalc();

});
