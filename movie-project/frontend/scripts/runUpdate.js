
import 'dotenv/config';
import { updatePosters } from './updatePosters.js';

const key = process.env.FANART_API_KEY;
if (!key) {
  console.error('Missing FANART_API_KEY in environment');
  process.exit(1);
}

updatePosters(key)
  .then(() => console.log('Done'))
  .catch(err => { console.error(err); process.exit(1); });