SMART POULTRY MONITORING DASHBOARD — INTERACTIVE FRONT-END PROTOTYPE

Files:
- index.html: dashboard structure
- style.css: visual design and responsive layout
- script.js: front-end interactions

How to run:
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open index.html with Live Server, or open it directly in a browser.

Working prototype interactions:
- Add a chicken record (adds a row to the table).
- Edit target weight and height (updates displayed harvest statuses).
- Export visible chicken records to CSV.
- Change the analytics period selector.
- Notification and navigation controls show feedback.
- Other preview links and option buttons show prototype messages.

This is still a front-end prototype. Data is temporary and held only in the current page.
It does not connect to Flask, MySQL, YOLOv8n, ByteTrack, Raspberry Pi, ESP32, camera,
or load-cell hardware. Refreshing the page resets added records and changed targets.
All initial dashboard figures and charts are illustrative sample data.
