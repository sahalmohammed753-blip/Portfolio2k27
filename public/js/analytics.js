(function initAnalytics() {
  const TOKEN_KEY = 'sahal_portfolio_visitor_token';

  function getOrCreateToken() {
    let token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      token = `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(TOKEN_KEY, token);
    }
    return token;
  }

  function updateSummaryDom(summary) {
    if (!summary) return;
    const totalEl = document.getElementById('stat-total-visits');
    const uniqueEl = document.getElementById('stat-unique-visitors');
    const todayEl = document.getElementById('stat-today-visits');
    const resumeEl = document.getElementById('stat-resume-downloads');

    if (totalEl) totalEl.textContent = String(summary.totalVisits ?? 0);
    if (uniqueEl) uniqueEl.textContent = String(summary.uniqueVisitors ?? 0);
    if (todayEl) todayEl.textContent = String(summary.todayVisits ?? 0);
    if (resumeEl) resumeEl.textContent = String(summary.resumeDownloads ?? 0);
  }

  async function recordVisit() {
    try {
      const response = await fetch('/api/analytics/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          path: window.location.pathname,
          visitorToken: getOrCreateToken(),
        }),
      });
      if (!response.ok) return;
      const payload = await response.json();
      if (payload.success && payload.summary) {
        updateSummaryDom(payload.summary);
      }
    } catch {
      // Gracefully skip if viewed without backend server
    }
  }

  document.addEventListener('DOMContentLoaded', recordVisit);
})();
