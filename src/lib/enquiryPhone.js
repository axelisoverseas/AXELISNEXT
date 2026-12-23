// PhDPays enquiries go to the AdviseAI number. Every other page keeps the site's own number.
const PHD_PHONE = '+91 8970224250';

export function isPhdPage(pathname) {
  return pathname === '/phdpays';
}

/** The number to show on this page. `sitePhone` is the site-wide number. */
export function enquiryPhone(pathname, sitePhone) {
  return isPhdPage(pathname) ? PHD_PHONE : sitePhone;
}
