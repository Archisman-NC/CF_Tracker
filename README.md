# CF Problem Tracker

A Chrome extension to **bookmark Codeforces problems** for later practice.  
Save problems, view them in the popup, open in a new tab, or delete them.

---

## Features
- Save problems with name + URL  
- View all saved problems in the popup  
- Open problems (`Play`) or delete them (`Delete`)  
- Data synced via `chrome.storage.sync`  

---

## Installation
1. Clone or download this repo.  
2. Go to `chrome://extensions/` in Chrome.  
3. Enable **Developer Mode** → **Load unpacked** → select this folder.  

---

## Usage
1. Open a Codeforces problem.  
2. Click the extension → **Save Problem**.  
3. Manage problems using **Play** or **Delete** buttons.  

---

## Tech
- JavaScript, HTML, CSS  
- Chrome Extensions API (`chrome.storage.sync`, `chrome.runtime.getURL`)  
