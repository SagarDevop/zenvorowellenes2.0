/**
 * Utility functions for input sanitization and ReDoS protection
 */
const escapeRegex = (str) => {
  if (!str || typeof str !== 'string') return '';
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

const sanitizeSearchQuery = (rawInput, maxLength = 50) => {
  if (!rawInput || typeof rawInput !== 'string') return null;
  const trimmed = rawInput.trim();
  if (trimmed.length === 0) return null;
  const truncated = trimmed.slice(0, maxLength);
  return escapeRegex(truncated);
};

module.exports = {
  escapeRegex,
  sanitizeSearchQuery
};
