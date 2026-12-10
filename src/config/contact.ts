/** Agency contact channels used across the site. */
export const PHONE = "+33 9 60 41 94 87";
export const PHONE_HREF = "tel:+33960419487";
export const WHATSAPP = "+33 7 58 80 35 16";
export const WHATSAPP_URL = "https://wa.me/33758803516";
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
export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAPS_PLACE)}`;
export const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(MAPS_PLACE)}&z=16&output=embed`;

export const SOCIAL = {
  facebook: "https://www.facebook.com/Eurobanglatravels/",
  instagram: "https://instagram.com/eurobanglatravels",
  youtube: "https://youtube.com/@eurobanglatravels",
  x: "https://x.com/eurobanglatravel",
};
