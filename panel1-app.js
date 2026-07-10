// ================= PANEL 1: ADMIN MANAGEMENT PANEL JS =================
document.addEventListener('DOMContentLoaded', () => {

  // ---- Sidebar Collapse Toggle ----
  const sidebar = document.getElementById('sidebar');
  const collapseBtn = document.getElementById('sidebarCollapseBtn');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  
  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
    });
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('mobile-open');
    });
  }

  // ---- Sidebar Menu Navigation ----
  const menuItems = document.querySelectorAll('.menu-item[data-view]');
  const tabViews = document.querySelectorAll('.tab-view');

  function switchView(viewId) {
    // Remove active from all menu items
    document.querySelectorAll('.menu-item').forEach(mi => mi.classList.remove('active'));
    
    // Hide all views
    tabViews.forEach(tv => tv.classList.remove('active'));
    
    // Activate clicked item
    const targetItem = document.querySelector(`.menu-item[data-view="${viewId}"]`);
    if (targetItem) targetItem.classList.add('active');
    
    // Show target view
    const targetView = document.getElementById(viewId);
    if (targetView) targetView.classList.add('active');

    // Close mobile sidebar
    sidebar.classList.remove('mobile-open');
  }

  menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const viewId = item.getAttribute('data-view');
      switchView(viewId);
    });
  });

  // ---- Collapsible Menu Groups ----
  const groupHeaders = document.querySelectorAll('.menu-group-header');
  groupHeaders.forEach(header => {
    header.addEventListener('click', () => {
      header.classList.toggle('collapsed');
      const submenu = header.nextElementSibling;
      if (submenu && submenu.classList.contains('submenu-list')) {
        submenu.classList.toggle('open');
      }
    });
  });

  // ---- Quick Actions Navigation ----
  document.querySelectorAll('.quick-action-tile[data-view]').forEach(tile => {
    tile.addEventListener('click', () => {
      const viewId = tile.getAttribute('data-view');
      switchView(viewId);
    });
  });

  // ---- Primary Buttons Navigation ----
  document.querySelectorAll('.primary-btn[data-view]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const viewId = btn.getAttribute('data-view');
      switchView(viewId);
    });
  });

  // ---- Global Search ----
  const globalSearch = document.getElementById('globalSearch');
  if (globalSearch) {
    globalSearch.addEventListener('input', () => {
      const query = globalSearch.value.toLowerCase().trim();
      // Search active table if exists
      const activeView = document.querySelector('.tab-view.active');
      if (activeView) {
        const rows = activeView.querySelectorAll('.data-table tbody tr');
        rows.forEach(row => {
          const text = row.textContent.toLowerCase();
          row.style.display = text.includes(query) ? '' : 'none';
        });
      }
    });
  }

  // ---- Table Search Inputs ----
  document.querySelectorAll('.table-search').forEach(input => {
    input.addEventListener('input', () => {
      const query = input.value.toLowerCase().trim();
      const card = input.closest('.section-card');
      if (card) {
        const rows = card.querySelectorAll('.data-table tbody tr');
        rows.forEach(row => {
          const text = row.textContent.toLowerCase();
          row.style.display = text.includes(query) ? '' : 'none';
        });
      }
    });
  });

  // ---- Status Filter Selects ----
  document.querySelectorAll('.filter-select').forEach(select => {
    select.addEventListener('change', () => {
      const value = select.value.toLowerCase();
      const card = select.closest('.section-card') || select.closest('.tab-view');
      if (card) {
        const rows = card.querySelectorAll('.data-table tbody tr');
        rows.forEach(row => {
          if (value === 'all') {
            row.style.display = '';
          } else {
            const badges = row.querySelectorAll('.status-badge, .type-badge');
            let match = false;
            badges.forEach(b => {
              if (b.textContent.toLowerCase().includes(value)) match = true;
            });
            row.style.display = match ? '' : 'none';
          }
        });
      }
    });
  });

  // ---- Form Submissions (Prevent & Show Toast) ----
  document.querySelectorAll('.admin-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Action completed successfully!', 'success');
      form.reset();
    });
  });

  // ---- Action Button Handlers ----
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('approve-btn')) {
      const row = e.target.closest('tr');
      if (row) {
        const statusBadge = row.querySelector('.status-badge');
        if (statusBadge) {
          statusBadge.textContent = 'Approved';
          statusBadge.className = 'status-badge approved';
        }
        e.target.textContent = 'Done';
        e.target.disabled = true;
        e.target.style.opacity = '0.5';
        showToast('Request approved successfully!', 'success');
      }
    }

    if (e.target.classList.contains('reject-btn')) {
      const row = e.target.closest('tr');
      if (row) {
        const statusBadge = row.querySelector('.status-badge');
        if (statusBadge) {
          statusBadge.textContent = 'Rejected';
          statusBadge.className = 'status-badge rejected';
        }
        showToast('Request rejected.', 'error');
      }
    }
  });

  // ---- Toast Notification ----
  function showToast(message, type = 'info') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}</span>
      <span class="toast-message">${message}</span>
    `;
    
    // Add styles dynamically
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      padding: '12px 20px',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      fontSize: '0.85rem',
      fontWeight: '600',
      fontFamily: "'Inter', sans-serif",
      zIndex: '9999',
      animation: 'toastSlideIn 0.35s ease',
      boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
      color: '#fff',
      background: type === 'success' 
        ? 'linear-gradient(135deg, #10b981, #059669)' 
        : type === 'error' 
          ? 'linear-gradient(135deg, #ef4444, #dc2626)' 
          : 'linear-gradient(135deg, #3b82f6, #2563eb)'
    });

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toastSlideOut 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Add toast animation styles
  const toastStyles = document.createElement('style');
  toastStyles.textContent = `
    @keyframes toastSlideIn { from { transform: translateX(100px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes toastSlideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100px); opacity: 0; } }
  `;
  document.head.appendChild(toastStyles);

  // ---- Chart.js: Partner Distribution ----
  const partnerCtx = document.getElementById('partnerChart');
  if (partnerCtx) {
    new Chart(partnerCtx, {
      type: 'doughnut',
      data: {
        labels: ['API Partners', 'B2B Partners', 'Reseller Partners', 'BL Partners'],
        datasets: [{
          data: [420, 380, 310, 137],
          backgroundColor: ['#3b82f6', '#8b5cf6', '#14b8a6', '#f97316'],
          borderWidth: 0,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: { 
              padding: 16, 
              usePointStyle: true, 
              pointStyleWidth: 8,
              font: { family: "'Inter', sans-serif", size: 11, weight: '500' }
            }
          }
        }
      }
    });
  }

  // ---- Chart.js: Fund Requests Trend ----
  const fundCtx = document.getElementById('fundChart');
  if (fundCtx) {
    new Chart(fundCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Approved',
            data: [32, 45, 38, 52, 48, 65],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.08)',
            fill: true,
            tension: 0.4,
            borderWidth: 2.5,
            pointRadius: 3,
            pointBackgroundColor: '#10b981'
          },
          {
            label: 'Pending',
            data: [12, 18, 22, 15, 28, 20],
            borderColor: '#f59e0b',
            backgroundColor: 'rgba(245, 158, 11, 0.06)',
            fill: true,
            tension: 0.4,
            borderWidth: 2.5,
            pointRadius: 3,
            pointBackgroundColor: '#f59e0b'
          },
          {
            label: 'Rejected',
            data: [5, 8, 3, 6, 4, 7],
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239, 68, 68, 0.04)',
            fill: true,
            tension: 0.4,
            borderWidth: 2.5,
            pointRadius: 3,
            pointBackgroundColor: '#ef4444'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { 
            beginAtZero: true,
            grid: { color: 'rgba(0,0,0,0.04)' },
            ticks: { font: { family: "'Inter', sans-serif", size: 11 } }
          },
          x: {
            grid: { display: false },
            ticks: { font: { family: "'Inter', sans-serif", size: 11 } }
          }
        },
        plugins: {
          legend: {
            position: 'bottom',
            labels: { 
              padding: 16, 
              usePointStyle: true, 
              pointStyleWidth: 8,
              font: { family: "'Inter', sans-serif", size: 11, weight: '500' }
            }
          }
        }
      }
    });
  }

  // ---- Animated Counter Effect ----
  function animateCounters() {
    document.querySelectorAll('.stats-val').forEach(el => {
      const text = el.textContent;
      const numericStr = text.replace(/[^0-9]/g, '');
      const target = parseInt(numericStr, 10);
      if (isNaN(target) || target === 0) return;
      
      const prefix = text.match(/^[^0-9]*/)?.[0] || '';
      let current = 0;
      const step = Math.ceil(target / 40);
      const interval = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        el.textContent = prefix + current.toLocaleString('en-IN');
      }, 25);
    });
  }
  
  animateCounters();
});
