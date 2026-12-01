// Minimal local replacement for the Manus platform auth module (the original
// manus-auth.js was a Manus-hosted OAuth helper; this deployment is fully static).
// The game itself is unaffected: the account button reports that login is disabled.
// NOTE: every method must return a promise-like / object, because the game chains
// `.then()` and reads `.status` on the results.

const info = (msg) => console.info(`[auth] ${msg}`);
const OFFLINE = Object.freeze({ status: 'offline' });

export class ManusAuth {
  static prepare() {
    info('login is disabled in this static deployment');
    return Promise.resolve(OFFLINE);
  }
  static login() {
    info('login is disabled in this static deployment');
    return Promise.resolve(OFFLINE);
  }
  static logout() {
    info('logout is disabled in this static deployment');
    return Promise.resolve(OFFLINE);
  }
  static get_session() {
    return OFFLINE;
  }
}
