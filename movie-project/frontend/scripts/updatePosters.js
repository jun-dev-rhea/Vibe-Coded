#!/usr/bin/env node
import 'dotenv/config';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }

export async function updatePosters(apiKey, options = {}){
  const { skipIfHasRealPoster = true, delayMs = 300 } = options;
  if (!apiKey) throw new Error('Missing Fanart API key');

  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const DB = path.resolve(__dirname, '../db.json');
  const raw = await fs.readFile(DB, 'utf8');
  const data = JSON.parse(raw);
  const movies = data.movies || [];

  for (const movie of movies){
    if (!movie.imdb_id) continue;
    //if (skipIfHasRealPoster && movie.poster_url && !movie.poster_url.includes('placeholder.com')) continue;

    const url = `https://webservice.fanart.tv/v3/movies/${encodeURIComponent(movie.imdb_id)}?api_key=${encodeURIComponent(apiKey)}`;
    try{
      const res = await fetch(url);
      if (!res.ok){
        console.warn(`Fanart ${res.status} for ${movie.title}`);
        await sleep(delayMs);
        continue;
      }
      const body = await res.json();
      console.log(body);
      // Prefer `movieposter` if available, then try other poster collections.
      const poster = body.movieposter?.[0]?.url || body.hdmovielogo?.[0]?.url || body.hdmovieposter?.[0]?.url || body.moviebackground?.[0]?.url || body.moviethumb?.[0]?.url || body.movielogo?.[0]?.url;
      if (poster){
        movie.poster_url = poster;
        console.log(`Updated ${movie.title} -> ${poster}`);
      } else {
        console.warn(`No poster for ${movie.title}`);
      }
    } catch(err){
      console.error(`Error for ${movie.title}:`, err?.message || err);
    }
    await sleep(delayMs);
  }

  await fs.writeFile(DB + '.tmp', JSON.stringify(data, null, 2), 'utf8');
  await fs.rename(DB + '.tmp', DB);
}

export default updatePosters;
