/** All values here are visible in the browser. Use the SHA-256 hash only. */
export const wedding = {
  title: 'Amelia & Oliver',
  titleLines: ['Amelia', '& Oliver'],
  monogram: 'A&O',
  titleCaption: 'The wedding of',
  subtitle: 'Guest Entry Verification',
  approvedHash: import.meta.env.VITE_APPROVED_QR_HASH ?? '',
  counterEnabled: true,
  soundEnabled: false,
  vibrationEnabled: true,
  theme: {
    paper: '#fbf7f1',
    surface: '#fffdf9',
    ink: '#302327',
    muted: '#6e5e60',
    accent: '#6a293e',
    gold: '#9b7150',
    border: '#e7dbd0',
    blush: '#f5eae3',
    hero: '#271219',
    heroText: '#fff6eb',
  },
}
