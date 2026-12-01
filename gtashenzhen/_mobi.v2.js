/*
 * _mobi.js — 手机端交互适配垫片
 *
 * 两种模式，由 script 标签的 data-mobi 属性指定：
 *   data-mobi="mouse"      原作品只监听 mousedown / mousemove / wheel，
 *                          这里把单指触摸合成鼠标事件、双指捏合合成 wheel。
 *   data-mobi="touchonly"  原作品已用 pointer 事件，只需保证手指拖动不被浏览器
 *                          当成页面滚动/双击缩放吞掉。
 *
 * 只影响触摸设备；桌面鼠标行为完全不变。
 */
(function () {
  'use strict';

  var script = document.currentScript;
  var mode = (script && script.getAttribute('data-mobi')) || 'touchonly';
  var isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0;
  var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  // 页面级：禁止下拉刷新 / 橡皮筋 / 双击放大 / 长按选中
  var style = document.createElement('style');
  style.textContent =
    'html,body{overscroll-behavior:none;-webkit-text-size-adjust:100%;}' +
    'canvas{touch-action:none!important;}' +
    '*{-webkit-tap-highlight-color:transparent;}' +
    'body{-webkit-user-select:none;user-select:none;}';
  document.head.appendChild(style);

  var narrow = Math.min(window.innerWidth, window.innerHeight) <= 900;
  if (!isTouch || !coarse || !narrow) return;

  document.documentElement.setAttribute('data-mobi-shim', mode);

  // 双指缩放兜底：阻止 Safari 的页面级缩放
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); }, { passive: false });

  if (mode !== 'mouse') return;

  var lastX = 0, lastY = 0;
  var dragging = false;
  var pinchDist = 0;
  var target = null;

  function pointOf(t) {
    return { x: t.clientX, y: t.clientY };
  }

  function mouse(type, x, y, buttons) {
    var el = target || document.elementFromPoint(x, y) || document.body;
    var ev = new MouseEvent(type, {
      bubbles: true, cancelable: true, view: window,
      clientX: x, clientY: y, screenX: x, screenY: y,
      button: 0, buttons: buttons, detail: 1
    });
    el.dispatchEvent(ev);
    // 有些例子把监听挂在 document / window 上（bubbles 已覆盖），
    // 极少数挂在 canvas 自身上且不冒泡，这里补一次直接派发。
    var c = document.querySelector('canvas');
    if (c && c !== el && !el.contains(c) && !c.contains(el)) c.dispatchEvent(ev);
  }

  function dist(a, b) {
    var dx = a.x - b.x, dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function center(a, b) {
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }

  function wheel(x, y, deltaY) {
    var el = document.elementFromPoint(x, y) || document.querySelector('canvas') || document.body;
    var ev = new WheelEvent('wheel', {
      bubbles: true, cancelable: true, view: window,
      clientX: x, clientY: y, deltaX: 0, deltaY: deltaY, deltaMode: 0
    });
    el.dispatchEvent(ev);
  }

  document.addEventListener('touchstart', function (e) {
    var t = e.touches;
    if (t.length === 1) {
      var p = pointOf(t[0]);
      lastX = p.x; lastY = p.y;
      target = e.target;
      dragging = true;
      mouse('mousedown', p.x, p.y, 1);
    } else if (t.length === 2) {
      dragging = false;
      pinchDist = dist(pointOf(t[0]), pointOf(t[1]));
    }
  }, { passive: false });

  document.addEventListener('touchmove', function (e) {
    var t = e.touches;
    if (t.length === 1 && dragging) {
      e.preventDefault();
      var p = pointOf(t[0]);
      lastX = p.x; lastY = p.y;
      mouse('mousemove', p.x, p.y, 1);
    } else if (t.length === 2) {
      e.preventDefault();
      var d = dist(pointOf(t[0]), pointOf(t[1]));
      if (pinchDist > 0 && d > 0) {
        var c = center(pointOf(t[0]), pointOf(t[1]));
        // 张开手指 => 拉近镜头（wheel deltaY 为负），符合常见 3D 例子的手感
        wheel(c.x, c.y, (pinchDist - d) * 2.2);
      }
      pinchDist = d;
    }
  }, { passive: false });

  function end(e) {
    if (dragging) {
      dragging = false;
      mouse('mouseup', lastX, lastY, 0);
    }
    pinchDist = 0;
  }
  document.addEventListener('touchend', end, { passive: true });
  document.addEventListener('touchcancel', end, { passive: true });

  // 双击缩放兜底
  var lastTap = 0;
  document.addEventListener('touchend', function (e) {
    var now = Date.now();
    if (now - lastTap < 320) e.preventDefault();
    lastTap = now;
  }, { passive: false });
})();
