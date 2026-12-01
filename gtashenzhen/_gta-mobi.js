/*
 * _gta-mobi.js — GTA Shenzhen 的手游化外壳
 *
 * 这个作品原本是「点击锁定鼠标 + WASD + 空格/Shift/Ctrl」的桌面操作：
 * 手机上既没有指针锁，也没有键盘，所以画面能出来但一步都走不了。
 *
 * 这里给它补一套触摸操作（只在手机/平板上生效，桌面完全不变）：
 *   左下摇杆      前进后退左右（合成 KeyW / KeyA / KeyS / KeyD）
 *   右半屏拖动    转视角（在画布上合成「左键按下 + 带 movementX/Y 的 mousemove」，
 *                 正好命中它 input 层里 `e.buttons & 1 && e.target === canvas` 那条分支）
 *   右侧按钮      发射光球 / 上升(空格) / 下降(Ctrl) / 视角V / 宇航员G / 搜索F / 昼夜T
 */
(function () {
  'use strict';

  var isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0;
  var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  var narrow = Math.min(window.innerWidth, window.innerHeight) <= 900;
  if (!isTouch || !coarse || !narrow) return;

  var css = document.createElement('style');
  css.textContent =
    'html,body{overscroll-behavior:none;}' +
    'canvas{touch-action:none!important;}' +
    '*{-webkit-tap-highlight-color:transparent;}' +
    '.gta-pad{position:fixed;z-index:2147483000;touch-action:none;user-select:none;' +
    'font:600 12px/1 -apple-system,"PingFang SC",sans-serif;color:#fff;' +
    'background:rgba(12,16,22,.42);border:1px solid rgba(255,255,255,.34);border-radius:999px;' +
    'display:flex;align-items:center;justify-content:center;backdrop-filter:blur(3px);' +
    'text-shadow:0 1px 3px rgba(0,0,0,.5);}' +
    '.gta-pad:active{background:rgba(255,255,255,.3);}' +
    '#gta-stick{left:16px;bottom:calc(20px + env(safe-area-inset-bottom));width:116px;height:116px;border-radius:50%;}' +
    '#gta-stick i{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;' +
    'border-radius:50%;background:rgba(255,255,255,.72);box-shadow:0 2px 10px rgba(0,0,0,.3);}' +
    /* 右下：发射在最下，升/降并排在上 */
    '#gta-fire{right:16px;bottom:calc(22px + env(safe-area-inset-bottom));width:78px;height:78px;font-size:13px;' +
    'background:rgba(255,120,60,.5);border-color:rgba(255,200,160,.7);}' +
    '#gta-up{right:16px;bottom:calc(110px + env(safe-area-inset-bottom));width:58px;height:58px;}' +
    '#gta-down{right:82px;bottom:calc(110px + env(safe-area-inset-bottom));width:58px;height:58px;}' +
    /* 顶部四个快捷键放在摇杆与发射之间的空档 */
    '#gta-top{left:12px;bottom:calc(148px + env(safe-area-inset-bottom));' +
    'flex-flow:column nowrap;gap:0;border-radius:12px;overflow:hidden;}' +
    '#gta-top b{display:block;padding:7px 10px;font-weight:600;border-bottom:1px solid rgba(255,255,255,.18);}' +
    '#gta-top b:last-child{border-bottom:none;}' +
    /* 原作的桌面 HUD 挪位，避免和摇杆、小地图打架 */
    '@media (max-width: 900px){' +
    '#title{font-size:15px!important;top:calc(8px + env(safe-area-inset-top))!important;left:12px!important;max-width:52vw;}' +
    '#title small{font-size:10px!important;opacity:.75!important;}' +
    '#status{top:calc(44px + env(safe-area-inset-top))!important;left:12px!important;right:auto!important;' +
    'bottom:auto!important;text-align:left!important;background:rgba(0,0,0,.34)!important;font-size:10px!important;' +
    'padding:3px 7px!important;line-height:1.35!important;}' +
    '#minimap{width:92px!important;height:92px!important;right:10px!important;left:auto!important;' +
    'top:calc(8px + env(safe-area-inset-top))!important;bottom:auto!important;border-width:2px!important;' +
    'opacity:.92;}' +
    '#help{display:none!important;}' +
    '#near,#target,#prompt{font-size:11px!important;}' +
    '}' +
    '#gta-hint{position:fixed;left:0;right:0;bottom:calc(300px + env(safe-area-inset-bottom));text-align:center;' +
    'color:#fff;font:12px/1.5 -apple-system,"PingFang SC",sans-serif;text-shadow:0 1px 4px rgba(0,0,0,.65);' +
    'z-index:2147483000;pointer-events:none;opacity:.9;transition:opacity .6s;}';
  document.head.appendChild(css);

  function canvasEl() {
    return document.querySelector('canvas') || document.body;
  }

  function key(code, down) {
    var ev = new KeyboardEvent(down ? 'keydown' : 'keyup', {
      code: code, key: code.replace('Key', '').toLowerCase(), bubbles: true, cancelable: true
    });
    window.dispatchEvent(ev);
    document.dispatchEvent(ev);
  }

  function tapKey(code) {
    key(code, true);
    setTimeout(function () { key(code, false); }, 80);
  }

  function mouseEvt(type, x, y, buttons, dx, dy) {
    var init = {
      bubbles: true, cancelable: true, view: window,
      clientX: x, clientY: y, screenX: x, screenY: y,
      button: 0, buttons: buttons, detail: 1
    };
    if (dx !== undefined) { init.movementX = dx; init.movementY = dy; }
    canvasEl().dispatchEvent(new MouseEvent(type, init));
  }

  /* ---------- 摇杆 ---------- */
  var stick = document.createElement('div');
  stick.id = 'gta-stick';
  stick.className = 'gta-pad';
  stick.innerHTML = '<i></i>';
  var knob = stick.firstChild;
  var stickId = null, R = 40, DEAD = 11;

  function applyStick(dx, dy) {
    var len = Math.hypot(dx, dy);
    var k = Math.min(1, len / R);
    if (len > 0.001) { dx = dx / len * k * R; dy = dy / len * k * R; }
    knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    key('KeyW', dy < -DEAD);
    key('KeyS', dy > DEAD);
    key('KeyD', dx > DEAD);
    key('KeyA', dx < -DEAD);
  }
  function resetStick() {
    knob.style.transform = '';
    ['KeyW', 'KeyA', 'KeyS', 'KeyD'].forEach(function (c) { key(c, false); });
    stickId = null;
  }
  stick.addEventListener('touchstart', function (e) {
    e.preventDefault();
    var t = e.changedTouches[0];
    stickId = t.identifier;
    var r = stick.getBoundingClientRect();
    applyStick(t.clientX - (r.left + r.width / 2), t.clientY - (r.top + r.height / 2));
  }, { passive: false });
  stick.addEventListener('touchmove', function (e) {
    var r = stick.getBoundingClientRect();
    for (var i = 0; i < e.changedTouches.length; i++) {
      var t = e.changedTouches[i];
      if (t.identifier !== stickId) continue;
      e.preventDefault();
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

  /* ---------- 视角拖动 ---------- */
  var lookId = null, lx = 0, ly = 0;
  document.addEventListener('touchstart', function (e) {
    if (e.target.closest && e.target.closest('.gta-pad')) return;
    if (e.target.closest && e.target.closest('#search')) return;
    if (e.touches.length !== 1) return;
    var t = e.touches[0];
    lookId = t.identifier; lx = t.clientX; ly = t.clientY;
    mouseEvt('mousedown', lx, ly, 1);
  }, { passive: true });

  document.addEventListener('touchmove', function (e) {
    if (lookId === null) return;
    for (var i = 0; i < e.touches.length; i++) {
      var t = e.touches[i];
      if (t.identifier !== lookId) continue;
      var dx = t.clientX - lx, dy = t.clientY - ly;
      if (dx || dy) {
        mouseEvt('mousemove', t.clientX, t.clientY, 1, dx, dy);
        lx = t.clientX; ly = t.clientY;
      }
      e.preventDefault();
    }
  }, { passive: false });

  function endLook(e) {
    if (lookId === null) return;
    for (var i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === lookId) {
        mouseEvt('mouseup', lx, ly, 0);
        lookId = null;
      }
    }
  }
  document.addEventListener('touchend', endLook, { passive: true });
  document.addEventListener('touchcancel', endLook, { passive: true });

  /* ---------- 按钮 ---------- */
  function button(id, label, opts) {
    var b = document.createElement('div');
    b.id = id;
    b.className = 'gta-pad';
    b.textContent = label;
    document.body.appendChild(b);
    var downHandler = opts.down, upHandler = opts.up;
    b.addEventListener('touchstart', function (e) {
      e.preventDefault(); e.stopPropagation();
      downHandler && downHandler();
    }, { passive: false });
    ['touchend', 'touchcancel'].forEach(function (type) {
      b.addEventListener(type, function (e) {
        e.preventDefault();
        upHandler && upHandler();
      }, { passive: false });
    });
    return b;
  }

  function mountUi() {
    document.body.appendChild(stick);

    var up = button('gta-up', '升', {
      down: function () { key('Space', true); },
      up: function () { key('Space', false); }
    });
    var down = button('gta-down', '降', {
      down: function () { key('ControlLeft', true); },
      up: function () { key('ControlLeft', false); }
    });
    button('gta-fire', '发射', {
      down: function () {
        window.__mobiFire = true;
        mouseEvt('mousedown', innerWidth / 2, innerHeight / 2, 1);
        setTimeout(function () { window.__mobiFire = false; }, 120);
      },
      up: function () {}
    });

    var top = document.createElement('div');
    top.id = 'gta-top';
    top.className = 'gta-pad';
    [['搜索', 'KeyF'], ['视角', 'KeyV'], ['宇航员', 'KeyG'], ['昼夜', 'KeyT']].forEach(function (pair) {
      var b = document.createElement('b');
      b.textContent = pair[0];
      b.addEventListener('touchstart', function (e) {
        e.preventDefault(); e.stopPropagation();
        tapKey(pair[1]);
      }, { passive: false });
      top.appendChild(b);
    });
    document.body.appendChild(top);

    var hint = document.createElement('div');
    hint.id = 'gta-hint';
    hint.textContent = '左下摇杆走 · 右侧滑动看四周 · 发射点亮城市';
    document.body.appendChild(hint);
    setTimeout(function () { hint.style.opacity = '0'; }, 6000);

    /* 电脑键位提示在手机上没意义，收起来 */
    var ch = document.getElementById('clickhint');
    if (ch) ch.style.display = 'none';
    var help = document.getElementById('help');
    if (help) help.style.display = 'none';
  }

  if (document.body) mountUi();
  else document.addEventListener('DOMContentLoaded', mountUi);

  window.__gtaMobi = { key: key, tapKey: tapKey, mouseEvt: mouseEvt };
})();
