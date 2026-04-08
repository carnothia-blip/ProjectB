/* ============================================================
   EYRIE — products.js  (상품 목록 페이지 전용)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 필터 탭 ── */
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  /* ── 태그 필터 토글 ── */
  document.querySelectorAll('.tag-filter').forEach(btn => {
    btn.addEventListener('click', () => btn.classList.toggle('active'));
  });

  /* ── 뷰 토글 (그리드 ↔ 리스트) ── */
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

});
