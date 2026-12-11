

export function getToday() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' });
}