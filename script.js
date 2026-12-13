(() => {
  'use strict';

  const STORAGE_KEY = 'smart_poultry_state_v1';

  const VIEW_META = {
    dashboard: {
      section: 'Workspace',
      label: 'Dashboard',
      eyebrow: 'POULTRY OVERVIEW',
      title: name => `Good day, ${name} <span>☀</span>`,
      sub: 'Here\'s what\'s happening in your poultry house today.'
    },
    monitoring: {
      section: 'Workspace',
      label: 'Live Monitoring',
      eyebrow: 'COMPUTER VISION & TRACKING',
      title: () => 'Live Poultry Monitoring <span>📷</span>',
      sub: 'Interactive YOLOv8n detection preview, confidence filter, and live scan log.'
    },
    records: {
      section: 'Workspace',
      label: 'Chicken Records',
      eyebrow: 'FLOCK REGISTRY',
      title: () => 'Chicken Records &amp; CRUD <span>🐔</span>',
      sub: 'Create, search, inspect, update, bulk-manage, and delete individual chicken records.'
    },
    measurements: {
      section: 'Workspace',
      label: 'Weight & Height',
      eyebrow: 'SENSOR & VISION READINGS',
      title: () => 'Weight &amp; Height Logs <span>⚖</span>',
      sub: 'Track load-cell and camera measurements over time with full log editing.'
    },
    harvest: {
      section: 'Workspace',
      label: 'Harvest Readiness',
      eyebrow: 'HARVEST PLANNING',
      title: () => 'Harvest Readiness &amp; Batches <span>✓</span>',
      sub: 'Manage harvest target criteria, ready queues, and recorded harvest batches.'
    },
    analytics: {
      section: 'Management',
      label: 'Analytics & Reports',
      eyebrow: 'GROWTH INTELLIGENCE',
      title: () => 'Analytics &amp; Saved Reports <span>▥</span>',
      sub: 'Analyze weight and height growth trends and manage saved analytical snapshots.'
    },
    devices: {
      section: 'Management',
      label: 'Device Status',
      eyebrow: 'IOT HARDWARE',
      title: () => 'Connected Devices <span>⌁</span>',
      sub: 'Add, configure, test diagnostics, toggle status, and remove poultry house hardware.'
    },
    settings: {
      section: 'Management',
      label: 'Settings',
      eyebrow: 'SYSTEM CONFIGURATION',
      title: () => 'Farm &amp; System Settings <span>⚙</span>',
      sub: 'Update active farm defaults, admin profile, simulation options, and data backups.'
    }
  };

  function isoDaysAgo(daysAgo, hour = 10, minute = 30) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    d.setHours(hour, minute, 0, 0);
    return d.toISOString();
  }

  function dateKeyDaysAgo(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d.toISOString().slice(0, 10);
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function createSeedState() {
    const farm1 = {
      id: 'farm-1',
      name: 'Demo Poultry Farm',
      houseCode: 'House 01',
      breed: 'Cobb 500',
      capacity: 1500,
      location: 'Main Compound',
      targetWeight: 2.0,
      targetHeight: 28.0
    };
    const farm2 = {
      id: 'farm-2',
      name: 'North Broiler Barn',
      houseCode: 'House 02',
      breed: 'Ross 308',
      capacity: 1200,
      location: 'North Wing',
      targetWeight: 2.1,
      targetHeight: 29.0
    };

    const chickens = [
      { id: 'chk-1', farmId: 'farm-1', trackingId: '#CHK-024', breed: 'Cobb 500', ageDays: 41, weight: 2.15, height: 29.4, detected: true, confidence: 0.96, harvested: false, healthStatus: 'Healthy', notes: 'Active near feeder line A', lastDetected: isoDaysAgo(0, 10, 42) },
      { id: 'chk-2', farmId: 'farm-1', trackingId: '#CHK-031', breed: 'Cobb 500', ageDays: 39, weight: 1.92, height: 27.8, detected: true, confidence: 0.93, harvested: false, healthStatus: 'Healthy', notes: 'Steady daily gain', lastDetected: isoDaysAgo(0, 10, 41) },
      { id: 'chk-3', farmId: 'farm-1', trackingId: '#CHK-047', breed: 'Cobb 500', ageDays: 42, weight: 2.08, height: 28.6, detected: true, confidence: 0.95, harvested: false, healthStatus: 'Healthy', notes: 'Target met on morning scale', lastDetected: isoDaysAgo(0, 10, 39) },
      { id: 'chk-4', farmId: 'farm-1', trackingId: '#CHK-052', breed: 'Cobb 500', ageDays: 36, weight: 1.76, height: 26.9, detected: true, confidence: 0.89, harvested: false, healthStatus: 'Monitor', notes: 'Slightly below cohort average', lastDetected: isoDaysAgo(0, 10, 37) },
      { id: 'chk-5', farmId: 'farm-1', trackingId: '#CHK-058', breed: 'Cobb 500', ageDays: 40, weight: 2.04, height: 28.3, detected: true, confidence: 0.91, harvested: false, healthStatus: 'Healthy', notes: 'Pen sector B', lastDetected: isoDaysAgo(0, 10, 28) },
      { id: 'chk-6', farmId: 'farm-1', trackingId: '#CHK-063', breed: 'Cobb 500', ageDays: 38, weight: 1.85, height: 27.4, detected: true, confidence: 0.88, harvested: false, healthStatus: 'Healthy', notes: 'Normal feed intake', lastDetected: isoDaysAgo(0, 10, 21) },
      { id: 'chk-7', farmId: 'farm-1', trackingId: '#CHK-069', breed: 'Cobb 500', ageDays: 42, weight: 2.24, height: 30.1, detected: true, confidence: 0.97, harvested: false, healthStatus: 'Healthy', notes: 'Top weight group', lastDetected: isoDaysAgo(0, 10, 16) },
      { id: 'chk-8', farmId: 'farm-1', trackingId: '#CHK-074', breed: 'Cobb 500', ageDays: 37, weight: 1.68, height: 26.2, detected: false, confidence: 0.72, harvested: false, healthStatus: 'Attention', notes: 'Obscured behind waterer', lastDetected: isoDaysAgo(0, 8, 50) },
      { id: 'chk-9', farmId: 'farm-1', trackingId: '#CHK-081', breed: 'Cobb 500', ageDays: 40, weight: 2.11, height: 28.9, detected: true, confidence: 0.94, harvested: false, healthStatus: 'Healthy', notes: 'Ready for batch lot', lastDetected: isoDaysAgo(0, 10, 11) },
      { id: 'chk-10', farmId: 'farm-1', trackingId: '#CHK-086', breed: 'Cobb 500', ageDays: 35, weight: 1.62, height: 25.8, detected: true, confidence: 0.86, harvested: false, healthStatus: 'Healthy', notes: 'Younger cohort', lastDetected: isoDaysAgo(0, 9, 58) },
      { id: 'chk-11', farmId: 'farm-1', trackingId: '#CHK-091', breed: 'Cobb 500', ageDays: 39, weight: 1.96, height: 28.1, detected: true, confidence: 0.90, harvested: false, healthStatus: 'Healthy', notes: 'Close to weight threshold', lastDetected: isoDaysAgo(0, 9, 44) },
      { id: 'chk-12', farmId: 'farm-1', trackingId: '#CHK-095', breed: 'Cobb 500', ageDays: 41, weight: 2.02, height: 28.2, detected: false, confidence: 0.74, harvested: false, healthStatus: 'Healthy', notes: 'Moved to corner nest', lastDetected: isoDaysAgo(0, 9, 15) },
      { id: 'chk-13', farmId: 'farm-1', trackingId: '#CHK-018', breed: 'Cobb 500', ageDays: 44, weight: 2.31, height: 30.4, detected: false, confidence: 0.96, harvested: true, healthStatus: 'Healthy', notes: 'Harvested in Lot A', lastDetected: isoDaysAgo(1, 14, 20) },
      { id: 'chk-14', farmId: 'farm-2', trackingId: '#NB-101', breed: 'Ross 308', ageDays: 40, weight: 2.18, height: 29.5, detected: true, confidence: 0.95, harvested: false, healthStatus: 'Healthy', notes: 'North wing feeder 1', lastDetected: isoDaysAgo(0, 10, 35) },
      { id: 'chk-15', farmId: 'farm-2', trackingId: '#NB-104', breed: 'Ross 308', ageDays: 37, weight: 1.88, height: 27.6, detected: true, confidence: 0.91, harvested: false, healthStatus: 'Healthy', notes: 'Steady growth', lastDetected: isoDaysAgo(0, 10, 30) },
      { id: 'chk-16', farmId: 'farm-2', trackingId: '#NB-109', breed: 'Ross 308', ageDays: 41, weight: 2.14, height: 29.2, detected: true, confidence: 0.92, harvested: false, healthStatus: 'Healthy', notes: 'Ready for harvest', lastDetected: isoDaysAgo(0, 10, 22) },
      { id: 'chk-17', farmId: 'farm-2', trackingId: '#NB-112', breed: 'Ross 308', ageDays: 35, weight: 1.72, height: 26.5, detected: false, confidence: 0.70, harvested: false, healthStatus: 'Monitor', notes: 'Check scale contact', lastDetected: isoDaysAgo(0, 9, 10) }
    ];

    // Generate realistic 14-day measurement logs for growth chart & measurements CRUD
    const measurements = [
      { id: 'm-1', farmId: 'farm-1', chickenId: 'chk-4', trackingId: '#CHK-052', weight: 1.24, height: 22.8, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(13), notes: 'Week 4 baseline' },
      { id: 'm-2', farmId: 'farm-1', chickenId: 'chk-6', trackingId: '#CHK-063', weight: 1.32, height: 23.4, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(11), notes: 'Automated platform reading' },
      { id: 'm-3', farmId: 'farm-1', chickenId: 'chk-2', trackingId: '#CHK-031', weight: 1.44, height: 24.1, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(9), notes: 'Steady weight trend' },
      { id: 'm-4', farmId: 'farm-1', chickenId: 'chk-1', trackingId: '#CHK-024', weight: 1.56, height: 25.0, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(6), notes: 'Day 35 check' },
      { id: 'm-5', farmId: 'farm-1', chickenId: 'chk-3', trackingId: '#CHK-047', weight: 1.64, height: 25.6, source: 'Manual Scale', measuredDate: dateKeyDaysAgo(5), notes: 'Calibration cross-check' },
      { id: 'm-6', farmId: 'farm-1', chickenId: 'chk-5', trackingId: '#CHK-058', weight: 1.71, height: 26.2, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(4), notes: 'Morning weigh-in' },
      { id: 'm-7', farmId: 'farm-1', chickenId: 'chk-7', trackingId: '#CHK-069', weight: 1.82, height: 27.1, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(3), notes: 'Strong appetite' },
      { id: 'm-8', farmId: 'farm-1', chickenId: 'chk-9', trackingId: '#CHK-081', weight: 1.89, height: 27.6, source: 'AI Estimate', measuredDate: dateKeyDaysAgo(2), notes: 'YOLOv8n bounding estimate' },
      { id: 'm-9', farmId: 'farm-1', chickenId: 'chk-2', trackingId: '#CHK-031', weight: 1.92, height: 27.8, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(1), notes: 'Afternoon reading' },
      { id: 'm-10', farmId: 'farm-1', chickenId: 'chk-1', trackingId: '#CHK-024', weight: 2.15, height: 29.4, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(0), notes: 'Harvest ready verified' },
      { id: 'm-11', farmId: 'farm-1', chickenId: 'chk-3', trackingId: '#CHK-047', weight: 2.08, height: 28.6, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(0), notes: 'Harvest ready verified' },
      { id: 'm-12', farmId: 'farm-2', chickenId: 'chk-14', trackingId: '#NB-101', weight: 1.74, height: 26.4, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(5), notes: 'North wing check' },
      { id: 'm-13', farmId: 'farm-2', chickenId: 'chk-15', trackingId: '#NB-104', weight: 1.88, height: 27.6, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(2), notes: 'Automated log' },
      { id: 'm-14', farmId: 'farm-2', chickenId: 'chk-14', trackingId: '#NB-101', weight: 2.18, height: 29.5, source: 'Load Cell + Camera', measuredDate: dateKeyDaysAgo(0), notes: 'Target surpassed' }
    ];

    const devices = [
      { id: 'dev-1', farmId: 'farm-1', name: 'Raspberry Pi Camera', type: 'camera', role: 'Camera Module · House 01', status: 'Online', ipAddress: '192.168.1.21', firmware: 'v2.4.0', lastSync: 'Just now' },
      { id: 'dev-2', farmId: 'farm-1', name: 'Raspberry Pi 4', type: 'compute', role: 'Main processing unit', status: 'Online', ipAddress: '192.168.1.10', firmware: 'v4.1.2', lastSync: '1 min ago' },
      { id: 'dev-3', farmId: 'farm-1', name: 'Load Cell Sensor', type: 'sensor', role: 'Weight measurement unit', status: 'Online', ipAddress: 'HX711-CH01', firmware: 'v1.8.5', lastSync: '2 mins ago' },
      { id: 'dev-4', farmId: 'farm-1', name: 'ESP32 Board', type: 'iot', role: 'IoT communication', status: 'Online', ipAddress: '192.168.1.34', firmware: 'v3.0.1', lastSync: 'Just now' },
      { id: 'dev-5', farmId: 'farm-2', name: 'North Barn Camera', type: 'camera', role: 'Camera Module · House 02', status: 'Online', ipAddress: '192.168.2.12', firmware: 'v2.4.0', lastSync: 'Just now' },
      { id: 'dev-6', farmId: 'farm-2', name: 'Load Cell Array B', type: 'sensor', role: 'Scale station · House 02', status: 'Online', ipAddress: 'HX711-CH02', firmware: 'v1.8.5', lastSync: '3 mins ago' }
    ];

    const harvestBatches = [
      { id: 'hb-1', farmId: 'farm-1', batchCode: 'HRV-2026-01', harvestDate: dateKeyDaysAgo(1), chickenIds: ['chk-13'], birdCount: 1, totalWeight: 2.31, notes: 'Fresh Market Lot A' }
    ];

    const savedReports = [
      { id: 'rep-1', farmId: 'farm-1', title: 'Weekly Broiler Growth Summary', periodLabel: 'Last 7 days', totalBirds: 12, avgWeight: 1.96, readyPct: 50, createdAt: dateKeyDaysAgo(0), notes: 'Cohort pacing ahead of schedule' }
    ];

    const notifications = [
      { id: 'n-1', farmId: 'farm-1', title: 'Harvest Threshold Reached', message: '6 active birds in Demo Poultry Farm meet target weight and height.', type: 'success', read: false, createdAt: 'Today, 10:40 AM' },
      { id: 'n-2', farmId: 'farm-1', title: 'Camera Tracking Notice', message: '#CHK-074 has not been visible in camera frame since 08:50 AM.', type: 'warning', read: false, createdAt: 'Today, 09:30 AM' },
      { id: 'n-3', farmId: 'farm-1', title: 'Load Cell Calibrated', message: 'Load Cell Sensor zero-offset verified across House 01.', type: 'info', read: true, createdAt: 'Yesterday' }
    ];

    const feedLog = [
      { id: 'fl-1', farmId: 'farm-1', time: '10:42 AM', title: '#CHK-024 tracked at Feeder Line A', detail: '2.15 kg · 29.4 cm · 96% confidence' },
      { id: 'fl-2', farmId: 'farm-1', time: '10:41 AM', title: '#CHK-031 weighed on Load Cell 01', detail: '1.92 kg · 27.8 cm · 93% confidence' },
      { id: 'fl-3', farmId: 'farm-1', time: '10:39 AM', title: '#CHK-047 passed harvest threshold', detail: '2.08 kg · 28.6 cm · Ready for harvest' }
    ];

    return {
      activeFarmId: 'farm-1',
      activeView: 'dashboard',
      farms: [farm1, farm2],
      chickens,
      measurements,
      devices,
      harvestBatches,
      savedReports,
      notifications,
      feedLog,
      settings: {
        adminName: 'Admin User',
        adminRole: 'Farm Administrator',
        adminInitials: 'AD',
        autoSimulate: true,
        confidenceThreshold: 75,
        showBoxes: true,
        cameraId: 'CAM-01'
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createSeedState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.farms) || !parsed.farms.length) {
        return createSeedState();
      }
      return {
        ...createSeedState(),
        ...parsed,
        settings: {
          ...createSeedState().settings,
          ...(parsed.settings || {})
        }
      };
    } catch {
      return createSeedState();
    }
  }

  let state = loadState();
  let selectedRecordIds = new Set();
  let selectedReadyIds = new Set();
  let contextRowChickenId = null;
  let confirmCallback = null;
  let toastTimer = null;
  let liveTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Warning: could not persist data to browser storage.');
    }
  }

  function getActiveFarm() {
    return state.farms.find(f => f.id === state.activeFarmId) || state.farms[0];
  }

  function getFarmChickens(includeHarvested = true) {
    return state.chickens.filter(c => c.farmId === state.activeFarmId && (includeHarvested || !c.harvested));
  }

  function getFarmDevices() {
    return state.devices.filter(d => d.farmId === state.activeFarmId);
  }

  function getFarmMeasurements() {
    return state.measurements.filter(m => m.farmId === state.activeFarmId);
  }

  function getChickenStatus(chicken, farm = getActiveFarm()) {
    if (chicken.harvested) return 'harvested';
    if (Number(chicken.weight) >= Number(farm.targetWeight) && Number(chicken.height) >= Number(farm.targetHeight)) {
      return 'ready';
    }
    return 'not-ready';
  }

  function statusLabel(statusKey) {
    if (statusKey === 'ready') return 'Ready for harvest';
    if (statusKey === 'harvested') return 'Harvested';
    return 'Not ready';
  }

  function formatTimestamp(iso) {
    if (!iso) return 'Just now';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    const time = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (isToday) return `Today, ${time}`;
    return `${d.toLocaleDateString([], { month: 'short', day: 'numeric' })}, ${time}`;
  }

  function formatTrackingId(raw) {
    const clean = String(raw || '').trim().toUpperCase().replace(/^#+/, '');
    if (!clean) return '#CHK-001';
    if (/^(CHK|NB|BRD)-/.test(clean)) return `#${clean}`;
    return `#CHK-${clean}`;
  }

  // Toast & Modals
  const toastEl = document.getElementById('toast');
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2900);
  }

  function openModal(id) {
    closeAllPopovers();
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('visible');
    modal.setAttribute('aria-hidden', 'false');
    const firstInput = modal.querySelector('input:not([type="hidden"]), select');
    if (firstInput) setTimeout(() => firstInput.focus(), 40);
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('visible');
    modal.setAttribute('aria-hidden', 'true');
  }

  function askConfirm({ title, message, confirmLabel = 'Delete', onConfirm }) {
    document.getElementById('confirmModalTitle').textContent = title || 'Are you sure?';
    document.getElementById('confirmModalMessage').textContent = message || 'This action cannot be undone.';
    document.getElementById('confirmActionBtn').textContent = confirmLabel;
    confirmCallback = onConfirm;
    openModal('confirmModal');
  }

  function closeAllPopovers(exceptId = null) {
    document.querySelectorAll('.popover-menu.open').forEach(menu => {
      if (menu.id !== exceptId) {
        menu.classList.remove('open');
        menu.setAttribute('aria-hidden', 'true');
      }
    });
    const farmBtn = document.getElementById('farmSwitcherBtn');
    const notifBtn = document.getElementById('notificationBtn');
    if (exceptId !== 'farmDropdown') farmBtn.setAttribute('aria-expanded', 'false');
    if (exceptId !== 'notifDropdown') notifBtn.setAttribute('aria-expanded', 'false');
  }

  function togglePopover(menuId, triggerBtn) {
    const menu = document.getElementById(menuId);
    const willOpen = !menu.classList.contains('open');
    closeAllPopovers(willOpen ? menuId : null);
    menu.classList.toggle('open', willOpen);
    menu.setAttribute('aria-hidden', String(!willOpen));
    if (triggerBtn) triggerBtn.setAttribute('aria-expanded', String(willOpen));
  }

  function pushNotification(title, message, type = 'info') {
    state.notifications.unshift({
      id: uid('notif'),
      farmId: state.activeFarmId,
      title,
      message,
      type,
      read: false,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    if (state.notifications.length > 40) state.notifications.length = 40;
  }

  function pushFeedLog(title, detail) {
    state.feedLog.unshift({
      id: uid('fl'),
      farmId: state.activeFarmId,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      title,
      detail
    });
    if (state.feedLog.length > 50) state.feedLog.length = 50;
  }

  // View Switching
  function switchView(viewName) {
    if (!VIEW_META[viewName]) viewName = 'dashboard';
    state.activeView = viewName;
    saveState();

    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });
    document.querySelectorAll('.navigation .nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.view === viewName);
    });

    const meta = VIEW_META[viewName];
    const firstName = (state.settings.adminName || 'Admin').split(/\s+/)[0];
    document.getElementById('breadcrumbHomeBtn').textContent = meta.section;
    document.getElementById('breadcrumbCurrent').textContent = meta.label;
    document.getElementById('pageEyebrow').textContent = meta.eyebrow;
    document.getElementById('pageTitle').innerHTML = meta.title(escapeHtml(firstName));
    document.getElementById('pageSubheading').textContent = meta.sub;

    document.getElementById('sidebar').classList.remove('mobile-open');
    document.getElementById('mainContent').scrollTop = 0;

    renderAll();
  }

  // Rendering: Sidebar, Topbar, Notifications, Farm Dropdown
  function renderChrome() {
    const farm = getActiveFarm();
    document.getElementById('activeFarmName').textContent = farm.name;
    document.getElementById('sidebarAdminName').textContent = state.settings.adminName;
    document.getElementById('sidebarAdminRole').textContent = state.settings.adminRole;
    document.getElementById('sidebarAvatar').textContent = state.settings.adminInitials;

    const todayStr = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    document.getElementById('topDate').textContent = todayStr;

    // System status from farm devices
    const devices = getFarmDevices();
    const onlineCount = devices.filter(d => d.status === 'Online').length;
    const statusDot = document.getElementById('systemStatusDot');
    const statusText = document.getElementById('systemStatusText');
    statusDot.className = '';
    if (devices.length === 0 || onlineCount === 0) {
      statusDot.classList.add('off');
      statusText.textContent = 'Devices offline';
    } else if (onlineCount < devices.length) {
      statusDot.classList.add('warn');
      statusText.textContent = `${onlineCount}/${devices.length} online`;
    } else {
      statusText.textContent = 'System online';
    }

    // Live indicator
    const liveDot = document.getElementById('sidebarLiveDot');
    liveDot.classList.toggle('paused', !state.settings.autoSimulate);

    // Farm list dropdown (CRUD)
    const farmListEl = document.getElementById('farmList');
    farmListEl.innerHTML = state.farms.map(f => `
      <div class="farm-option ${f.id === farm.id ? 'active' : ''}">
        <button type="button" class="farm-option-main" data-select-farm="${escapeHtml(f.id)}">
          <strong>${escapeHtml(f.name)}</strong>
          <small>${escapeHtml(f.houseCode)} · Target ${Number(f.targetWeight).toFixed(2)} kg / ${Number(f.targetHeight).toFixed(1)} cm</small>
        </button>
        <div class="farm-option-btns">
          <button type="button" class="text-btn" data-edit-farm="${escapeHtml(f.id)}" title="Edit farm">Edit</button>
          <button type="button" class="text-btn danger" data-delete-farm="${escapeHtml(f.id)}" title="Delete farm">✕</button>
        </div>
      </div>
    `).join('');

    // Notifications list
    const farmNotifs = state.notifications.filter(n => !n.farmId || n.farmId === state.activeFarmId);
    const unreadCount = farmNotifs.filter(n => !n.read).length;
    const badge = document.getElementById('notifBadge');
    badge.hidden = unreadCount === 0;

    const notifListEl = document.getElementById('notifList');
    if (!farmNotifs.length) {
      notifListEl.innerHTML = '<div class="empty-state">No notifications for this farm.</div>';
    } else {
      notifListEl.innerHTML = farmNotifs.map(n => `
        <div class="notif-item ${n.read ? '' : 'unread'}">
          <div class="notif-item-top">
            <strong>${escapeHtml(n.title)}</strong>
            <span class="status ${n.type === 'success' ? 'ready' : n.type === 'warning' ? 'health-Monitor' : 'not-ready'}">${escapeHtml(n.type)}</span>
          </div>
          <p>${escapeHtml(n.message)}</p>
          <div class="notif-item-foot">
            <span>${escapeHtml(n.createdAt)}</span>
            <div>
              ${n.read ? '' : `<button type="button" class="text-btn" data-read-notif="${escapeHtml(n.id)}">Mark read</button>`}
              <button type="button" class="text-btn danger" data-delete-notif="${escapeHtml(n.id)}">Delete</button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  // Rendering: Camera Bounding Boxes helper
  function renderBoundingBoxes(containerId, clickableOnly = true) {
    const farm = getActiveFarm();
    const container = document.getElementById(containerId);
    if (!container) return;

    const threshold = Number(state.settings.confidenceThreshold || 75) / 100;
    const activeDetected = getFarmChickens(false)
      .filter(c => c.detected && Number(c.confidence || 0.9) >= threshold)
      .slice(0, 6);

    const slots = [
      { left: '14%', top: '22px', width: '62px', height: '56px' },
      { left: '36%', top: '64px', width: '54px', height: '52px' },
      { left: '63%', top: '24px', width: '64px', height: '62px' },
      { left: '78%', top: '86px', width: '52px', height: '48px' },
      { left: '20%', top: '94px', width: '52px', height: '46px' },
      { left: '51%', top: '28px', width: '54px', height: '50px' }
    ];

    container.classList.toggle('hidden-boxes', !state.settings.showBoxes);
    container.innerHTML = activeDetected.map((c, idx) => {
      const slot = slots[idx % slots.length];
      const confPct = Math.round((c.confidence || 0.9) * 100);
      const shortId = c.trackingId.replace(/^#(?:CHK-|NB-)?/, '');
      const status = getChickenStatus(c, farm);
      return `
        <button type="button"
          class="detect-box"
          data-inspect-chicken="${escapeHtml(c.id)}"
          title="${escapeHtml(c.trackingId)} · ${Number(c.weight).toFixed(2)} kg · ${statusLabel(status)} (${confPct}%)"
          style="left:${slot.left};top:${slot.top};width:${slot.width};height:${slot.height};">
          <span>ID: ${escapeHtml(shortId)} · ${confPct}%</span>
        </button>
      `;
    }).join('');
  }

  // Rendering: SVG Growth Chart helper
  function renderGrowthChart({ svgId, yLabelsId, xLabelsId, tooltipId, areaId, avgId, trendId, noteId, periodValue, metric = 'weight' }) {
    const logs = getFarmMeasurements();
    const chickens = getFarmChickens(true);

    // Group measurements by date; fallback to chickens if logs are empty
    const byDate = new Map();
    logs.forEach(m => {
      const key = m.measuredDate || dateKeyDaysAgo(0);
      if (!byDate.has(key)) byDate.set(key, []);
      byDate.get(key).push(Number(metric === 'height' ? m.height : m.weight));
    });

    if (byDate.size === 0 && chickens.length) {
      const key = dateKeyDaysAgo(0);
      byDate.set(key, chickens.map(c => Number(metric === 'height' ? c.height : c.weight)));
    }

    let entries = Array.from(byDate.entries())
      .map(([date, values]) => ({
        date,
        avg: values.reduce((a, b) => a + b, 0) / values.length,
        count: values.length
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    if (periodValue !== 'all') {
      const days = Number(periodValue || 7);
      const cutoff = dateKeyDaysAgo(days - 1);
      const filtered = entries.filter(e => e.date >= cutoff);
      if (filtered.length >= 2) entries = filtered;
      else entries = entries.slice(-Math.min(days, entries.length));
    }

    if (entries.length === 1) {
      const prev = new Date(`${entries[0].date}T12:00:00`);
      prev.setDate(prev.getDate() - 1);
      entries = [{ ...entries[0], date: prev.toISOString().slice(0, 10) }, entries[0]];
    }

    const svgEl = document.getElementById(svgId);
    const yEl = document.getElementById(yLabelsId);
    const xEl = document.getElementById(xLabelsId);
    const tooltipEl = document.getElementById(tooltipId);
    const avgEl = document.getElementById(avgId);
    const trendEl = document.getElementById(trendId);
    const noteEl = document.getElementById(noteId);

    const unit = metric === 'height' ? 'cm' : 'kg';
    const decimals = metric === 'height' ? 1 : 2;

    if (!entries.length) {
      svgEl.innerHTML = '';
      yEl.innerHTML = '<span>—</span>';
      xEl.innerHTML = '<span>No measurements</span>';
      avgEl.textContent = `0.${metric === 'height' ? '0' : '00'} ${unit}`;
      trendEl.textContent = '0.0%';
      noteEl.textContent = 'Add measurements to visualize growth';
      return;
    }

    const values = entries.map(e => e.avg);
    const overallAvg = values.reduce((a, b) => a + b, 0) / values.length;
    const firstVal = values[0];
    const lastVal = values[values.length - 1];
    const pctDelta = firstVal > 0 ? ((lastVal - firstVal) / firstVal) * 100 : 0;

    avgEl.textContent = `${overallAvg.toFixed(decimals)} ${unit}`;
    trendEl.textContent = `${pctDelta >= 0 ? '↑' : '↓'} ${Math.abs(pctDelta).toFixed(1)}%`;
    trendEl.className = `trend ${pctDelta >= 0 ? 'positive' : 'negative'}`;
    if (noteEl) {
      const periodLabel = periodValue === 'all' ? 'all recorded logs' : `last ${periodValue} days`;
      noteEl.textContent = `Average recorded ${metric} · ${periodLabel}`;
    }

    const rawMin = Math.min(...values);
    const rawMax = Math.max(...values);
    const pad = metric === 'height' ? Math.max(1.5, (rawMax - rawMin) * 0.25) : Math.max(0.15, (rawMax - rawMin) * 0.25);
    const minY = Math.max(0, rawMin - pad);
    const maxY = rawMax + pad;
    const spanY = Math.max(0.01, maxY - minY);

    // Y labels (5 ticks top->bottom)
    const ticks = [0, 0.25, 0.5, 0.75, 1].map(ratio => (maxY - spanY * ratio).toFixed(metric === 'height' ? 0 : 1));
    yEl.innerHTML = ticks.map(t => `<span>${t}</span>`).join('');

    const W = 650;
    const H = 170;
    const points = entries.map((e, i) => {
      const x = entries.length === 1 ? W / 2 : (i / (entries.length - 1)) * W;
      const y = H - ((e.avg - minY) / spanY) * (H - 22) - 10;
      return { ...e, x, y };
    });

    // Smooth curve path
    let linePath = `M${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const cx = ((prev.x + curr.x) / 2).toFixed(1);
      linePath += ` C${cx} ${prev.y.toFixed(1)}, ${cx} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
    }
    const areaPath = `${linePath} L${points[points.length - 1].x.toFixed(1)} ${H} L${points[0].x.toFixed(1)} ${H} Z`;
    const gradId = `${svgId}Grad`;

    svgEl.innerHTML = `
      <defs>
        <linearGradient id="${gradId}" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#68ad75" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#68ad75" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#${gradId})"/>
      <path d="${linePath}" fill="none" stroke="#4d9a61" stroke-width="3" stroke-linecap="round"/>
      ${points.map((p, idx) => `
        <circle class="chart-point" data-point-idx="${idx}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${idx === points.length - 1 ? 5 : 4}" fill="#fff" stroke="#4d9a61" stroke-width="2.5"/>
      `).join('')}
    `;

    // X-axis labels (up to 7 evenly sampled)
    const maxLabels = Math.min(7, points.length);
    const labelIdx = new Set();
    for (let i = 0; i < maxLabels; i++) {
      labelIdx.add(Math.round((i / Math.max(1, maxLabels - 1)) * (points.length - 1)));
    }
    xEl.innerHTML = Array.from(labelIdx).map(idx => {
      const d = new Date(`${points[idx].date}T12:00:00`);
      return `<span>${d.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}</span>`;
    }).join('');

    // Interactive tooltip handlers
    const chartArea = document.getElementById(areaId);
    svgEl.querySelectorAll('.chart-point').forEach(circle => {
      circle.addEventListener('mouseenter', () => {
        const idx = Number(circle.dataset.pointIdx);
        const pt = points[idx];
        const dLabel = new Date(`${pt.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const xPct = (pt.x / W) * 100;
        const yPct = (pt.y / H) * 100;
        const shiftX = xPct < 15 ? '0%' : xPct > 85 ? '-100%' : '-50%';
        tooltipEl.innerHTML = `<strong>${dLabel}</strong> · ${pt.avg.toFixed(decimals)} ${unit} (${pt.count} log${pt.count > 1 ? 's' : ''})`;
        tooltipEl.style.left = `${xPct}%`;
        tooltipEl.style.top = `${yPct}%`;
        tooltipEl.style.transform = `translate(${shiftX}, -115%)`;
        tooltipEl.hidden = false;
      });
      circle.addEventListener('mouseleave', () => {
        tooltipEl.hidden = true;
      });
    });
    chartArea.onmouseleave = () => {
      tooltipEl.hidden = true;
    };
  }

  // Rendering: Dashboard View
  function renderDashboard() {
    const farm = getActiveFarm();
    const allFarmChickens = getFarmChickens(true);
    const activeChickens = allFarmChickens.filter(c => !c.harvested);
    const harvestedChickens = allFarmChickens.filter(c => c.harvested);
    const detectedCount = activeChickens.filter(c => c.detected).length;
    const missingCount = Math.max(0, activeChickens.length - detectedCount);
    const readyList = activeChickens.filter(c => getChickenStatus(c, farm) === 'ready');
    const notReadyCount = activeChickens.length - readyList.length;
    const avgWeight = activeChickens.length
      ? activeChickens.reduce((sum, c) => sum + Number(c.weight), 0) / activeChickens.length
      : 0;
    const readyPct = activeChickens.length ? Math.round((readyList.length / activeChickens.length) * 100) : 0;

    // Stat cards
    document.getElementById('statTotalPop').textContent = activeChickens.length.toLocaleString();
    document.getElementById('statPopTrend').textContent = `${farm.houseCode}`;
    document.getElementById('statPopFoot').textContent = `${harvestedChickens.length} harvested · Cap ${farm.capacity}`;

    document.getElementById('statDetected').textContent = detectedCount.toLocaleString();
    document.getElementById('statDetectedTrend').textContent = state.settings.autoSimulate ? 'Live feed' : 'Paused';
    document.getElementById('statDetectedFoot').textContent = `${missingCount} undetected in frame`;

    document.getElementById('statAvgWeight').textContent = avgWeight.toFixed(2);
    document.getElementById('statWeightTrend').textContent = avgWeight >= farm.targetWeight ? 'Above target' : 'Growing';
    document.getElementById('statTargetFoot').textContent = `Target: ${Number(farm.targetWeight).toFixed(2)} kg`;

    document.getElementById('statReadyCount').textContent = readyList.length.toLocaleString();
    document.getElementById('statReadyTrend').textContent = `${readyPct}% ready`;
    document.getElementById('statReadyPctFoot').textContent = `${readyPct}% of active flock`;

    // Monitoring preview card
    document.getElementById('dashCameraLabel').textContent = `${state.settings.cameraId || 'CAM-01'} · ${farm.name.toUpperCase()}`;
    document.getElementById('dashLiveToggleBtn').classList.toggle('paused', !state.settings.autoSimulate);
    document.getElementById('dashLivePillText').textContent = state.settings.autoSimulate ? 'LIVE PREVIEW' : 'PAUSED';
    document.getElementById('dashRecLabel').textContent = state.settings.autoSimulate ? '● REC' : '❚❚ PAUSED';
    document.getElementById('dashSignalState').textContent = state.settings.autoSimulate ? '● Signal stable' : '○ Feed paused';
    document.getElementById('monDetectedCount').textContent = detectedCount;
    document.getElementById('monRegisteredCount').textContent = activeChickens.length;
    document.getElementById('monMissingCount').textContent = missingCount;
    renderBoundingBoxes('dashDetectBoxes');

    // Readiness Donut
    document.getElementById('donutTotalBirds').textContent = activeChickens.length;
    document.getElementById('legendReadyCount').textContent = readyList.length;
    document.getElementById('legendNotReadyCount').textContent = notReadyCount;
    document.getElementById('legendHarvestedCount').textContent = harvestedChickens.length;
    document.getElementById('readinessDonut').style.background =
      `conic-gradient(#55a66a 0 ${readyPct}%, #e8eee9 ${readyPct}% 100%)`;
    document.getElementById('targetSummaryText').textContent =
      `Weight: ${Number(farm.targetWeight).toFixed(2)} kg · Height: ${Number(farm.targetHeight).toFixed(1)} cm`;

    // Growth chart
    const periodVal = document.getElementById('periodSelect').value;
    renderGrowthChart({
      svgId: 'dashChartSvg',
      yLabelsId: 'dashYLabels',
      xLabelsId: 'dashXLabels',
      tooltipId: 'dashChartTooltip',
      areaId: 'dashChartArea',
      avgId: 'dashChartAvg',
      trendId: 'dashChartTrend',
      noteId: 'dashChartNote',
      periodValue: periodVal,
      metric: 'weight'
    });

    // Connected devices scrollable list
    const devices = getFarmDevices();
    const deviceListEl = document.getElementById('dashDeviceList');
    const iconMap = {
      camera: { cls: 'camera-icon', sym: '▣' },
      compute: { cls: 'pi-icon', sym: '▦' },
      sensor: { cls: 'sensor-icon', sym: '⌁' },
      iot: { cls: 'esp-icon', sym: '⌘' }
    };
    if (!devices.length) {
      deviceListEl.innerHTML = '<div class="empty-state">No devices registered for this farm.</div>';
    } else {
      deviceListEl.innerHTML = devices.map(d => {
        const ic = iconMap[d.type] || iconMap.iot;
        const stCls = d.status === 'Online' ? '' : d.status === 'Offline' ? 'offline' : 'maintenance';
        return `
          <div class="device-row" data-edit-device="${escapeHtml(d.id)}" title="Click to edit or toggle ${escapeHtml(d.name)}">
            <div class="device-icon ${ic.cls}">${ic.sym}</div>
            <div class="device-info">
              <strong>${escapeHtml(d.name)}</strong>
              <span>${escapeHtml(d.role)}</span>
            </div>
            <span class="device-state ${stCls}"><i></i>${escapeHtml(d.status)}</span>
          </div>
        `;
      }).join('');
    }
    const onlineDevs = devices.filter(d => d.status === 'Online').length;
    document.getElementById('dashDeviceSummary').innerHTML =
      `<i></i> ${onlineDevs}/${devices.length} devices online`;

    // Recent Chicken Records Table (filtered)
    const q = document.getElementById('dashSearchInput').value.trim().toLowerCase();
    const statusFilter = document.getElementById('dashStatusFilter').value;
    const filtered = allFarmChickens
      .filter(c => {
        const st = getChickenStatus(c, farm);
        if (statusFilter !== 'all' && st !== statusFilter) return false;
        if (!q) return true;
        return (
          c.trackingId.toLowerCase().includes(q) ||
          c.breed.toLowerCase().includes(q) ||
          (c.notes || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (b.lastDetected || '').localeCompare(a.lastDetected || ''));

    const tbody = document.getElementById('dashRecordsBody');
    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="7"><div class="empty-state">No matching chicken records found.</div></td></tr>';
    } else {
      tbody.innerHTML = filtered.map(c => {
        const st = getChickenStatus(c, farm);
        return `
          <tr>
            <td>
              <button type="button" class="id-link" data-inspect-chicken="${escapeHtml(c.id)}">
                <span class="bird-avatar">🐔</span>
                <strong>${escapeHtml(c.trackingId)}</strong>
              </button>
            </td>
            <td>${escapeHtml(c.breed)} · ${c.ageDays}d</td>
            <td>${Number(c.weight).toFixed(2)} kg</td>
            <td>${Number(c.height).toFixed(1)} cm</td>
            <td>${escapeHtml(formatTimestamp(c.lastDetected))}</td>
            <td><span class="status ${st}">${escapeHtml(statusLabel(st))}</span></td>
            <td class="col-actions">
              <div class="row-actions-group">
                <button type="button" class="row-btn" data-edit-chicken="${escapeHtml(c.id)}">Edit</button>
                <button type="button" class="row-btn danger" data-delete-chicken="${escapeHtml(c.id)}">Delete</button>
                <button type="button" class="row-more" data-row-menu="${escapeHtml(c.id)}" aria-label="More actions">•••</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
    document.getElementById('dashTableCountNote').textContent =
      `Showing ${filtered.length} of ${allFarmChickens.length} records in ${farm.name}`;
  }

  // Rendering: Live Monitoring View
  function renderMonitoringView() {
    const farm = getActiveFarm();
    const active = getFarmChickens(false);
    const threshold = Number(state.settings.confidenceThreshold || 75);
    const tracked = active.filter(c => c.detected && Math.round((c.confidence || 0.9) * 100) >= threshold);

    document.getElementById('cameraSelect').value = state.settings.cameraId || 'CAM-01';
    document.getElementById('confidenceRange').value = threshold;
    document.getElementById('confidenceValLabel').textContent = `${threshold}%`;
    document.getElementById('toggleBoxesBtn').textContent = state.settings.showBoxes ? 'Hide Boxes' : 'Show Boxes';
    document.getElementById('liveStreamToggleBtn').classList.toggle('paused', !state.settings.autoSimulate);
    document.getElementById('liveStreamText').textContent = state.settings.autoSimulate ? 'STREAMING' : 'PAUSED';
    document.getElementById('liveCameraTitle').textContent = `${state.settings.cameraId || 'CAM-01'} · ${farm.name.toUpperCase()}`;
    document.getElementById('liveCameraFps').textContent = state.settings.autoSimulate ? '● LIVE · 24 FPS · YOLOv8n' : '❚❚ STREAM PAUSED';
    document.getElementById('liveConfidenceBadge').textContent = `Min Confidence: ${threshold}%`;
    document.getElementById('liveDetectedCounter').textContent = `${tracked.length} birds tracked in frame`;

    renderBoundingBoxes('liveDetectBoxes');

    const logs = state.feedLog.filter(l => l.farmId === state.activeFarmId);
    const logEl = document.getElementById('liveFeedLog');
    logEl.innerHTML = logs.length
      ? logs.map(l => `
        <div class="feed-log-item">
          <strong>${escapeHtml(l.title)}</strong>
          <span>${escapeHtml(l.time)} · ${escapeHtml(l.detail)}</span>
        </div>
      `).join('')
      : '<div class="empty-state">No detection events logged yet. Click "Run Detection Scan".</div>';

    const tbody = document.getElementById('monitoringTableBody');
    tbody.innerHTML = active.length
      ? active.map(c => `
        <tr>
          <td>
            <button type="button" class="id-link" data-inspect-chicken="${escapeHtml(c.id)}">
              <span class="bird-avatar">🐔</span><strong>${escapeHtml(c.trackingId)}</strong>
            </button>
          </td>
          <td><span class="status ${c.detected ? 'ready' : 'not-ready'}">${c.detected ? 'Detected' : 'Not detected'}</span></td>
          <td>${Math.round((c.confidence || 0.85) * 100)}%</td>
          <td>${Number(c.weight).toFixed(2)} kg</td>
          <td>${Number(c.height).toFixed(1)} cm</td>
          <td>${escapeHtml(formatTimestamp(c.lastDetected))}</td>
          <td class="col-actions">
            <div class="row-actions-group">
              <button type="button" class="row-btn" data-toggle-detect="${escapeHtml(c.id)}">${c.detected ? 'Set Undetected' : 'Mark Detected'}</button>
              <button type="button" class="row-btn" data-edit-chicken="${escapeHtml(c.id)}">Edit</button>
            </div>
          </td>
        </tr>
      `).join('')
      : '<tr><td colspan="7"><div class="empty-state">No active chickens in this farm.</div></td></tr>';
  }

  // Rendering: Full Chicken Records CRUD View
  function renderRecordsView() {
    const farm = getActiveFarm();
    const allFarmChickens = getFarmChickens(true);
    const q = document.getElementById('recordsSearchInput').value.trim().toLowerCase();
    const statusFilter = document.getElementById('recordsStatusFilter').value;
    const detectFilter = document.getElementById('recordsDetectFilter').value;
    const sortBy = document.getElementById('recordsSortSelect').value;

    const filtered = allFarmChickens.filter(c => {
      const st = getChickenStatus(c, farm);
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      if (detectFilter === 'detected' && !c.detected) return false;
      if (detectFilter === 'undetected' && c.detected) return false;
      if (!q) return true;
      return (
        c.trackingId.toLowerCase().includes(q) ||
        c.breed.toLowerCase().includes(q) ||
        (c.notes || '').toLowerCase().includes(q)
      );
    });

    filtered.sort((a, b) => {
      if (sortBy === 'id-asc') return a.trackingId.localeCompare(b.trackingId);
      if (sortBy === 'weight-desc') return Number(b.weight) - Number(a.weight);
      if (sortBy === 'weight-asc') return Number(a.weight) - Number(b.weight);
      if (sortBy === 'height-desc') return Number(b.height) - Number(a.height);
      return (b.lastDetected || '').localeCompare(a.lastDetected || '');
    });

    // Clean selection set of removed IDs
    const validIds = new Set(allFarmChickens.map(c => c.id));
    selectedRecordIds.forEach(id => { if (!validIds.has(id)) selectedRecordIds.delete(id); });

    const tbody = document.getElementById('fullRecordsBody');
    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="11"><div class="empty-state">No records match your filters. Click "+ Add chicken record" to create one.</div></td></tr>';
    } else {
      tbody.innerHTML = filtered.map(c => {
        const st = getChickenStatus(c, farm);
        const checked = selectedRecordIds.has(c.id) ? 'checked' : '';
        return `
          <tr>
            <td class="col-check"><input type="checkbox" class="record-check" data-record-check="${escapeHtml(c.id)}" ${checked}></td>
            <td>
              <button type="button" class="id-link" data-inspect-chicken="${escapeHtml(c.id)}">
                <span class="bird-avatar">🐔</span><strong>${escapeHtml(c.trackingId)}</strong>
              </button>
            </td>
            <td>${escapeHtml(c.breed)}</td>
            <td>${c.ageDays} d</td>
            <td>${Number(c.weight).toFixed(2)} kg</td>
            <td>${Number(c.height).toFixed(1)} cm</td>
            <td><span class="status ${c.detected ? 'ready' : 'not-ready'}">${c.detected ? 'Detected' : 'Missing'}</span></td>
            <td><span class="status health-${escapeHtml(c.healthStatus)}">${escapeHtml(c.healthStatus)}</span></td>
            <td><span class="status ${st}">${escapeHtml(statusLabel(st))}</span></td>
            <td>${escapeHtml(formatTimestamp(c.lastDetected))}</td>
            <td class="col-actions">
              <div class="row-actions-group">
                <button type="button" class="row-btn" data-inspect-chicken="${escapeHtml(c.id)}">View</button>
                <button type="button" class="row-btn" data-edit-chicken="${escapeHtml(c.id)}">Edit</button>
                <button type="button" class="row-btn danger" data-delete-chicken="${escapeHtml(c.id)}">Delete</button>
                <button type="button" class="row-more" data-row-menu="${escapeHtml(c.id)}" aria-label="More actions">•••</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    const selCount = selectedRecordIds.size;
    document.getElementById('selectedCountBadge').textContent = `${selCount} selected`;
    document.getElementById('bulkMarkHarvestedBtn').disabled = selCount === 0;
    document.getElementById('bulkExportBtn').disabled = selCount === 0;
    document.getElementById('bulkDeleteBtn').disabled = selCount === 0;
    document.getElementById('selectAllRecords').checked = filtered.length > 0 && filtered.every(c => selectedRecordIds.has(c.id));
    document.getElementById('fullTableCountNote').textContent = `Showing ${filtered.length} of ${allFarmChickens.length} records`;
  }

  // Rendering: Weight & Height Measurements View
  function renderMeasurementsView() {
    const farm = getActiveFarm();
    const active = getFarmChickens(false);
    const logs = getFarmMeasurements();
    const avgW = active.length ? active.reduce((s, c) => s + Number(c.weight), 0) / active.length : 0;
    const avgH = active.length ? active.reduce((s, c) => s + Number(c.height), 0) / active.length : 0;

    document.getElementById('measAvgWeight').textContent = avgW.toFixed(2);
    document.getElementById('measTargetWeightText').textContent = `Target: ${Number(farm.targetWeight).toFixed(2)} kg`;
    document.getElementById('measAvgHeight').textContent = avgH.toFixed(1);
    document.getElementById('measTargetHeightText').textContent = `Target: ${Number(farm.targetHeight).toFixed(1)} cm`;
    document.getElementById('measTotalLogs').textContent = logs.length;

    const q = document.getElementById('measSearchInput').value.trim().toLowerCase();
    const filtered = logs
      .filter(m => !q || m.trackingId.toLowerCase().includes(q) || m.source.toLowerCase().includes(q) || (m.notes || '').toLowerCase().includes(q))
      .sort((a, b) => b.measuredDate.localeCompare(a.measuredDate));

    const tbody = document.getElementById('measurementsBody');
    tbody.innerHTML = filtered.length
      ? filtered.map(m => `
        <tr>
          <td>${escapeHtml(m.measuredDate)}</td>
          <td><strong>${escapeHtml(m.trackingId)}</strong></td>
          <td>${Number(m.weight).toFixed(2)} kg</td>
          <td>${Number(m.height).toFixed(1)} cm</td>
          <td>${escapeHtml(m.source)}</td>
          <td>${escapeHtml(m.notes || '—')}</td>
          <td class="col-actions">
            <div class="row-actions-group">
              <button type="button" class="row-btn" data-edit-measurement="${escapeHtml(m.id)}">Edit</button>
              <button type="button" class="row-btn danger" data-delete-measurement="${escapeHtml(m.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `).join('')
      : '<tr><td colspan="7"><div class="empty-state">No measurement logs found. Click "+ Log Measurement" to add one.</div></td></tr>';
  }

  // Rendering: Harvest Readiness & Batches View
  function renderHarvestView() {
    const farm = getActiveFarm();
    const active = getFarmChickens(false);
    const readyList = active.filter(c => getChickenStatus(c, farm) === 'ready');
    const validIds = new Set(readyList.map(c => c.id));
    selectedReadyIds.forEach(id => { if (!validIds.has(id)) selectedReadyIds.delete(id); });

    document.getElementById('harvestTargetBanner').innerHTML = `
      <span><strong>Active Targets (${escapeHtml(farm.name)}):</strong> Weight ≥ ${Number(farm.targetWeight).toFixed(2)} kg · Height ≥ ${Number(farm.targetHeight).toFixed(1)} cm</span>
      <span><strong>${readyList.length}</strong> birds ready (${selectedReadyIds.size} selected for batch)</span>
    `;

    const readyBody = document.getElementById('harvestReadyBody');
    readyBody.innerHTML = readyList.length
      ? readyList.map(c => {
        const wPlus = (Number(c.weight) - Number(farm.targetWeight)).toFixed(2);
        const hPlus = (Number(c.height) - Number(farm.targetHeight)).toFixed(1);
        const checked = selectedReadyIds.has(c.id) ? 'checked' : '';
        return `
          <tr>
            <td class="col-check"><input type="checkbox" data-ready-check="${escapeHtml(c.id)}" ${checked}></td>
            <td><strong>${escapeHtml(c.trackingId)}</strong></td>
            <td>${Number(c.weight).toFixed(2)} kg</td>
            <td>${Number(c.height).toFixed(1)} cm</td>
            <td><span class="status ready">+${wPlus} kg / +${hPlus} cm</span></td>
            <td class="col-actions">
              <div class="row-actions-group">
                <button type="button" class="row-btn" data-quick-harvest="${escapeHtml(c.id)}">Mark Harvested</button>
                <button type="button" class="row-btn" data-edit-chicken="${escapeHtml(c.id)}">Edit</button>
              </div>
            </td>
          </tr>
        `;
      }).join('')
      : '<tr><td colspan="6"><div class="empty-state">No birds currently meet harvest criteria. Edit targets or update weights.</div></td></tr>';

    document.getElementById('selectAllReady').checked = readyList.length > 0 && readyList.every(c => selectedReadyIds.has(c.id));

    const batches = state.harvestBatches.filter(b => b.farmId === state.activeFarmId);
    const batchBody = document.getElementById('harvestBatchesBody');
    batchBody.innerHTML = batches.length
      ? batches.map(b => `
        <tr>
          <td><strong>${escapeHtml(b.batchCode)}</strong></td>
          <td>${escapeHtml(b.harvestDate)}</td>
          <td>${b.birdCount}</td>
          <td>${Number(b.totalWeight).toFixed(2)} kg</td>
          <td>${escapeHtml(b.notes || '—')}</td>
          <td class="col-actions">
            <div class="row-actions-group">
              <button type="button" class="row-btn" data-edit-batch="${escapeHtml(b.id)}">Edit</button>
              <button type="button" class="row-btn danger" data-delete-batch="${escapeHtml(b.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `).join('')
      : '<tr><td colspan="6"><div class="empty-state">No harvest batches recorded yet.</div></td></tr>';
  }

  // Rendering: Analytics & Saved Reports View
  function renderAnalyticsView() {
    const metric = document.getElementById('analyticsMetricSelect').value;
    const periodVal = document.getElementById('analyticsPeriodSelect').value;
    renderGrowthChart({
      svgId: 'analyticsChartSvg',
      yLabelsId: 'analyticsYLabels',
      xLabelsId: 'analyticsXLabels',
      tooltipId: 'analyticsChartTooltip',
      areaId: 'analyticsChartArea',
      avgId: 'analyticsAvgVal',
      trendId: 'analyticsTrendVal',
      noteId: 'analyticsSummaryNote',
      periodValue: periodVal,
      metric
    });

    const reports = state.savedReports.filter(r => r.farmId === state.activeFarmId);
    const tbody = document.getElementById('savedReportsBody');
    tbody.innerHTML = reports.length
      ? reports.map(r => `
        <tr>
          <td><strong>${escapeHtml(r.title)}</strong></td>
          <td>${escapeHtml(r.periodLabel)}</td>
          <td>${r.totalBirds}</td>
          <td>${Number(r.avgWeight).toFixed(2)} kg</td>
          <td>${r.readyPct}%</td>
          <td>${escapeHtml(r.createdAt)}</td>
          <td>${escapeHtml(r.notes || '—')}</td>
          <td class="col-actions">
            <div class="row-actions-group">
              <button type="button" class="row-btn" data-edit-report="${escapeHtml(r.id)}">Edit</button>
              <button type="button" class="row-btn danger" data-delete-report="${escapeHtml(r.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `).join('')
      : '<tr><td colspan="8"><div class="empty-state">No saved report snapshots yet. Click "+ Save Report Snapshot".</div></td></tr>';
  }

  // Rendering: Devices View
  function renderDevicesView() {
    const devices = getFarmDevices();
    const grid = document.getElementById('devicesGrid');
    const iconMap = {
      camera: { cls: 'camera-icon', sym: '▣', label: 'Camera' },
      compute: { cls: 'pi-icon', sym: '▦', label: 'Compute' },
      sensor: { cls: 'sensor-icon', sym: '⌁', label: 'Sensor' },
      iot: { cls: 'esp-icon', sym: '⌘', label: 'IoT' }
    };

    if (!devices.length) {
      grid.innerHTML = '<div class="empty-state">No hardware devices added yet. Click "+ Add Device" to register hardware.</div>';
      return;
    }

    grid.innerHTML = devices.map(d => {
      const ic = iconMap[d.type] || iconMap.iot;
      const stCls = d.status === 'Online' ? '' : d.status === 'Offline' ? 'offline' : 'maintenance';
      return `
        <article class="device-card">
          <div class="device-card-head">
            <div class="device-icon ${ic.cls}">${ic.sym}</div>
            <div class="device-info">
              <strong>${escapeHtml(d.name)}</strong>
              <span>${escapeHtml(d.role)}</span>
            </div>
            <span class="device-state ${stCls}"><i></i>${escapeHtml(d.status)}</span>
          </div>
          <div class="device-card-meta">
            <span>Address / Port<strong>${escapeHtml(d.ipAddress || 'N/A')}</strong></span>
            <span>Firmware<strong>${escapeHtml(d.firmware || 'v1.0')}</strong></span>
            <span>Category<strong>${ic.label}</strong></span>
            <span>Last Sync<strong>${escapeHtml(d.lastSync || 'Just now')}</strong></span>
          </div>
          <div class="device-card-actions">
            <button type="button" class="row-btn" data-ping-device="${escapeHtml(d.id)}">Ping</button>
            <button type="button" class="row-btn" data-cycle-device="${escapeHtml(d.id)}">Cycle Status</button>
            <button type="button" class="row-btn" data-edit-device="${escapeHtml(d.id)}">Edit</button>
            <button type="button" class="row-btn danger" data-delete-device="${escapeHtml(d.id)}">Delete</button>
          </div>
        </article>
      `;
    }).join('');
  }

  // Rendering: Settings View
  function renderSettingsView() {
    const farm = getActiveFarm();
    const farmForm = document.getElementById('settingsFarmForm');
    farmForm.farmName.value = farm.name;
    farmForm.houseCode.value = farm.houseCode;
    farmForm.breed.value = farm.breed;
    farmForm.targetWeight.value = Number(farm.targetWeight).toFixed(2);
    farmForm.targetHeight.value = Number(farm.targetHeight).toFixed(1);
    farmForm.capacity.value = farm.capacity;

    const profForm = document.getElementById('settingsProfileForm');
    profForm.adminName.value = state.settings.adminName;
    profForm.adminRole.value = state.settings.adminRole;
    profForm.adminInitials.value = state.settings.adminInitials;
    profForm.autoSimulate.checked = Boolean(state.settings.autoSimulate);
  }

  function renderAll() {
    renderChrome();
    if (state.activeView === 'dashboard') renderDashboard();
    if (state.activeView === 'monitoring') renderMonitoringView();
    if (state.activeView === 'records') renderRecordsView();
    if (state.activeView === 'measurements') renderMeasurementsView();
    if (state.activeView === 'harvest') renderHarvestView();
    if (state.activeView === 'analytics') renderAnalyticsView();
    if (state.activeView === 'devices') renderDevicesView();
    if (state.activeView === 'settings') renderSettingsView();
  }

  // Open Modals for CRUD
  function openChickenModal(chickenId = null) {
    const form = document.getElementById('recordForm');
    const farm = getActiveFarm();
    form.reset();
    if (chickenId) {
      const c = state.chickens.find(item => item.id === chickenId);
      if (!c) return;
      document.getElementById('recordModalTitle').textContent = `Edit ${c.trackingId}`;
      document.getElementById('recordSubmitBtn').textContent = 'Update record';
      form.recordId.value = c.id;
      form.trackingId.value = c.trackingId.replace(/^#/, '');
      form.breed.value = c.breed;
      form.weight.value = Number(c.weight).toFixed(2);
      form.height.value = Number(c.height).toFixed(1);
      form.ageDays.value = c.ageDays;
      form.healthStatus.value = c.healthStatus || 'Healthy';
      form.notes.value = c.notes || '';
      form.detected.checked = Boolean(c.detected);
      form.harvested.checked = Boolean(c.harvested);
    } else {
      const existingNums = state.chickens
        .map(item => Number((item.trackingId.match(/(\d+)$/) || [])[1] || 0))
        .filter(n => !Number.isNaN(n));
      let nextNum = Math.max(24, ...existingNums) + 1;
      while (state.chickens.some(item => item.farmId === farm.id && item.trackingId === `#CHK-${String(nextNum).padStart(3, '0')}`)) {
        nextNum++;
      }
      document.getElementById('recordModalTitle').textContent = 'Add chicken record';
      document.getElementById('recordSubmitBtn').textContent = 'Save record';
      form.recordId.value = '';
      form.trackingId.value = `CHK-${String(nextNum).padStart(3, '0')}`;
      form.breed.value = farm.breed || 'Cobb 500';
      form.ageDays.value = 36;
      form.healthStatus.value = 'Healthy';
      form.detected.checked = true;
      form.harvested.checked = false;
    }
    openModal('recordModal');
  }

  function openInspectModal(chickenId) {
    const c = state.chickens.find(item => item.id === chickenId);
    if (!c) return;
    const farm = getActiveFarm();
    const status = getChickenStatus(c, farm);
    const weightPct = Math.min(100, Math.round((Number(c.weight) / Number(farm.targetWeight)) * 100));
    const heightPct = Math.min(100, Math.round((Number(c.height) / Number(farm.targetHeight)) * 100));
    const logs = state.measurements.filter(m => m.chickenId === c.id).sort((a, b) => b.measuredDate.localeCompare(a.measuredDate));

    document.getElementById('detailModalTitle').textContent = `${c.trackingId} · ${c.breed}`;
    document.getElementById('detailModalBody').innerHTML = `
      <div class="detail-grid">
        <div class="detail-stat"><small>Current Weight</small><strong>${Number(c.weight).toFixed(2)} kg</strong></div>
        <div class="detail-stat"><small>Current Height</small><strong>${Number(c.height).toFixed(1)} cm</strong></div>
        <div class="detail-stat"><small>Status</small><strong><span class="status ${status}">${escapeHtml(statusLabel(status))}</span></strong></div>
      </div>
      <div class="progress-row">
        <div class="progress-row-label"><span>Target Weight (${Number(farm.targetWeight).toFixed(2)} kg)</span><span>${weightPct}%</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${weightPct}%"></div></div>
      </div>
      <div class="progress-row">
        <div class="progress-row-label"><span>Target Height (${Number(farm.targetHeight).toFixed(1)} cm)</span><span>${heightPct}%</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${heightPct}%"></div></div>
      </div>
      <div class="info-pill-box">
        <strong>Age:</strong> ${c.ageDays} days · <strong>Health:</strong> ${escapeHtml(c.healthStatus)} ·
        <strong>Camera:</strong> ${c.detected ? 'Detected' : 'Undetected'} (${Math.round((c.confidence || 0.9) * 100)}%)<br>
        <strong>Notes:</strong> ${escapeHtml(c.notes || 'None')}
      </div>
      <div class="table-wrap table-scroll-dash">
        <table>
          <thead><tr><th>DATE</th><th>WEIGHT</th><th>HEIGHT</th><th>SOURCE</th><th>NOTES</th></tr></thead>
          <tbody>
            ${logs.length
              ? logs.map(l => `<tr><td>${escapeHtml(l.measuredDate)}</td><td>${Number(l.weight).toFixed(2)} kg</td><td>${Number(l.height).toFixed(1)} cm</td><td>${escapeHtml(l.source)}</td><td>${escapeHtml(l.notes || '—')}</td></tr>`).join('')
              : '<tr><td colspan="5"><div class="empty-state">No historical logs yet.</div></td></tr>'}
          </tbody>
        </table>
      </div>
      <div class="modal-actions">
        <button type="button" class="button button-light" id="detailLogMeasBtn">＋ Log Measurement</button>
        <button type="button" class="button button-primary" id="detailEditBtn">✎ Edit Record</button>
        <button type="button" class="button button-danger" id="detailDeleteBtn">🗑 Delete</button>
      </div>
    `;
    document.getElementById('detailLogMeasBtn').onclick = () => {
      closeModal('detailModal');
      openMeasurementModal(null, c.id);
    };
    document.getElementById('detailEditBtn').onclick = () => {
      closeModal('detailModal');
      openChickenModal(c.id);
    };
    document.getElementById('detailDeleteBtn').onclick = () => {
      closeModal('detailModal');
      deleteChickenWithConfirm(c.id);
    };
    openModal('detailModal');
  }

  function deleteChickenWithConfirm(chickenId) {
    const c = state.chickens.find(item => item.id === chickenId);
    if (!c) return;
    askConfirm({
      title: `Delete ${c.trackingId}?`,
      message: `Remove chicken record ${c.trackingId} and its measurement history from ${getActiveFarm().name}?`,
      confirmLabel: 'Delete Record',
      onConfirm: () => {
        state.chickens = state.chickens.filter(item => item.id !== chickenId);
        state.measurements = state.measurements.filter(m => m.chickenId !== chickenId);
        selectedRecordIds.delete(chickenId);
        selectedReadyIds.delete(chickenId);
        saveState();
        renderAll();
        showToast(`Deleted record ${c.trackingId}.`);
      }
    });
  }

  function openTargetModal() {
    const farm = getActiveFarm();
    const form = document.getElementById('targetForm');
    form.targetWeight.value = Number(farm.targetWeight).toFixed(2);
    form.targetHeight.value = Number(farm.targetHeight).toFixed(1);
    openModal('targetModal');
  }

  function openFarmModal(farmId = null) {
    const form = document.getElementById('farmForm');
    form.reset();
    if (farmId) {
      const f = state.farms.find(item => item.id === farmId);
      if (!f) return;
      document.getElementById('farmModalTitle').textContent = `Edit ${f.name}`;
      form.farmId.value = f.id;
      form.elements.name.value = f.name;
      form.houseCode.value = f.houseCode;
      form.breed.value = f.breed;
      form.capacity.value = f.capacity;
      form.location.value = f.location || '';
      form.targetWeight.value = Number(f.targetWeight).toFixed(2);
      form.targetHeight.value = Number(f.targetHeight).toFixed(1);
    } else {
      document.getElementById('farmModalTitle').textContent = 'Add poultry farm';
      form.farmId.value = '';
      form.houseCode.value = `House 0${state.farms.length + 1}`;
      form.breed.value = 'Cobb 500';
      form.capacity.value = 1500;
      form.location.value = 'Main Compound';
      form.targetWeight.value = '2.00';
      form.targetHeight.value = '28.0';
    }
    openModal('farmModal');
  }

  function openMeasurementModal(measurementId = null, preselectChickenId = null) {
    const form = document.getElementById('measurementForm');
    const farmChickens = getFarmChickens(false);
    if (!farmChickens.length) {
      showToast('Add a chicken record first before logging measurements.');
      return;
    }
    form.chickenId.innerHTML = farmChickens
      .map(c => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.trackingId)} (${Number(c.weight).toFixed(2)} kg)</option>`)
      .join('');

    if (measurementId) {
      const m = state.measurements.find(item => item.id === measurementId);
      if (!m) return;
      document.getElementById('measurementModalTitle').textContent = 'Edit measurement log';
      form.measurementId.value = m.id;
      form.chickenId.value = m.chickenId;
      form.weight.value = Number(m.weight).toFixed(2);
      form.height.value = Number(m.height).toFixed(1);
      form.source.value = m.source;
      form.measuredDate.value = m.measuredDate;
      form.notes.value = m.notes || '';
    } else {
      document.getElementById('measurementModalTitle').textContent = 'Log weight & height';
      form.measurementId.value = '';
      const targetId = preselectChickenId && farmChickens.some(c => c.id === preselectChickenId)
        ? preselectChickenId
        : farmChickens[0].id;
      const chosen = farmChickens.find(c => c.id === targetId);
      form.chickenId.value = targetId;
      form.weight.value = Number(chosen.weight).toFixed(2);
      form.height.value = Number(chosen.height).toFixed(1);
      form.source.value = 'Load Cell + Camera';
      form.measuredDate.value = dateKeyDaysAgo(0);
      form.notes.value = '';
    }
    openModal('measurementModal');
  }

  function openDeviceModal(deviceId = null) {
    const form = document.getElementById('deviceForm');
    form.reset();
    if (deviceId) {
      const d = state.devices.find(item => item.id === deviceId);
      if (!d) return;
      document.getElementById('deviceModalTitle').textContent = `Edit ${d.name}`;
      form.deviceId.value = d.id;
      form.name.value = d.name;
      form.type.value = d.type;
      form.status.value = d.status;
      form.role.value = d.role;
      form.ipAddress.value = d.ipAddress || '';
      form.firmware.value = d.firmware || '';
    } else {
      document.getElementById('deviceModalTitle').textContent = 'Add hardware device';
      form.deviceId.value = '';
      form.type.value = 'sensor';
      form.status.value = 'Online';
      form.ipAddress.value = '192.168.1.50';
      form.firmware.value = 'v2.0.0';
    }
    openModal('deviceModal');
  }

  function openBatchModal(batchId = null) {
    const form = document.getElementById('batchForm');
    const preview = document.getElementById('batchSelectedPreview');
    const farm = getActiveFarm();

    if (batchId) {
      const b = state.harvestBatches.find(item => item.id === batchId);
      if (!b) return;
      document.getElementById('batchModalTitle').textContent = `Edit ${b.batchCode}`;
      form.batchId.value = b.id;
      form.batchCode.value = b.batchCode;
      form.harvestDate.value = b.harvestDate;
      form.notes.value = b.notes || '';
      preview.innerHTML = `<strong>${b.birdCount}</strong> birds · Total weight: <strong>${Number(b.totalWeight).toFixed(2)} kg</strong>`;
      openModal('batchModal');
      return;
    }

    const ready = getFarmChickens(false).filter(c => getChickenStatus(c, farm) === 'ready');
    const chosen = selectedReadyIds.size > 0
      ? ready.filter(c => selectedReadyIds.has(c.id))
      : ready;

    if (!chosen.length) {
      showToast('No ready chickens selected or available to harvest.');
      return;
    }

    const totalKg = chosen.reduce((s, c) => s + Number(c.weight), 0);
    document.getElementById('batchModalTitle').textContent = 'Record harvest batch';
    form.batchId.value = '';
    form.batchCode.value = `HRV-2026-${String(state.harvestBatches.length + 1).padStart(2, '0')}`;
    form.harvestDate.value = dateKeyDaysAgo(0);
    form.notes.value = '';
    preview.innerHTML = `Harvesting <strong>${chosen.length}</strong> ready chicken(s) · Total: <strong>${totalKg.toFixed(2)} kg</strong>`;
    openModal('batchModal');
  }

  function openReportModal(reportId = null) {
    const form = document.getElementById('reportForm');
    form.reset();
    if (reportId) {
      const r = state.savedReports.find(item => item.id === reportId);
      if (!r) return;
      document.getElementById('reportModalTitle').textContent = 'Edit saved report';
      form.reportId.value = r.id;
      form.title.value = r.title;
      form.notes.value = r.notes || '';
    } else {
      document.getElementById('reportModalTitle').textContent = 'Save report snapshot';
      form.reportId.value = '';
      form.title.value = `${getActiveFarm().name} Growth Snapshot`;
      form.notes.value = '';
    }
    openModal('reportModal');
  }

  // Export CSV / JSON Helpers
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function exportChickensCsv(list, filename = 'smart-poultry-records.csv') {
    const farm = getActiveFarm();
    const rows = [['Tracking ID', 'Farm', 'Breed', 'Age (days)', 'Weight (kg)', 'Height (cm)', 'Detected', 'Health', 'Harvest Status', 'Last Detected', 'Notes']];
    list.forEach(c => {
      rows.push([
        c.trackingId,
        farm.name,
        c.breed,
        c.ageDays,
        Number(c.weight).toFixed(2),
        Number(c.height).toFixed(1),
        c.detected ? 'Yes' : 'No',
        c.healthStatus,
        statusLabel(getChickenStatus(c, farm)),
        formatTimestamp(c.lastDetected),
        c.notes || ''
      ]);
    });
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    downloadFile(filename, csv, 'text/csv;charset=utf-8;');
    showToast(`Exported ${list.length} record(s) to ${filename}.`);
  }

  // Run Detection Scan Simulation
  function runDetectionScan(manual = true) {
    const farmChickens = getFarmChickens(false);
    if (!farmChickens.length) {
      if (manual) showToast('No active birds to scan in this farm.');
      return;
    }
    const nowIso = new Date().toISOString();
    let updatedCount = 0;
    farmChickens.forEach(c => {
      if (Math.random() > 0.12) {
        c.detected = true;
        c.confidence = Math.min(0.99, Math.max(0.76, (c.confidence || 0.9) + (Math.random() - 0.45) * 0.06));
        c.lastDetected = nowIso;
        updatedCount++;
      }
    });
    const sample = farmChickens[Math.floor(Math.random() * farmChickens.length)];
    pushFeedLog(
      `Frame scan completed (${updatedCount}/${farmChickens.length} detected)`,
      `${sample.trackingId} at ${Number(sample.weight).toFixed(2)} kg · ${Math.round((sample.confidence || 0.9) * 100)}% conf`
    );
    document.getElementById('liveLastScanTime').textContent = `Updated ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
    saveState();
    renderAll();
    if (manual) showToast(`Detection scan completed: ${updatedCount} active birds tracked.`);
  }

  // Form Submissions (CRUD Create / Update)
  document.getElementById('recordForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const farm = getActiveFarm();
    const recordId = form.recordId.value.trim();
    const trackingId = formatTrackingId(form.trackingId.value);
    const weight = Number(form.weight.value);
    const height = Number(form.height.value);
    const ageDays = Number(form.ageDays.value);
    const breed = form.breed.value.trim();
    const healthStatus = form.healthStatus.value;
    const notes = form.notes.value.trim();
    const detected = form.detected.checked;
    const harvested = form.harvested.checked;

    const duplicate = state.chickens.find(
      c => c.farmId === farm.id && c.trackingId.toUpperCase() === trackingId && c.id !== recordId
    );
    if (duplicate) {
      showToast(`Tracking ID ${trackingId} already exists in ${farm.name}.`);
      return;
    }

    const nowIso = new Date().toISOString();
    if (recordId) {
      const target = state.chickens.find(c => c.id === recordId);
      if (!target) return;
      const measurementsChanged = Number(target.weight) !== weight || Number(target.height) !== height;
      Object.assign(target, {
        trackingId,
        breed,
        ageDays,
        weight,
        height,
        healthStatus,
        notes,
        detected,
        harvested,
        lastDetected: nowIso
      });
      if (measurementsChanged) {
        state.measurements.push({
          id: uid('m'),
          farmId: farm.id,
          chickenId: target.id,
          trackingId,
          weight,
          height,
          source: 'Manual Scale',
          measuredDate: dateKeyDaysAgo(0),
          notes: 'Updated via chicken record edit'
        });
      }
      showToast(`Updated record ${trackingId}.`);
    } else {
      const newChicken = {
        id: uid('chk'),
        farmId: farm.id,
        trackingId,
        breed,
        ageDays,
        weight,
        height,
        detected,
        confidence: detected ? 0.94 : 0.68,
        harvested,
        healthStatus,
        notes,
        lastDetected: nowIso
      };
      state.chickens.unshift(newChicken);
      state.measurements.push({
        id: uid('m'),
        farmId: farm.id,
        chickenId: newChicken.id,
        trackingId,
        weight,
        height,
        source: 'Load Cell + Camera',
        measuredDate: dateKeyDaysAgo(0),
        notes: 'Initial registration reading'
      });
      pushFeedLog(`Registered ${trackingId}`, `${weight.toFixed(2)} kg · ${height.toFixed(1)} cm`);
      if (getChickenStatus(newChicken, farm) === 'ready') {
        pushNotification('New Ready Bird', `${trackingId} meets harvest weight and height targets.`, 'success');
      }
      showToast(`Added chicken record ${trackingId}.`);
    }

    saveState();
    closeModal('recordModal');
    renderAll();
  });

  document.getElementById('targetForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const farm = getActiveFarm();
    farm.targetWeight = Number(form.targetWeight.value);
    farm.targetHeight = Number(form.targetHeight.value);
    saveState();
    closeModal('targetModal');
    renderAll();
    showToast(`Targets updated: ${farm.targetWeight.toFixed(2)} kg / ${farm.targetHeight.toFixed(1)} cm.`);
  });

  document.getElementById('farmForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const farmId = form.farmId.value.trim();
    const payload = {
      name: form.elements.name.value.trim(),
      houseCode: form.houseCode.value.trim(),
      breed: form.breed.value.trim(),
      capacity: Number(form.capacity.value),
      location: form.location.value.trim(),
      targetWeight: Number(form.targetWeight.value),
      targetHeight: Number(form.targetHeight.value)
    };

    if (farmId) {
      const target = state.farms.find(f => f.id === farmId);
      if (target) Object.assign(target, payload);
      showToast(`Updated farm "${payload.name}".`);
    } else {
      const newFarm = { id: uid('farm'), ...payload };
      state.farms.push(newFarm);
      state.activeFarmId = newFarm.id;
      // Add starter camera device for new farm
      state.devices.push({
        id: uid('dev'),
        farmId: newFarm.id,
        name: `${newFarm.houseCode} Camera`,
        type: 'camera',
        role: `Camera Module · ${newFarm.houseCode}`,
        status: 'Online',
        ipAddress: '192.168.1.80',
        firmware: 'v2.4.0',
        lastSync: 'Just now'
      });
      showToast(`Created and switched to "${payload.name}".`);
    }

    saveState();
    closeModal('farmModal');
    renderAll();
  });

  document.getElementById('measurementForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const measurementId = form.measurementId.value.trim();
    const chickenId = form.chickenId.value;
    const chicken = state.chickens.find(c => c.id === chickenId);
    if (!chicken) return;

    const weight = Number(form.weight.value);
    const height = Number(form.height.value);
    const source = form.source.value;
    const measuredDate = form.measuredDate.value;
    const notes = form.notes.value.trim();

    if (measurementId) {
      const m = state.measurements.find(item => item.id === measurementId);
      if (m) {
        Object.assign(m, { chickenId, trackingId: chicken.trackingId, weight, height, source, measuredDate, notes });
      }
      showToast(`Updated measurement for ${chicken.trackingId}.`);
    } else {
      state.measurements.push({
        id: uid('m'),
        farmId: state.activeFarmId,
        chickenId,
        trackingId: chicken.trackingId,
        weight,
        height,
        source,
        measuredDate,
        notes
      });
      showToast(`Logged measurement for ${chicken.trackingId}.`);
    }

    // Sync latest measurement onto chicken record
    const chickenLogs = state.measurements
      .filter(m => m.chickenId === chickenId)
      .sort((a, b) => b.measuredDate.localeCompare(a.measuredDate));
    if (chickenLogs.length) {
      chicken.weight = chickenLogs[0].weight;
      chicken.height = chickenLogs[0].height;
      if (chickenLogs[0].measuredDate === dateKeyDaysAgo(0)) {
        chicken.lastDetected = new Date().toISOString();
      }
    }

    saveState();
    closeModal('measurementModal');
    renderAll();
  });

  document.getElementById('deviceForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const deviceId = form.deviceId.value.trim();
    const payload = {
      name: form.name.value.trim(),
      type: form.type.value,
      status: form.status.value,
      role: form.role.value.trim(),
      ipAddress: form.ipAddress.value.trim(),
      firmware: form.firmware.value.trim(),
      lastSync: 'Just now'
    };
    if (deviceId) {
      const d = state.devices.find(item => item.id === deviceId);
      if (d) Object.assign(d, payload);
      showToast(`Updated device "${payload.name}".`);
    } else {
      state.devices.push({ id: uid('dev'), farmId: state.activeFarmId, ...payload });
      showToast(`Added device "${payload.name}".`);
    }
    saveState();
    closeModal('deviceModal');
    renderAll();
  });

  document.getElementById('batchForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const batchId = form.batchId.value.trim();
    const batchCode = form.batchCode.value.trim().toUpperCase();
    const harvestDate = form.harvestDate.value;
    const notes = form.notes.value.trim();

    if (batchId) {
      const b = state.harvestBatches.find(item => item.id === batchId);
      if (b) Object.assign(b, { batchCode, harvestDate, notes });
      showToast(`Updated batch ${batchCode}.`);
    } else {
      const farm = getActiveFarm();
      const ready = getFarmChickens(false).filter(c => getChickenStatus(c, farm) === 'ready');
      const chosen = selectedReadyIds.size > 0
        ? ready.filter(c => selectedReadyIds.has(c.id))
        : ready;
      if (!chosen.length) return;
      const totalWeight = chosen.reduce((s, c) => s + Number(c.weight), 0);
      chosen.forEach(c => { c.harvested = true; });
      state.harvestBatches.unshift({
        id: uid('hb'),
        farmId: state.activeFarmId,
        batchCode,
        harvestDate,
        chickenIds: chosen.map(c => c.id),
        birdCount: chosen.length,
        totalWeight,
        notes
      });
      selectedReadyIds.clear();
      pushNotification('Harvest Batch Recorded', `${batchCode}: ${chosen.length} birds (${totalWeight.toFixed(2)} kg).`, 'success');
      showToast(`Recorded batch ${batchCode} with ${chosen.length} chicken(s).`);
    }
    saveState();
    closeModal('batchModal');
    renderAll();
  });

  document.getElementById('reportForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const reportId = form.reportId.value.trim();
    const title = form.title.value.trim();
    const notes = form.notes.value.trim();

    if (reportId) {
      const r = state.savedReports.find(item => item.id === reportId);
      if (r) Object.assign(r, { title, notes });
      showToast(`Updated report "${title}".`);
    } else {
      const farm = getActiveFarm();
      const active = getFarmChickens(false);
      const ready = active.filter(c => getChickenStatus(c, farm) === 'ready');
      const avgWeight = active.length ? active.reduce((s, c) => s + Number(c.weight), 0) / active.length : 0;
      const readyPct = active.length ? Math.round((ready.length / active.length) * 100) : 0;
      const periodSel = document.getElementById('analyticsPeriodSelect');
      const periodLabel = periodSel.options[periodSel.selectedIndex].textContent;
      state.savedReports.unshift({
        id: uid('rep'),
        farmId: state.activeFarmId,
        title,
        periodLabel,
        totalBirds: active.length,
        avgWeight,
        readyPct,
        createdAt: dateKeyDaysAgo(0),
        notes
      });
      showToast(`Saved report snapshot "${title}".`);
    }
    saveState();
    closeModal('reportModal');
    renderAll();
  });

  document.getElementById('alertForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    pushNotification(form.title.value.trim(), form.message.value.trim(), form.type.value);
    form.reset();
    saveState();
    closeModal('alertModal');
    renderChrome();
    showToast('New alert created.');
  });

  document.getElementById('settingsFarmForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const farm = getActiveFarm();
    farm.name = form.farmName.value.trim();
    farm.houseCode = form.houseCode.value.trim();
    farm.breed = form.breed.value.trim();
    farm.targetWeight = Number(form.targetWeight.value);
    farm.targetHeight = Number(form.targetHeight.value);
    farm.capacity = Number(form.capacity.value);
    saveState();
    renderAll();
    showToast('Farm settings saved and harvest statuses recalculated.');
  });

  document.getElementById('settingsProfileForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    state.settings.adminName = form.adminName.value.trim() || 'Admin User';
    state.settings.adminRole = form.adminRole.value.trim() || 'Farm Administrator';
    state.settings.adminInitials = (form.adminInitials.value.trim() || 'AD').toUpperCase();
    state.settings.autoSimulate = form.autoSimulate.checked;
    saveState();
    switchView(state.activeView);
    showToast('Profile and simulation preferences saved.');
  });

  // Global Event Wiring
  document.getElementById('brandHomeBtn').addEventListener('click', () => switchView('dashboard'));
  document.getElementById('breadcrumbHomeBtn').addEventListener('click', () => switchView('dashboard'));
  document.getElementById('systemStatusBtn').addEventListener('click', () => switchView('devices'));
  document.getElementById('profileBtn').addEventListener('click', () => switchView('settings'));
  document.getElementById('openGuideBtn').addEventListener('click', () => openModal('guideModal'));

  document.getElementById('mobileNavBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('mobile-open');
  });

  document.querySelectorAll('.navigation .nav-item').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      switchView(link.dataset.view);
    });
  });

  document.getElementById('addRecordBtn').addEventListener('click', () => openChickenModal(null));
  document.getElementById('editTargetBtn').addEventListener('click', openTargetModal);
  document.getElementById('harvestEditTargetBtn').addEventListener('click', openTargetModal);
  document.getElementById('addMeasurementBtn').addEventListener('click', () => openMeasurementModal(null));
  document.getElementById('addDeviceBtn').addEventListener('click', () => openDeviceModal(null));
  document.getElementById('createHarvestBatchBtn').addEventListener('click', () => openBatchModal(null));
  document.getElementById('saveReportBtn').addEventListener('click', () => openReportModal(null));

  document.getElementById('exportBtn').addEventListener('click', () => {
    exportChickensCsv(getFarmChickens(true), `${getActiveFarm().houseCode.toLowerCase().replace(/\s+/g, '-')}-chickens.csv`);
  });

  document.getElementById('exportHarvestBatchesBtn').addEventListener('click', () => {
    const batches = state.harvestBatches.filter(b => b.farmId === state.activeFarmId);
    const rows = [['Batch Code', 'Harvest Date', 'Bird Count', 'Total Weight (kg)', 'Notes']];
    batches.forEach(b => rows.push([b.batchCode, b.harvestDate, b.birdCount, Number(b.totalWeight).toFixed(2), b.notes || '']));
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    downloadFile('harvest-batches.csv', csv, 'text/csv;charset=utf-8;');
    showToast(`Exported ${batches.length} harvest batch(es).`);
  });

  document.getElementById('exportJsonReportBtn').addEventListener('click', () => {
    const farm = getActiveFarm();
    const payload = {
      exportedAt: new Date().toISOString(),
      farm,
      chickens: getFarmChickens(true),
      measurements: getFarmMeasurements(),
      devices: getFarmDevices(),
      harvestBatches: state.harvestBatches.filter(b => b.farmId === state.activeFarmId),
      savedReports: state.savedReports.filter(r => r.farmId === state.activeFarmId)
    };
    downloadFile('smart-poultry-report.json', JSON.stringify(payload, null, 2), 'application/json');
    showToast('Exported complete JSON analytics report.');
  });

  // Popover toggles
  document.getElementById('farmSwitcherBtn').addEventListener('click', e => {
    e.stopPropagation();
    togglePopover('farmDropdown', e.currentTarget);
  });
  document.getElementById('openAddFarmBtn').addEventListener('click', () => openFarmModal(null));

  document.getElementById('notificationBtn').addEventListener('click', e => {
    e.stopPropagation();
    togglePopover('notifDropdown', e.currentTarget);
  });
  document.getElementById('addAlertBtn').addEventListener('click', () => openModal('alertModal'));
  document.getElementById('markAllReadBtn').addEventListener('click', () => {
    state.notifications.forEach(n => {
      if (!n.farmId || n.farmId === state.activeFarmId) n.read = true;
    });
    saveState();
    renderChrome();
    showToast('All notifications marked as read.');
  });
  document.getElementById('clearNotifsBtn').addEventListener('click', () => {
    askConfirm({
      title: 'Clear all notifications?',
      message: 'This will remove all alerts for the active farm.',
      confirmLabel: 'Clear Alerts',
      onConfirm: () => {
        state.notifications = state.notifications.filter(n => n.farmId && n.farmId !== state.activeFarmId);
        saveState();
        renderChrome();
        showToast('Notifications cleared.');
      }
    });
  });

  // Panel context menus (•••)
  document.querySelectorAll('[data-menu]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      togglePopover(btn.dataset.menu);
    });
  });

  document.getElementById('menuEditTarget').addEventListener('click', () => openTargetModal());
  document.getElementById('menuRecalcReady').addEventListener('click', () => {
    closeAllPopovers();
    renderAll();
    showToast('All harvest statuses recalculated against active targets.');
  });
  document.getElementById('menuExportReady').addEventListener('click', () => {
    closeAllPopovers();
    const farm = getActiveFarm();
    const ready = getFarmChickens(false).filter(c => getChickenStatus(c, farm) === 'ready');
    exportChickensCsv(ready, 'ready-for-harvest.csv');
  });
  document.getElementById('menuAddDevice').addEventListener('click', () => openDeviceModal(null));
  document.getElementById('menuPingDevices').addEventListener('click', () => {
    closeAllPopovers();
    pingAllFarmDevices();
  });
  document.getElementById('pingAllDevicesBtn').addEventListener('click', pingAllFarmDevices);

  function pingAllFarmDevices() {
    const devs = getFarmDevices();
    devs.forEach(d => { if (d.status === 'Online') d.lastSync = 'Just now'; });
    saveState();
    renderAll();
    const online = devs.filter(d => d.status === 'Online').length;
    showToast(`Pinged ${devs.length} device(s): ${online} online.`);
  }

  // Dashboard / Analytics / Monitoring filters & toggles
  document.getElementById('periodSelect').addEventListener('change', () => renderDashboard());
  document.getElementById('dashSearchInput').addEventListener('input', () => renderDashboard());
  document.getElementById('dashStatusFilter').addEventListener('change', () => renderDashboard());

  document.getElementById('recordsSearchInput').addEventListener('input', () => renderRecordsView());
  document.getElementById('recordsStatusFilter').addEventListener('change', () => renderRecordsView());
  document.getElementById('recordsDetectFilter').addEventListener('change', () => renderRecordsView());
  document.getElementById('recordsSortSelect').addEventListener('change', () => renderRecordsView());

  document.getElementById('measSearchInput').addEventListener('input', () => renderMeasurementsView());
  document.getElementById('analyticsMetricSelect').addEventListener('change', () => renderAnalyticsView());
  document.getElementById('analyticsPeriodSelect').addEventListener('change', () => renderAnalyticsView());

  document.getElementById('dashScanBtn').addEventListener('click', () => runDetectionScan(true));
  document.getElementById('runScanNowBtn').addEventListener('click', () => runDetectionScan(true));

  function toggleSimulation() {
    state.settings.autoSimulate = !state.settings.autoSimulate;
    saveState();
    renderAll();
    showToast(state.settings.autoSimulate ? 'Live camera simulation resumed.' : 'Live camera simulation paused.');
  }
  document.getElementById('dashLiveToggleBtn').addEventListener('click', toggleSimulation);
  document.getElementById('liveStreamToggleBtn').addEventListener('click', toggleSimulation);

  document.getElementById('cameraSelect').addEventListener('change', e => {
    state.settings.cameraId = e.target.value;
    saveState();
    renderAll();
    showToast(`Switched feed to ${e.target.value}.`);
  });

  document.getElementById('toggleBoxesBtn').addEventListener('click', () => {
    state.settings.showBoxes = !state.settings.showBoxes;
    saveState();
    renderAll();
  });

  document.getElementById('confidenceRange').addEventListener('input', e => {
    state.settings.confidenceThreshold = Number(e.target.value);
    saveState();
    renderMonitoringView();
  });

  document.getElementById('captureSnapshotBtn').addEventListener('click', () => {
    const cam = state.settings.cameraId || 'CAM-01';
    const count = getFarmChickens(false).filter(c => c.detected).length;
    pushFeedLog(`Snapshot saved from ${cam}`, `${count} active birds captured`);
    pushNotification('Camera Snapshot Captured', `Saved frame from ${cam} (${count} detected birds).`, 'info');
    saveState();
    renderAll();
    showToast(`Snapshot captured from ${cam}.`);
  });

  document.getElementById('addDetectedBirdBtn').addEventListener('click', () => openChickenModal(null));

  document.getElementById('clearFeedLogBtn').addEventListener('click', () => {
    state.feedLog = state.feedLog.filter(l => l.farmId !== state.activeFarmId);
    saveState();
    renderMonitoringView();
    showToast('Live detection log cleared.');
  });

  // Bulk Actions on Records View
  document.getElementById('selectAllRecords').addEventListener('change', e => {
    const checked = e.target.checked;
    document.querySelectorAll('#fullRecordsBody .record-check').forEach(cb => {
      const id = cb.dataset.recordCheck;
      if (checked) selectedRecordIds.add(id);
      else selectedRecordIds.delete(id);
    });
    renderRecordsView();
  });

  document.getElementById('bulkMarkHarvestedBtn').addEventListener('click', () => {
    if (!selectedRecordIds.size) return;
    let count = 0;
    state.chickens.forEach(c => {
      if (selectedRecordIds.has(c.id)) {
        c.harvested = true;
        count++;
      }
    });
    selectedRecordIds.clear();
    saveState();
    renderAll();
    showToast(`Marked ${count} chicken(s) as harvested.`);
  });

  document.getElementById('bulkExportBtn').addEventListener('click', () => {
    const list = state.chickens.filter(c => selectedRecordIds.has(c.id));
    if (list.length) exportChickensCsv(list, 'selected-chickens.csv');
  });

  document.getElementById('bulkDeleteBtn').addEventListener('click', () => {
    const count = selectedRecordIds.size;
    if (!count) return;
    askConfirm({
      title: `Delete ${count} selected record(s)?`,
      message: 'Selected chicken records and their measurement logs will be permanently deleted.',
      confirmLabel: `Delete ${count} Record(s)`,
      onConfirm: () => {
        state.chickens = state.chickens.filter(c => !selectedRecordIds.has(c.id));
        state.measurements = state.measurements.filter(m => !selectedRecordIds.has(m.chickenId));
        selectedRecordIds.clear();
        saveState();
        renderAll();
        showToast(`Deleted ${count} chicken record(s).`);
      }
    });
  });

  document.getElementById('selectAllReady').addEventListener('change', e => {
    const checked = e.target.checked;
    document.querySelectorAll('#harvestReadyBody [data-ready-check]').forEach(cb => {
      const id = cb.dataset.readyCheck;
      if (checked) selectedReadyIds.add(id);
      else selectedReadyIds.delete(id);
    });
    renderHarvestView();
  });

  // Backup / Import / Reset / Clear in Settings
  document.getElementById('backupExportBtn').addEventListener('click', () => {
    downloadFile('smart-poultry-backup.json', JSON.stringify(state, null, 2), 'application/json');
    showToast('Full system backup exported as JSON.');
  });

  document.getElementById('backupImportInput').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported || !Array.isArray(imported.farms) || !imported.farms.length) {
          throw new Error('Invalid backup format');
        }
        state = { ...createSeedState(), ...imported };
        selectedRecordIds.clear();
        selectedReadyIds.clear();
        saveState();
        switchView(state.activeView || 'dashboard');
        showToast('Backup restored successfully.');
      } catch {
        showToast('Could not import backup: invalid JSON structure.');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('resetDemoBtn').addEventListener('click', () => {
    askConfirm({
      title: 'Reset to Demo Data?',
      message: 'All custom edits will be replaced with the original sample poultry dataset.',
      confirmLabel: 'Reset Data',
      onConfirm: () => {
        state = createSeedState();
        selectedRecordIds.clear();
        selectedReadyIds.clear();
        saveState();
        switchView('dashboard');
        showToast('Demo data restored.');
      }
    });
  });

  document.getElementById('clearAllDataBtn').addEventListener('click', () => {
    askConfirm({
      title: 'Clear active farm records?',
      message: `Delete all chickens, measurements, and batches from ${getActiveFarm().name}?`,
      confirmLabel: 'Clear Farm Data',
      onConfirm: () => {
        const fid = state.activeFarmId;
        state.chickens = state.chickens.filter(c => c.farmId !== fid);
        state.measurements = state.measurements.filter(m => m.farmId !== fid);
        state.harvestBatches = state.harvestBatches.filter(b => b.farmId !== fid);
        state.savedReports = state.savedReports.filter(r => r.farmId !== fid);
        selectedRecordIds.clear();
        selectedReadyIds.clear();
        saveState();
        renderAll();
        showToast('Cleared active farm records.');
      }
    });
  });

  // Delegated Clicks for Dynamic Rows, Cards, Dropdowns, Bounding Boxes
  document.addEventListener('click', e => {
    // Nav shortcuts inside panels/menus
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      closeAllPopovers();
      switchView(navBtn.dataset.nav);
      return;
    }

    // Farm Dropdown actions
    const selectFarmBtn = e.target.closest('[data-select-farm]');
    if (selectFarmBtn) {
      state.activeFarmId = selectFarmBtn.dataset.selectFarm;
      selectedRecordIds.clear();
      selectedReadyIds.clear();
      closeAllPopovers();
      saveState();
      renderAll();
      showToast(`Switched to ${getActiveFarm().name}.`);
      return;
    }

    const editFarmBtn = e.target.closest('[data-edit-farm]');
    if (editFarmBtn) {
      openFarmModal(editFarmBtn.dataset.editFarm);
      return;
    }

    const delFarmBtn = e.target.closest('[data-delete-farm]');
    if (delFarmBtn) {
      const fid = delFarmBtn.dataset.deleteFarm;
      if (state.farms.length <= 1) {
        showToast('At least one farm must remain in the system.');
        return;
      }
      const farmObj = state.farms.find(f => f.id === fid);
      askConfirm({
        title: `Delete "${farmObj?.name}"?`,
        message: 'This removes the farm and all chicken records, measurements, and devices belonging to it.',
        confirmLabel: 'Delete Farm',
        onConfirm: () => {
          state.farms = state.farms.filter(f => f.id !== fid);
          state.chickens = state.chickens.filter(c => c.farmId !== fid);
          state.measurements = state.measurements.filter(m => m.farmId !== fid);
          state.devices = state.devices.filter(d => d.farmId !== fid);
          state.harvestBatches = state.harvestBatches.filter(b => b.farmId !== fid);
          state.savedReports = state.savedReports.filter(r => r.farmId !== fid);
          if (state.activeFarmId === fid) state.activeFarmId = state.farms[0].id;
          saveState();
          renderAll();
          showToast('Farm deleted.');
        }
      });
      return;
    }

    // Notification actions
    const readNotif = e.target.closest('[data-read-notif]');
    if (readNotif) {
      const n = state.notifications.find(item => item.id === readNotif.dataset.readNotif);
      if (n) n.read = true;
      saveState();
      renderChrome();
      return;
    }

    const delNotif = e.target.closest('[data-delete-notif]');
    if (delNotif) {
      state.notifications = state.notifications.filter(item => item.id !== delNotif.dataset.deleteNotif);
      saveState();
      renderChrome();
      return;
    }

    // Chicken inspect / edit / delete / toggle
    const inspectBtn = e.target.closest('[data-inspect-chicken]');
    if (inspectBtn) {
      openInspectModal(inspectBtn.dataset.inspectChicken);
      return;
    }

    const editChk = e.target.closest('[data-edit-chicken]');
    if (editChk) {
      openChickenModal(editChk.dataset.editChicken);
      return;
    }

    const delChk = e.target.closest('[data-delete-chicken]');
    if (delChk) {
      deleteChickenWithConfirm(delChk.dataset.deleteChicken);
      return;
    }

    const toggleDetectBtn = e.target.closest('[data-toggle-detect]');
    if (toggleDetectBtn) {
      const c = state.chickens.find(item => item.id === toggleDetectBtn.dataset.toggleDetect);
      if (c) {
        c.detected = !c.detected;
        c.lastDetected = new Date().toISOString();
        saveState();
        renderAll();
        showToast(`${c.trackingId} marked ${c.detected ? 'Detected' : 'Undetected'}.`);
      }
      return;
    }

    // Row ••• menu trigger
    const rowMenuBtn = e.target.closest('[data-row-menu]');
    if (rowMenuBtn) {
      e.stopPropagation();
      contextRowChickenId = rowMenuBtn.dataset.rowMenu;
      const menu = document.getElementById('rowContextMenu');
      const rect = rowMenuBtn.getBoundingClientRect();
      closeAllPopovers('rowContextMenu');
      menu.classList.add('open');
      menu.setAttribute('aria-hidden', 'false');
      const left = Math.min(window.innerWidth - 205, Math.max(8, rect.right - 190));
      const menuH = 225;
      const top = rect.bottom + menuH > window.innerHeight
        ? Math.max(8, rect.top - menuH)
        : rect.bottom + 4;
      menu.style.left = `${left}px`;
      menu.style.top = `${top}px`;
      return;
    }

    // Row context menu actions
    const rowActionBtn = e.target.closest('[data-row-action]');
    if (rowActionBtn && contextRowChickenId) {
      const action = rowActionBtn.dataset.rowAction;
      const id = contextRowChickenId;
      closeAllPopovers();
      if (action === 'view') openInspectModal(id);
      if (action === 'edit') openChickenModal(id);
      if (action === 'measure') openMeasurementModal(null, id);
      if (action === 'toggle-detect') {
        const c = state.chickens.find(item => item.id === id);
        if (c) {
          c.detected = !c.detected;
          c.lastDetected = new Date().toISOString();
          saveState();
          renderAll();
          showToast(`${c.trackingId} ${c.detected ? 'detected' : 'marked undetected'}.`);
        }
      }
      if (action === 'toggle-harvest') {
        const c = state.chickens.find(item => item.id === id);
        if (c) {
          c.harvested = !c.harvested;
          saveState();
          renderAll();
          showToast(`${c.trackingId} ${c.harvested ? 'marked harvested' : 'restored to active flock'}.`);
        }
      }
      if (action === 'delete') deleteChickenWithConfirm(id);
      return;
    }

    // Measurement CRUD actions
    const editMeas = e.target.closest('[data-edit-measurement]');
    if (editMeas) {
      openMeasurementModal(editMeas.dataset.editMeasurement);
      return;
    }
    const delMeas = e.target.closest('[data-delete-measurement]');
    if (delMeas) {
      const mid = delMeas.dataset.deleteMeasurement;
      askConfirm({
        title: 'Delete measurement log?',
        message: 'Remove this measurement entry from the history?',
        confirmLabel: 'Delete Log',
        onConfirm: () => {
          state.measurements = state.measurements.filter(m => m.id !== mid);
          saveState();
          renderAll();
          showToast('Measurement log deleted.');
        }
      });
      return;
    }

    // Harvest quick & batch CRUD actions
    const quickHarv = e.target.closest('[data-quick-harvest]');
    if (quickHarv) {
      const c = state.chickens.find(item => item.id === quickHarv.dataset.quickHarvest);
      if (c) {
        c.harvested = true;
        saveState();
        renderAll();
        showToast(`${c.trackingId} marked as harvested.`);
      }
      return;
    }
    const editBatch = e.target.closest('[data-edit-batch]');
    if (editBatch) {
      openBatchModal(editBatch.dataset.editBatch);
      return;
    }
    const delBatch = e.target.closest('[data-delete-batch]');
    if (delBatch) {
      const bid = delBatch.dataset.deleteBatch;
      askConfirm({
        title: 'Delete harvest batch?',
        message: 'Remove this batch entry from history (bird records remain preserved)?',
        confirmLabel: 'Delete Batch',
        onConfirm: () => {
          state.harvestBatches = state.harvestBatches.filter(b => b.id !== bid);
          saveState();
          renderAll();
          showToast('Harvest batch deleted.');
        }
      });
      return;
    }

    // Report CRUD actions
    const editRep = e.target.closest('[data-edit-report]');
    if (editRep) {
      openReportModal(editRep.dataset.editReport);
      return;
    }
    const delRep = e.target.closest('[data-delete-report]');
    if (delRep) {
      const rid = delRep.dataset.deleteReport;
      askConfirm({
        title: 'Delete saved report?',
        message: 'Remove this saved analytical snapshot?',
        confirmLabel: 'Delete Report',
        onConfirm: () => {
          state.savedReports = state.savedReports.filter(r => r.id !== rid);
          saveState();
          renderAll();
          showToast('Saved report deleted.');
        }
      });
      return;
    }

    // Device CRUD actions
    const editDev = e.target.closest('[data-edit-device]');
    if (editDev) {
      openDeviceModal(editDev.dataset.editDevice);
      return;
    }
    const pingDev = e.target.closest('[data-ping-device]');
    if (pingDev) {
      const d = state.devices.find(item => item.id === pingDev.dataset.pingDevice);
      if (d) {
        d.lastSync = 'Just now';
        saveState();
        renderAll();
        showToast(`${d.name}: ${d.status} (latency 14 ms).`);
      }
      return;
    }
    const cycleDev = e.target.closest('[data-cycle-device]');
    if (cycleDev) {
      const d = state.devices.find(item => item.id === cycleDev.dataset.cycleDevice);
      if (d) {
        const order = ['Online', 'Maintenance', 'Offline'];
        d.status = order[(order.indexOf(d.status) + 1) % order.length];
        d.lastSync = 'Just now';
        if (d.status !== 'Online') {
          pushNotification('Device Status Changed', `${d.name} switched to ${d.status}.`, 'warning');
        }
        saveState();
        renderAll();
        showToast(`${d.name} is now ${d.status}.`);
      }
      return;
    }
    const delDev = e.target.closest('[data-delete-device]');
    if (delDev) {
      const did = delDev.dataset.deleteDevice;
      const dev = state.devices.find(item => item.id === did);
      askConfirm({
        title: `Delete "${dev?.name}"?`,
        message: 'Remove this hardware device from the active farm?',
        confirmLabel: 'Delete Device',
        onConfirm: () => {
          state.devices = state.devices.filter(item => item.id !== did);
          saveState();
          renderAll();
          showToast('Device removed.');
        }
      });
      return;
    }

    // Close popovers and mobile sidebar when clicking outside
    if (!e.target.closest('.popover-menu') && !e.target.closest('.farm-switcher-wrap') && !e.target.closest('.notif-wrap') && !e.target.closest('.menu-anchor')) {
      closeAllPopovers();
    }
    if (!e.target.closest('#sidebar') && !e.target.closest('#mobileNavBtn')) {
      document.getElementById('sidebar').classList.remove('mobile-open');
    }
  });

  // Checkboxes delegation
  document.addEventListener('change', e => {
    const recCb = e.target.closest('[data-record-check]');
    if (recCb) {
      const id = recCb.dataset.recordCheck;
      if (recCb.checked) selectedRecordIds.add(id);
      else selectedRecordIds.delete(id);
      renderRecordsView();
      return;
    }
    const readyCb = e.target.closest('[data-ready-check]');
    if (readyCb) {
      const id = readyCb.dataset.readyCheck;
      if (readyCb.checked) selectedReadyIds.add(id);
      else selectedReadyIds.delete(id);
      renderHarvestView();
    }
  });

  // Confirm modal & close handlers
  document.getElementById('confirmActionBtn').addEventListener('click', () => {
    const cb = confirmCallback;
    confirmCallback = null;
    closeModal('confirmModal');
    if (typeof cb === 'function') cb();
  });

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeAllPopovers();
      document.querySelectorAll('.modal-backdrop.visible').forEach(m => closeModal(m.id));
      document.getElementById('sidebar').classList.remove('mobile-open');
      return;
    }
    const activeTag = document.activeElement?.tagName;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) return;
    if (document.querySelector('.modal-backdrop.visible')) return;

    if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      openChickenModal(null);
    } else if (e.key === '/') {
      e.preventDefault();
      const targetSearch = state.activeView === 'records'
        ? document.getElementById('recordsSearchInput')
        : state.activeView === 'measurements'
          ? document.getElementById('measSearchInput')
          : document.getElementById('dashSearchInput');
      targetSearch?.focus();
    }
  });

  // Scrollbar & Back-to-Top Logic
  const mainContentEl = document.getElementById('mainContent');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  function updateScrollTopVisibility() {
    const scrolled = mainContentEl.scrollTop > 180 || window.scrollY > 180;
    scrollTopBtn.hidden = !scrolled;
  }

  mainContentEl.addEventListener('scroll', updateScrollTopVisibility);
  window.addEventListener('scroll', updateScrollTopVisibility);
  scrollTopBtn.addEventListener('click', () => {
    mainContentEl.scrollTo({ top: 0, behavior: 'smooth' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Periodic live camera pulse
  liveTimer = setInterval(() => {
    if (!state.settings.autoSimulate) return;
    if (document.querySelector('.modal-backdrop.visible')) return;
    const active = getFarmChickens(false);
    if (!active.length) return;
    const pick = active[Math.floor(Math.random() * active.length)];
    if (pick.detected) {
      pick.confidence = Math.min(0.99, Math.max(0.76, (pick.confidence || 0.9) + (Math.random() - 0.5) * 0.03));
    }
    if (state.activeView === 'dashboard') {
      renderBoundingBoxes('dashDetectBoxes');
    } else if (state.activeView === 'monitoring') {
      renderBoundingBoxes('liveDetectBoxes');
      document.getElementById('liveLastScanTime').textContent =
        `Updated ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
    }
  }, 8000);

  // Hash navigation support
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (VIEW_META[hash] && hash !== state.activeView) {
      switchView(hash);
    }
  });

  // Initialize
  const initialHash = window.location.hash.replace('#', '');
  switchView(VIEW_META[initialHash] ? initialHash : (state.activeView || 'dashboard'));
})();
