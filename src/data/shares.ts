import type { Share } from '../types';

export const PHOTOS = {
  before1: "/9174c07e-c21a-44a3-8f74-77ee3385cd24.jpg",

  after1: "/80fd265a-2456-434b-826d-4ddc21e2cb32.jpg",

  before2: "/6562e2b7-6937-4715-8417-2b7242d019d8.jpg",

  after2: "/ff598497-2ca9-4658-ab85-e3ddb21be1e1.jpg"

};

const day = 24 * 60 * 60 * 1000;
const now = Date.now();

export const DEMO_TOKEN = 'k7Qd2XvR9tLm4ZbA6ePnY1sJ';

export const initialShares: Share[] = [
{
  id: 'shr_01',
  token: DEMO_TOKEN,
  patientName: 'Lena Hoffmann',
  patientEmail: 'lena.hoffmann@web.de',
  beforeUrl: PHOTOS.before1,
  afterUrl: PHOTOS.after1,
  message:
  'Hallo Lena,\n\nwir freuen uns, Ihnen hier Ihre Vorher-Nachher-Fotos zu zeigen. Das Ergebnis ist wirklich schön geworden.\n\nBei Fragen können Sie sich jederzeit gerne an uns wenden.\n\nHerzliche Grüße\nDr. Matin',
  consentConfirmedAt: new Date(now - 2 * day).toISOString(),
  expiryDays: 30,
  sentAt: new Date(now - 2 * day).toISOString(),
  expiresAt: new Date(now + 28 * day).toISOString(),
  openedAt: new Date(now - 1 * day).toISOString()
},
{
  id: 'shr_02',
  token: 'B3mW8uHc5QyT7dRk2XoLe9Vp',
  patientName: 'Tobias Neumann',
  patientEmail: 't.neumann@gmail.com',
  beforeUrl: PHOTOS.before2,
  afterUrl: PHOTOS.after2,
  message:
  'Hallo Tobias,\n\nwir freuen uns, Ihnen hier Ihre Vorher-Nachher-Fotos zu zeigen.\n\nBei Fragen können Sie sich jederzeit gerne an uns wenden.\n\nHerzliche Grüße\nDr. Matin',
  consentConfirmedAt: new Date(now - 5 * 60 * 60 * 1000).toISOString(),
  expiryDays: 60,
  sentAt: new Date(now - 5 * 60 * 60 * 1000).toISOString(),
  expiresAt: new Date(now + 60 * day).toISOString(),
  openedAt: null
},
{
  id: 'shr_03',
  token: 'Zq4Nv6Ty8Rw1Cs3Bd5Fg7Hj9',
  patientName: 'Marie Schäfer',
  patientEmail: 'marie.schaefer@posteo.de',
  beforeUrl: PHOTOS.before1,
  afterUrl: PHOTOS.after1,
  message:
  'Hallo Marie,\n\nwir freuen uns, Ihnen hier Ihre Vorher-Nachher-Fotos zu zeigen.\n\nHerzliche Grüße\nDr. Matin',
  consentConfirmedAt: new Date(now - 44 * day).toISOString(),
  expiryDays: 30,
  sentAt: new Date(now - 44 * day).toISOString(),
  expiresAt: new Date(now - 14 * day).toISOString(),
  openedAt: new Date(now - 43 * day).toISOString()
}];


export const GOOGLE_REVIEW_URL = 'https://www.google.com/search?q=Zahnarztpraxis+Dr.+Matin+Berlin';