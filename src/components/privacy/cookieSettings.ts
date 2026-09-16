export const openCookieSettings = () => {
  window.dispatchEvent(new Event('calyptix:open-cookie-settings'))
}
