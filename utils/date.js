export const isExpired = (isoDate, ref = new Date()) =>
  new Date(isoDate) < ref; // Compare une date iso avec la date de référence
