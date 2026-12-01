/*
 * _mobi-fps.js — 第一人称 / 指针锁作品的手游化外壳
 *
 * 面向只支持「点击锁定鼠标 + WASD」的桌面作品（oil-paint、painted-valley 等）。
 * 手机上指针锁不可用，键盘也不存在，所以这里补一套触摸控制：
 *
 *   单指拖动        视角（合成右键拖拽，这些作品的 input 层在右键按下时就读 movement）
 *   左下虚拟摇杆    前后左右行走（合成 KeyW / KeyA / KeyS / KeyD 的 keydown / keyup）
 *   双击            跳跃（合成 Space）
 *
 * 只在触摸设备上生效，桌面行为完全不变。
 */
(function () {
  'use strict';

  // 只在「粗指针」设备（手机 / 平板）上接管；带触摸屏的桌面笔电保持原样
  var isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0;
  var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  // 窄屏 + 粗指针才算手机：宽屏（哪怕笔电带触摸屏）一律不接管，避免桌面多出摇杆
  var narrow = Math.min(window.innerWidth, window.innerHeight) <= 900;
  if (!isTouch || !coarse || !narrow) return;

  var canvas = null;
  function findCanvas() {
    canvas = canvas || document.querySelector('canvas');
    return canvas;
  }

  var style = document.createElement('style');
  style.textContent =
    'html,body{overscroll-behavior:none;}' +
    'canvas{touch-action:none!important;}' +
    '*{-webkit-tap-highlight-color:transparent;}' +
    '#mobi-stick{position:fixed;left:20px;bottom:24px;width:118px;height:118px;border-radius:50%;' +
    'background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.35);z-index:2147483000;' +
    'touch-action:none;backdrop-filter:blur(2px);}' +
    '#mobi-stick i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;' +
    'border-radius:50%;background:rgba(255,255,255,.75);box-shadow:0 2px 10px rgba(0,0,0,.25);}' +
    '#mobi-hint{position:fixed;left:0;right:0;bottom:150px;text-align:center;color:#fff;font:12px/1.5 -apple-system,sans-serif;' +
    'text-shadow:0 1px 4px rgba(0,0,0,.6);z-index:2147483000;pointer-events:none;opacity:.85;transition:opacity .6s;}';
  document.head.appendChild(style);

  // ---- 视角：合成右键拖拽（这些作品在右键按下时用 movementX/Y 转头） ----
  var lookId = null, lookX = 0, lookY = 0;

  function mouseEvt(type, x, y, button, buttons, dx, dy) {
    var el = findCanvas() || document.body;
    var init = {
      bubbles: true, cancelable: true, view: window,
      clientX: x, clientY: y, screenX: x, screenY: y,
      button: button, buttons: buttons, detail: 1
    };
    if (dx !== undefined) { init.movementX = dx; init.movementY = dy; }
    el.dispatchEvent(new MouseEvent(type, init));
  }

  // ---- 移动：合成键盘 ----
  var held = new Set();
  function key(code, down) {
    if (down === held.has(code)) return;
    if (down) held.add(code); else held.delete(code);
    var e = new KeyboardEvent(down ? 'keydown' : 'keyup', {
      code: code, key: code.replace('Key', '').toLowerCase(), bubbles: true, cancelable: true
    });
    window.dispatchEvent(e);
    document.dispatchEvent(e);
  }

  var stick = document.createElement('div');
  stick.id = 'mobi-stick';
  stick.innerHTML = '<i></i>';
  var knob = stick.firstChild;
  var stickId = null;
  var R = 42;

  function applyStick(dx, dy) {
    var len = Math.hypot(dx, dy);
    var k = Math.min(1, len / R);
    if (len > 0.001) { dx = dx / len * k * R; dy = dy / len * k * R; }
    knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    var dead = 12;
    var fwd = dy < -dead, back = dy > dead, right = dx > dead, left = dx < -dead;
    key('KeyW', fwd); key('KeyS', back); key('KeyD', right); key('KeyA', left);
  }

  function resetStick() {
    knob.style.transform = '';
    ['KeyW', 'KeyA', 'KeyS', 'KeyD'].forEach(function (c) { key(c, false); });
    stickId = null;
  }

  stick.addEventListener('touchstart', function (e) {
    e.preventDefault();
    stickId = e.changedTouches[0].identifier;
    var r = stick.getBoundingClientRect();
    lookX = e.changedTouches[0].clientX - (r.left + r.width / 2);
    lookY = e.changedTouches[0].clientY - (r.top + r.height / 2);
    applyStick(lookX, lookY);
  }, { passive: false });

  stick.addEventListener('touchmove', function (e) {
    for (var i = 0; i < e.changedTouches.length; i++) {
      var t = e.changedTouches[i];
      if (t.identifier !== stickId) continue;
      e.preventDefault();
      var r = stick.getBoundingClientRect();
      applyStick(t.clientX - (r.left + r.width / 2), t.clientY - (r.top + r.height / 2));
    }
  }, { passive: false });

  ['touchend', 'touchcancel'].forEach(function (type) {
    stick.addEventListener(type, function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === stickId) resetStick();
      }
    }, { passive: true });
  });

  // ---- 全屏视角拖动 ----
  var lastTap = 0;

  document.addEventListener('touchstart', function (e) {
    if (e.target === stick || stick.contains(e.target)) return;
    if (e.touches.length !== 1) return;
    var t = e.touches[0];
    lookId = t.identifier;
    window.__mobiLook = true;
    document.body.classList.add('playing');
    lookX = t.clientX; lookY = t.clientY;
    mouseEvt('mousedown', t.clientX, t.clientY, 2, 2);   // 右键按下 => 进入转头状态
    var now = Date.now();
    if (now - lastTap < 320) {
      // 双击跳跃
      key('Space', true);
      setTimeout(function () { key('Space', false); }, 90);
    }
    lastTap = now;
  }, { passive: true });

  document.addEventListener('touchmove', function (e) {
    if (lookId === null) return;
    for (var i = 0; i < e.touches.length; i++) {
      var t = e.touches[i];
      if (t.identifier !== lookId) continue;
      var dx = t.clientX - lookX, dy = t.clientY - lookY;
      if (dx || dy) {
        mouseEvt('mousemove', t.clientX, t.clientY, 2, 2, dx, dy);
        lookX = t.clientX; lookY = t.clientY;
      }
      e.preventDefault();
    }
  }, { passive: false });

  function endLook(e) {
    if (lookId === null) return;
    for (var i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === lookId) {
        mouseEvt('mouseup', lookX, lookY, 2, 0);
        lookId = null;
        window.__mobiLook = false;
      }
    }
  }
  document.addEventListener('touchend', endLook, { passive: true });
  document.addEventListener('touchcancel', endLook, { passive: true });


  // 手机上去掉「W A S D / Shift / Space」这类桌面键位提示，避免和摇杆、提示条打架
  function hideDesktopHints() {
    var re = /W\s*A\s*S\s*D|Shift to sprint|Click to walk|Space jump|Arrow keys|拖动看四周/i;
    var all = document.body.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.id === 'mobi-stick' || el.id === 'mobi-hint' || el.contains(stick)) continue;
      if (el.children.length === 0 && el.textContent && el.textContent.length < 260 && re.test(el.textContent)) {
        el.style.display = 'none';
      }
    }
  }

  // ---- 挂上摇杆与提示 ----
  function mount() {
    if (!document.body) return setTimeout(mount, 200);
    document.body.appendChild(stick);
    var hint = document.createElement('div');
    hint.id = 'mobi-hint';
    hint.textContent = '单指拖动看四周 · 左下摇杆行走 · 双击跳';
    document.body.appendChild(hint);
    setTimeout(function () { hint.style.opacity = '0'; }, 5200);
    setTimeout(hideDesktopHints, 1200);
    setTimeout(hideDesktopHints, 6000);
  }
  mount();

  window.__mobiFps = { key: key, held: held };
})();
