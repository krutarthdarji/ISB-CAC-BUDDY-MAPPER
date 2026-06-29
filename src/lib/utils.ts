/**
 * Validates whether an email is a valid ISB Hyderabad student email.
 * Format: firstName_lastName_pgp2027@isb.edu
 * - compulsorily @isb.edu
 * - exactly 2 underscores
 * - last name can be a dot (.) or number as well
 * - pgp2027 or pgp followed by numbers/dot has to be there after 2nd underscore and before @
 */
export function validateIsbEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  if (!normalized.endsWith('@isb.edu')) return false;
  
  const localPart = normalized.split('@')[0];
  const parts = localPart.split('_');
  if (parts.length !== 3) return false;
  
  const [firstName, lastName, thirdPart] = parts;
  if (!firstName || !lastName || !thirdPart) return false;
  
  // First name should be alphabetic or alphanumeric
  if (!/^[a-z0-9]+$/.test(firstName)) return false;
  
  // Last name can be alphabetic, numbers or dot (.)
  if (!/^[a-z0-9.]+$/.test(lastName)) return false;
  
  // Third part must be exactly pgp2027
  if (thirdPart !== 'pgp2027') return false;
  
  return true;
}

/**
 * Parses names from email (e.g. krutarth_darji_pgp2027@isb.edu -> Krutarth Darji)
 */
export function parseNameFromEmail(email: string): string {
  try {
    const localPart = email.trim().toLowerCase().split('@')[0];
    const parts = localPart.split('_');
    if (parts.length >= 2) {
      const first = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
      const lastPart = parts[1];
      if (lastPart === '.' || !lastPart) {
        return first;
      }
      const last = lastPart.charAt(0).toUpperCase() + lastPart.slice(1);
      return `${first} ${last}`;
    }
  } catch (e) {}
  return '';
}
