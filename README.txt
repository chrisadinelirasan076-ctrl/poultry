SMART POULTRY MONITORING DASHBOARD — FULL INTERACTIVE FRONT-END CRUD SYSTEM

Files:
- index.html: multi-view dashboard structure, interactive modals, popovers, and controls
- style.css: visual design, custom scrollbars, sticky table headers, and responsive layout
- script.js: persistent localStorage store, full CRUD operations, charts, and simulation

How to run:
1. Open the folder in VS Code.
2. Open index.html with Live Server, or open index.html directly in any modern browser.

Implemented features & CRUD workflows:
- Farms / Poultry Houses: Switch farms, create, edit, and delete farm locations.
- Chicken Records: Create, search, filter, sort, inspect details, update, bulk-mark harvested, export CSV, and delete records.
- Weight & Height Logs: Create, filter, edit, and delete individual measurement readings with live growth analytics updates.
- Harvest Readiness & Batches: Edit target weight/height criteria, track ready birds, and create, edit, or delete harvest batches.
- Live Monitoring: Interactive camera detection bounding boxes (click to inspect/edit), AI confidence slider, scan trigger, snapshot capture, and live detection log.
- Analytics & Reports: Dynamic SVG line chart (7d/14d/30d/all, weight/height) with hover tooltips plus create/edit/delete saved report snapshots and JSON export.
- Device Status: Add, ping, cycle Online/Maintenance/Offline state, edit, and delete IoT/camera devices.
- Notifications, User Guide, Profile & Settings: Create/read/clear alerts, edit admin profile, export/import full JSON backups, and reset demo data.
- Scrollbars: Custom scrollbars on sidebar, main workspace (with Back-to-Top button), sticky-header tables, device list, notification center, and modal forms.
