Telegram Disappearing Photos (Web Extension)
A Chrome/Edge extension designed to force the "View-Once" (TTL) property on photos sent via Telegram Web A.

How it Works
The extension injects a script into the Telegram Web environment that:

Intercepts Webpack Modules: It hooks into the internal Telegram media upload functions (inputMediaUploadedPhoto).

Forces TTL: It automatically injects a ttlSeconds: 1 attribute into the media object whenever a photo is uploaded through the extension's pipeline.

Simulation: It triggers the native attachment workflow (Ctrl+U) to ensure the file is processed correctly by Telegram's internal state.

Features
Automatic View-Once: Automatically sets a 1-second timer for sent photos.

Native Integration: Uses Telegram's own upload pipeline to avoid account flags.

Manifest V3: Built with the latest Chrome extension standards.

Project Structure
manifest.json: Extension metadata and permissions.

background.js: Service worker for background tasks.

content.js: Acts as a bridge between the extension and the page.

injected.js: The core logic that manipulates Telegram's internal Webpack modules.

Installation (Developer Mode)
Clone this repository:

Bash

git clone https://github.com/guilhermetborges/disappearing-telegram.git
Open your browser (Chrome or Edge) and navigate to chrome://extensions/.

Enable "Developer mode" in the top right corner.

Click "Load unpacked" and select the project folder.

Refresh your Telegram Web (Version A) tab.

Usage
Once installed, the extension monitors the upload process. When a photo is sent through the supported methods, the script will automatically set the ttlSeconds to 1, making it a disappearing photo.

Note: This extension is specifically designed for Telegram Web A (web.telegram.org/a/).

Technical Details
The script searches for Webpack modules containing inputMediaUploadedPhoto and ttlSeconds. It wraps the original function to modify the arguments on the fly:

JavaScript

media.ttlSeconds = 1;
Disclaimer
This is a proof-of-concept tool. Use it at your own risk. Automating or modifying the behavior of web applications can violate terms of service.
