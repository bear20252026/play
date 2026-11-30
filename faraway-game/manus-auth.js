// Minimal local replacement for the Manus platform auth module (the original
// manus-auth.js was a Manus-hosted OAuth helper; this deployment is fully static).
// The game itself is unaffected: the account button reports that login is disabled.

const info = (msg) => console.info(`[auth] ${msg}`);

export class ManusAuth {
  static prepare() {
    info('login is disabled in this static deployment');
  }
  static login() {
    info('login is disabled in this static deployment');
    return Promise.resolve(null);
  }
  static logout() {
    info('logout is disabled in this static deployment');
  }
  static get_session() {
    return null;
  }
}
