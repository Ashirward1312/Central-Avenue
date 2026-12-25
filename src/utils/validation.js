/**
 * Validates a 10-digit Indian mobile number (with optional +91 / 91 / 0 prefix).
 * Rejects numbers with invalid length, non-digits, invalid starting digits (< 6),
 * or all-identical digits (e.g. 9999999999).
 */
export function validateIndianPhone(raw) {
  if (!raw || typeof raw !== "string") return false;
  let digits = raw.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.startsWith("91") && digits.length === 12) digits = digits.slice(2);
  else if (digits.startsWith("0") && digits.length === 11) digits = digits.slice(1);

  if (!/^[6-9]\d{9}$/.test(digits)) return false;
  if (/^(\d)\1{9}$/.test(digits)) return false;
  return true;
}
