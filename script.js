@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

:root {
  --bg: #f4f7fb;
  --panel: #ffffff;
  --button: #f0f3f8;
  --button-hover: #e3eaf3;
  --text: #17243a;
  --muted: #8491a5;
  --accent: #167bd8;
  --operator: #e5f0fc;
  --border: #e9eef5;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  padding: 24px 14px;
  display: flex;
  justify-content: center;
  align-items: center;
  background:
    radial-gradient(circle at top, #e2efff, transparent 50%),
    var(--bg);
  color: var(--text);
  font-family: 'Inter', sans-serif;
}

.app {
  width: 100%;
  max-width: 430px;
  padding: 23px;
  border: 1px solid var(--border);
  border-radius: 28px;
  background: var(--panel);
  box-shadow: 0 20px 60px rgba(30,70,120,.10);
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 35px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-icon {
  width: 45px;
  height: 45px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg,#31b9df,#2879df);
  color: white;
  font-size: 25px;
  font-weight: 800;
}

.brand h1 {
  font-size: 21px;
  letter-spacing: 1px;
}

.brand p {
  margin-top: 4px;
  font-size: 9px;
  letter-spacing: 2px;
  color: var(--muted);
}

.header-actions {
  display: flex;
  gap: 9px;
}

button {
  border: none;
  color: var(--text);
  font-family: inherit;
  cursor: pointer;
  transition: .2s ease;
  -webkit-tap-highlight-color: transparent;
}

button:active {
  transform: scale(.94);
}

.header-actions button {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--button);
  font-size: 20px;
}

.display-section {
  min-height: 145px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 15px 5px;
  text-align: right;
}

.mode-row {
  display: flex;
  justify-content: space-between;
  color: var(--accent);
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: 700;
}

.expression {
  min-height: 30px;
  margin-top: 18px;
  color: var(--muted);
  font-size: 17px;
  overflow-wrap: anywhere;
}

.result-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.display {
  min-width: 0;
  font-size: clamp(36px,10vw,52px);
  font-weight: 700;
  overflow-wrap: anywhere;
}

#copyBtn {
  background: transparent;
  color: var(--muted);
  font-size: 23px;
}

.calculator-tools {
  display: flex;
  gap: 8px;
  margin: 20px 0 13px;
}

.calculator-tools button {
  flex: 1;
  padding: 11px 5px;
  border-radius: 10px;
  background: var(--button);
  color: var(--muted);
  font-size: 10px;
  font-weight: 700;
}

.scientific-grid {
  display: none;
  grid-template-columns: repeat(4,1fr);
  gap: 9px;
  margin-bottom: 12px;
}

.scientific-grid.active {
  display: grid;
}

.scientific-grid button {
  min-height: 43px;
  border-radius: 11px;
  background: #edf5fd;
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
}

.main-grid {
  display: grid;
  grid-template-columns: repeat(4,1fr);
  gap: 10px;
}

.main-grid button {
  min-height: 62px;
  border-radius: 17px;
  background: var(--button);
  font-size: 20px;
  font-weight: 600;
  box-shadow: 0 2px 5px rgba(30,50,80,.04);
}

.main-grid button:hover,
.scientific-grid button:hover {
  background: var(--button-hover);
}

.main-grid .utility {
  color: var(--accent);
  font-size: 15px;
}

.main-grid .operator {
  background: var(--operator);
  color: var(--accent);
  font-size: 24px;
}

.main-grid .equal {
  background: linear-gradient(135deg,#32b9df,#2879df);
  color: white;
  font-size: 26px;
}

footer {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-top: 25px;
  color: var(--muted);
  font-size: 8px;
  letter-spacing: 1px;
}

.ai-button {
  position: fixed;
  right: 22px;
  bottom: 25px;
  width: 62px;
  height: 62px;
  border-radius: 50%;
  background: linear-gradient(135deg,#35c8e9,#3989ff);
  color: white;
  font-size: 25px;
  font-weight: 800;
  box-shadow: 0 8px 25px rgba(45,130,220,.25);
  z-index: 10;
}

.history-panel {
  position: fixed;
  inset: 0 0 0 auto;
  width: min(340px,90%);
  padding: 25px;
  background: white;
  border-left: 1px solid var(--border);
  z-index: 20;
  transform: translateX(105%);
  transition: .3s;
  overflow-y: auto;
}

.history-panel.open {
  transform: translateX(0);
}

.history-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 25px;
}

.history-header button {
  background: var(--button);
  border-radius: 8px;
  padding: 9px 12px;
}

#historyList p {
  color: var(--muted);
  font-size: 14px;
}

@media(max-width:380px) {
  .app { padding: 16px; }
  .main-grid { gap: 7px; }
  .main-grid button { min-height: 55px; }
}
