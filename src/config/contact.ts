/** Agency contact channels used across the site. */
export const BOOKING_LINES = ["+33 7 58 80 35 16", "+33 7 53 90 18 13"].map((number) => {
  const digits = number.replace(/\D/g, "");
  return { number, href: "tel:+" + digits, whatsapp: "https://wa.me/" + digits };
});

export const { number: PHONE, href: PHONE_HREF, whatsapp: WHATSAPP_URL } = BOOKING_LINES[0];
export const LANDLINE = "+33 9 60 41 94 87";
export const LANDLINE_HREF = "tel:" + LANDLINE.replaceAll(" ", "");
export const EMAIL = "eurobanglatravel@yahoo.com";
export const EMAIL_HREF = `mailto:${EMAIL}`;

export const ADDRESS = { street: "65 Rue Louis Blanc", postalCode: "75010", city: "Paris", country: "FR" };

/*
 * The agency on Google Maps. "EuroBangla Travels" is the name on its Google Business listing
 * (https://share.google/zY5HhLRNDLwz2B8vc); searching that name with the address opens the listing
 * itself, with its hours and photos, instead of a pin on the street.
 */
const MAPS_PLACE = `EuroBangla Travels, ${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}`;
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_PLACE)}`;
export const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(MAPS_PLACE)}&z=16&output=embed`;

export const SOCIAL = {
  facebook: "https://www.facebook.com/Eurobanglatravels/",
  instagram: "https://instagram.com/eurobanglatravels",
  youtube: "https://youtube.com/@eurobanglatravels",
  x: "https://x.com/eurobanglatravel",
};
