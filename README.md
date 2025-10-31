# Public IP Injector (Chrome Extension)

คำอธิบาย (ไทย):
- ส่วนขยายนี้จะดึง public IP ของเครื่องจากบริการสาธารณะ แล้วแทรกเข้าไปใน element ที่ระบุบนหน้าเว็บที่กำหนด

ไฟล์สำคัญ:
- `manifest.json` - กำหนด extension
- `content_script.js` - สคริปต์ที่รันบนหน้าเว็บทุกหน้า; จะอ่านการตั้งค่าจาก `chrome.storage.sync` แล้วทำงานเฉพาะหน้าที่ตรงกับ pattern
- `options.html` / `options.js` - หน้า options ให้เพิ่มคู่ (URL pattern, element id)

วิธีใช้งาน (Load unpacked / temporary install):

Chrome / Edge
1. เปิด Chrome หรือ Edge → chrome://extensions (หรือ edge://extensions)
2. เปิด Developer mode
3. เลือก "Load unpacked" แล้วชี้ไปที่โฟลเดอร์นี้ (`cx-auto-ip`)
4. เปิดหน้า options โดยคลิก "Details" แล้วคลิก "Extension options" หรือเปิดไฟล์ `options.html` ผ่านหน้า extension
5. เพิ่มรายการ: ใส่ URL / pattern (เช่น `example.com` หรือ `https://example.com/path`) และใส่ `element id` ของ element ที่ต้องการให้แทรก IP (เช่น `input-ip`)

Firefox
1. เปิด about:debugging#/runtime/this-firefox
2. คลิก "Load Temporary Add-on..."
3. เลือกไฟล์ `manifest.json` ในโฟลเดอร์นี้ (`d:\natthp49\workshops\cx-auto-ip\manifest.json`)
4. หน้า extension จะติดตั้งชั่วคราว (หายเมื่อปิด Firefox)
5. ไปที่หน้า options (เมนู Extensions → Public IP Injector → Preferences) หรือเปิด `options.html` ผ่านหน้า extension แล้วเพิ่มรายการ pattern + element id

Notes on compatibility
- The manifest includes a Firefox (Gecko) id so the extension can be loaded as a temporary add-on in Firefox.
- Edge uses the same Chrome-style extension system, so the same unpacked folder works.
- The content script uses `chrome.storage.sync` and `chrome.*` APIs which are supported in Chrome, Edge and Firefox WebExtensions (Firefox provides `chrome` compatibility layer). If you prefer the standard `browser.*` promise-based API in Firefox we can add the official webextension-polyfill.

หมายเหตุการแมตช์ URL:
- ระบบใช้การตรวจสอบแบบ substring: ถ้า URL ปัจจุบันมีข้อความที่คุณใส่ไว้ (หรือ hostname ตรงกัน) จะถือว่า match
- คุณสามารถใส่รูปแบบเต็มของ URL ก็ได้ เช่น `https://example.com/page` เพื่อให้แมตช์เฉพาะหน้านั้น

พฤติกรรมการแทรก:
- หาก element เป็น `<input>` หรือ `<textarea>` จะตั้งค่า `value` และยิง event `input` ด้วย
- หากเป็น tag อื่น ๆ จะใส่เป็น `textContent`
- หาก element ยังไม่โหลด จะมี retry แบบสั้น ๆ (สูงสุด ~5 วินาที)

ข้อเสนอแนะถัดไป:
- เพิ่มการแมตช์แบบ regex หรือ wildcard
- เพิ่มปุ่มใน action/popup เพื่อดึง IP ใหม่ด้วยมือ

ถ้าต้องการให้ผมเพิ่มฟีเจอร์หรือลองทดสอบกับหน้าเว็บที่คุณมี ให้ส่งตัวอย่าง URL และ element id มาได้เลย
