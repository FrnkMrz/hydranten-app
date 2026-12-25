/**
 * Einreichen direkt aus der Bearbeiten-Seite: bereinigte Fotos als Pull Request ins Quell-Repo.
 *
 * Ablauf (GitHub-REST-API, api.github.com erlaubt Abrufe aus dem Browser):
 *   1. Stand und Dateiliste des Hauptzweigs lesen (schon vorhandene Fotos fallen weg)
 *   2. Fotos parallel als Blobs hochladen (UPLOAD_CONCURRENCY gleichzeitig)
 *   3. ein Commit mit allen Dateien unter photos/<art>/<name>, darauf ein Zweig
 *   4. Pull Request auf den Hauptzweig öffnen
 * Mit requestId lassen sich vorhandene PRs und Zweige nach einem Abbruch wiederaufnehmen.
 * Angemeldet wird mit einem Fine-grained-Token der einreichenden Person (nur dieses Repo,
 * Contents und Pull requests: Read and write). Der Pull Request gehört damit dieser Person,
 * die Freigabe-Prüfung beim Veröffentlichen bleibt unverändert.
 * Reine Logik ohne DOM; fetch wird übergeben (testbar).
 */
import { KIND_LABELS_DE, KINDS, parseRepo } from './core.js';

export class SubmitError extends Error {}

/** So viele Fotos gleichzeitig hochladen (25 Fotos: wenige Sekunden statt einer Minute). */
export const UPLOAD_CONCURRENCY = 3;

/**
 * Wartezeiten (ms) vor erneuten Versuchen, wenn GitHub einen Schreibschritt vorübergehend ablehnt
 * (422 beim Anlegen von Git-Objekten, 429, 5xx, Ratenlimit, Netzfehler). Blobs, Bäume und Commits sind
 * inhaltsadressiert: ein wiederholter Versuch legt nichts doppelt an.
 */
export const RETRY_DELAYS_MS = Object.freeze([1000, 3000, 8000]);

/** Token grob prüfen (Fine-grained „github_pat_…“ GitHub App „ghu_…“ oder klassisch „ghp_…“); liefert den bereinigten Token oder null. */
export function parseToken(text) {
  if (typeof text !== 'string') return null;
  const t = text.trim();
  return /^((?:github_pat|ghu)_[A-Za-z0-9_]{20,255}|ghp_[A-Za-z0-9]{30,255})$/.test(t) ? t : null;
}

/** Bytes → Base64 (ohne Buffer, läuft im Browser und in Node). */
export function bytesToBase64(bytes) {
  let bin = '';
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) bin += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  return btoa(bin);
}

/** Titel des Pull Requests, z. B. „Fotos: 3 × Hydrant, 1 × Feuerwache“. */
export function pullRequestTitle(files) {
  const counts = KINDS.map((k) => [k, files.filter((f) => f.kind === k).length]).filter(([, n]) => n);
  const parts = counts.map(([k, n]) => `${n} × ${KIND_LABELS_DE[k]}`);
  return `${files.length === 1 ? 'Foto' : 'Fotos'}: ${parts.join(', ')}`;
}

/** Zweigname aus Zeitpunkt und Zufall, z. B. foto/20261206-141530-a1b2. */
export function branchName(now = new Date(), rand = Math.random) {
  const p = (n) => String(n).padStart(2, '0');
  const stamp = `${now.getUTCFullYear()}${p(now.getUTCMonth() + 1)}${p(now.getUTCDate())}-${p(now.getUTCHours())}${p(now.getUTCMinutes())}${p(now.getUTCSeconds())}`;
  const suffix = Math.floor(rand() * 0x10000).toString(16).padStart(4, '0');
  return `foto/${stamp}-${suffix}`;
}

/** GitHubs eigene Begründung aus der Antwort (message und errors), kurz. */
export function githubDetail(data) {
  if (!data || typeof data !== 'object') return '';
  const parts = [];
  if (typeof data.message === 'string' && data.message) parts.push(data.message);
  for (const e of Array.isArray(data.errors) ? data.errors : []) {
    const t = typeof e === 'string' ? e : e?.message || [e?.resource, e?.field, e?.code].filter(Boolean).join(' ');
    if (t) parts.push(t);
  }
  return parts.join(' – ').slice(0, 300);
}

const isRateLimit = (status, data) => (status === 403 || status === 429) && /rate limit|abuse|secondary/i.test(data?.message ?? '');

/** Lohnt ein erneuter Versuch? (vorübergehende Ablehnung, nicht fehlende Rechte) */
export function isRetryable(status, data) {
  return status === 0 || status === 422 || status === 429 || status >= 500 || isRateLimit(status, data);
}

/** Meldung bei HTTP 401: Token abgelaufen, widerrufen oder falsch (Fine-grained-Tokens laufen nach ihrer Frist ab). */
export const TOKEN_EXPIRED_DE =
  'Der GitHub-Token gilt nicht mehr: abgelaufen, widerrufen oder falsch kopiert. GitHub-Tokens laufen nach der beim ' +
  'Anlegen gewählten Frist ab (oft 90 Tage oder 1 Jahr). So geht es weiter: oben „GitHub-Zugang“ öffnen, ' +
  '„Token bei GitHub anlegen“ tippen (oder bei GitHub unter Einstellungen → Developer settings → Fine-grained tokens ' +
  'den alten Token mit „Regenerate token“ verlängern), den neuen Token einfügen und „Übernehmen“. Danach erneut einreichen.';

function messageFor(status, what, data) {
  const detail = githubDetail(data);
  const tail = detail ? ` GitHub: „${detail}“` : '';
  if (isRateLimit(status, data)) return `GitHub bremst gerade (zu viele Anfragen, ${what}). Bitte einige Minuten warten und erneut einreichen.${tail}`;
  if (status === 401) return TOKEN_EXPIRED_DE;
  if (status === 403 || status === 404) {
    return `Kein Zugriff (${what}). Der Token braucht Zugriff auf genau dieses Repo mit „Contents“ und „Pull requests“: Read and write. Bei einer Organisation muss sie Fine-grained-Tokens erlauben bzw. den Token freigeben.${tail}`;
  }
  return `GitHub meldet Fehler ${status} (${what}).${tail}`;
}

/** Lizenz aus publisher.json im Hauptzweig (für den Vermerk im Pull Request); null, wenn nicht lesbar. */
async function readLicense(api, base) {
  try {
    const res = await api('GET', `/contents/publisher.json?ref=${encodeURIComponent(base)}`, null, 'publisher.json lesen');
    if (!res.ok || typeof res.data?.content !== 'string') return null;
    const bin = atob(res.data.content.replace(/\s/g, ''));
    const json = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    return typeof json.license === 'string' && /^[A-Za-z0-9.+-]{1,40}$/.test(json.license) ? json.license : null;
  } catch {
    return null;
  }
}

/**
 * Kleiner Zugang zur GitHub-REST-API eines Repos (auch für die Seite „Meine Fotos“).
 * api: ein Abruf; apiRetry: bei vorübergehender Ablehnung erneut; get: lesend, wirft bei Fehler.
 * Option raw: Dateiinhalt als Bytes statt JSON (z. B. /git/blobs/<sha>).
 * @param {{ token:string, repo:string, fetch?:typeof fetch, sleep?:(ms:number)=>Promise<void> }} o  token und repo schon geprüft
 */
export function githubApi({ token: tok, repo, fetch: fetchImpl = globalThis.fetch, sleep = (ms) => new Promise((r) => setTimeout(r, ms)) }) {
  const api = async (method, path, body, what, { raw = false } = {}) => {
    let res;
    try {
      res = await fetchImpl(`https://api.github.com/repos/${repo}${path}`, {
        method,
        headers: {
          accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
          authorization: `Bearer ${tok}`,
          'x-github-api-version': '2022-11-28',
          ...(body ? { 'content-type': 'application/json' } : {})
        },
        ...(body ? { body: JSON.stringify(body) } : {})
      });
    } catch {
      const fail = () => new SubmitError(`Keine Verbindung zu GitHub (${what}). Netz prüfen und erneut versuchen.`);
      return { status: 0, ok: false, data: null, retryAfterS: null, fail };
    }
    const data = res.status === 204 ? null : raw && res.ok ? new Uint8Array(await res.arrayBuffer()) : await res.json().catch(() => null);
    const retryAfterS = Number(res.headers?.get?.('retry-after')) || null;
    if (!res.ok) console.warn(`GitHub ${method} ${path}: ${res.status}`, data); // Einzelheiten für die Fehlersuche
    return {
      status: res.status,
      ok: res.ok,
      data,
      retryAfterS,
      fail: () => Object.assign(new SubmitError(messageFor(res.status, what, data)), { tokenInvalid: res.status === 401 })
    };
  };
  /** Wie api, aber bei vorübergehender Ablehnung bis zu RETRY_DELAYS_MS.length-mal erneut (nur inhaltsadressierte Schritte). */
  const apiRetry = async (method, path, body, what, opts) => {
    for (let attempt = 0; ; attempt++) {
      const res = await api(method, path, body, what, opts);
      if (res.ok || attempt >= RETRY_DELAYS_MS.length || !isRetryable(res.status, res.data)) return res;
      await sleep(Math.min(Math.max(RETRY_DELAYS_MS[attempt], (res.retryAfterS ?? 0) * 1000), 60000));
    }
  };
  /** Lesender Abruf: Netzfehler als Meldung statt still. */
  const get = async (path, what, opts) => {
    const res = await apiRetry('GET', path, null, what, opts);
    if (!res.ok) throw res.fail();
    return res;
  };
  return { api, apiRetry, get };
}

/**
 * Reicht Dateien als Pull Request ein.
 * @param {object} o
 * @param {string} o.token
 * @param {string} o.repo                 "konto/repo"
 * @param {Array<{kind:string, name:string, bytes:Uint8Array}>} o.files
 * @param {string} [o.requestId]  stabile Hex-ID für Wiederaufnahme desselben Auftrags nach Netzabbruch
 * @param {typeof fetch} [o.fetch]
 * @param {Date} [o.now]
 * @param {(msg:string)=>void} [o.progress]
 * @param {()=>Promise<void>} [o.beforeUpload]  Freigabe prüfen, wenn kein Versuch wiederaufgenommen wird
 * @param {(ms:number)=>Promise<void>} [o.sleep]  Warten vor erneuten Versuchen (testbar)
 * @returns {Promise<{ url:string, number:number, branch:string, added:string[], existing:string[] }>}
 */
export async function submitPhotos({
  token,
  repo,
  files,
  rightsConfirmed = false,
  via = 'die Bearbeiten-Seite von open-object-photos',
  requestId = null,
  fetch: fetchImpl = globalThis.fetch,
  now = new Date(),
  progress = () => {},
  beforeUpload = async () => {},
  sleep = (ms) => new Promise((r) => setTimeout(r, ms))
}) {
  const tok = parseToken(token);
  if (!tok) throw new SubmitError('Kein gültiger GitHub-Token eingetragen.');
  const r = parseRepo(repo);
  if (!r) throw new SubmitError('Quell-Repo bitte in der Form konto/repo angeben.');
  if (!files?.length) throw new SubmitError('Keine Fotos zum Einreichen.');
  if (typeof via !== 'string' || via.length > 80 || !/^[\p{L}\p{N} ._-]+$/u.test(via)) {
    throw new SubmitError('Ungültige Herkunftsangabe für den Pull Request.');
  }
  if (requestId !== null && (typeof requestId !== 'string' || !/^[a-f0-9]{16,64}$/i.test(requestId))) {
    throw new SubmitError('Ungültige Auftrags-ID für die wiederaufnehmbare Einreichung.');
  }
  if (rightsConfirmed !== true) {
    throw new SubmitError('Bitte zuerst bestätigen, dass du die Fotos selbst aufgenommen hast und sie unter der Lizenz des Verzeichnisses freigibst.');
  }
  for (const f of files) {
    if (!KINDS.includes(f.kind)) throw new SubmitError(`Unbekannte Art "${f.kind}"`);
    if (!/^[A-Za-z0-9_-]+\.jpg$/.test(f.name)) throw new SubmitError(`Ungültiger Dateiname "${f.name}"`);
  }

  const { api, apiRetry, get } = githubApi({ token: tok, repo: r, fetch: fetchImpl, sleep });

  progress('Verbinde mit GitHub …');
  const info = await get('', 'Repo lesen');
  const base = info.data?.default_branch || 'main';
  const ref = await get(`/git/ref/heads/${encodeURIComponent(base)}`, 'Hauptzweig lesen');
  const baseSha = ref.data.object.sha;
  const commit = await get(`/git/commits/${baseSha}`, 'Stand lesen');
  const license = await readLicense(api, base);
  const baseTree = commit.data.tree.sha;

  const branch = requestId ? `foto/${requestId.toLowerCase()}` : branchName(now);
  const findPullRequest = async () => {
    if (!requestId) return null;
    const [owner] = r.split('/');
    const query = new URLSearchParams({ head: `${owner}:${branch}`, base, state: 'all' });
    const response = await get(`/pulls?${query}`, 'vorhandene Einreichung suchen');
    return Array.isArray(response.data) ? response.data.find((pull) => pull.head?.ref === branch) ?? null : null;
  };
  // A branch or a PR number alone does not confirm which files arrived.
  async function reconcile(priorPull) {
    progress(`Einreichung #${priorPull.number} wiedergefunden …`);
    const pullFiles = new Set();
    for (let page = 1; page <= 30; page++) {
      const result = await get(`/pulls/${priorPull.number}/files?per_page=100&page=${page}`, 'Dateiliste der Einreichung lesen');
      if (!Array.isArray(result.data)) throw new SubmitError('GitHub hat keine gültige Dateiliste für die vorhandene Einreichung geliefert.');
      for (const file of result.data) if (typeof file?.filename === 'string' && file.status !== 'removed') pullFiles.add(file.filename);
      if (result.data.length < 100) break;
      if (page === 30) throw new SubmitError('Die Dateiliste der vorhandenen Einreichung ist zu groß zum sicheren Wiederaufnehmen.');
    }
    const added = files.filter((f) => pullFiles.has(`photos/${f.kind}/${f.name}`)).map((f) => f.name);
    const existing = files.filter((f) => !pullFiles.has(`photos/${f.kind}/${f.name}`)).map((f) => f.name);
    return {
      url: priorPull.html_url,
      number: priorPull.number,
      branch,
      added,
      existing,
      state: priorPull.state,
      merged: Boolean(priorPull.merged_at),
      resumed: true
    };
  }

  const priorPull = await findPullRequest();
  if (priorPull) return reconcile(priorPull);

  // Schon vorhandene Dateien (gleicher Name = gleicher Inhalt, der Name enthält eine Prüfsumme) auslassen.
  const tree = await get(`/git/trees/${baseTree}?recursive=1`, 'Dateiliste lesen');
  const present = new Set((tree.data?.tree ?? []).map((t) => t.path));
  const existing = files.filter((f) => present.has(`photos/${f.kind}/${f.name}`)).map((f) => f.name);
  const sent = files.filter((f) => !existing.includes(f.name));
  if (!sent.length) throw new SubmitError('Diese Fotos sind schon im Repo, es wurde nichts eingereicht.');

  let branchExists = false;
  if (requestId) {
    const existingRef = await api('GET', `/git/ref/heads/${encodeURIComponent(branch)}`, null, 'vorhandenen Zweig prüfen');
    if (existingRef.ok) branchExists = true;
    else if (existingRef.status !== 404) throw existingRef.fail();
  }

  if (!branchExists) {
    await beforeUpload();
    // Dateien parallel hochladen (Blobs), danach ein einziger Commit auf einem neuen Zweig.
    const shas = new Array(sent.length);
    let next = 0;
    let finished = 0;
    progress(`Lade Fotos hoch: 0 von ${sent.length} …`);
    const worker = async () => {
      while (next < sent.length) {
        const i = next++;
        const blob = await apiRetry('POST', '/git/blobs', { content: bytesToBase64(sent[i].bytes), encoding: 'base64' }, `Foto ${sent[i].name} hochladen`);
        if (!blob.ok) throw blob.fail();
        shas[i] = blob.data.sha;
        progress(`Lade Fotos hoch: ${++finished} von ${sent.length} …`);
      }
    };
    await Promise.all(Array.from({ length: Math.min(UPLOAD_CONCURRENCY, sent.length) }, worker));

    progress('Lege Zweig an …');
    const newTree = await apiRetry(
      'POST',
      '/git/trees',
      { base_tree: baseTree, tree: sent.map((f, i) => ({ path: `photos/${f.kind}/${f.name}`, mode: '100644', type: 'blob', sha: shas[i] })) },
      'Dateien zusammenstellen'
    );
    if (!newTree.ok) throw newTree.fail();
    const newCommit = await apiRetry(
      'POST',
      '/git/commits',
      { message: sent.length === 1 ? `Add photos/${sent[0].kind}/${sent[0].name}` : `Add ${sent.length} photos`, tree: newTree.data.sha, parents: [baseSha] },
      'Commit anlegen'
    );
    if (!newCommit.ok) throw newCommit.fail();
    const created = await api('POST', '/git/refs', { ref: `refs/heads/${branch}`, sha: newCommit.data.sha }, 'Zweig anlegen');
    if (!created.ok) {
      // A lost response can mean GitHub created the ref. The next invocation will reuse it.
      throw created.fail();
    }
  } else {
    progress('Setze vorhandenen Einreichungszweig fort …');
  }

  progress('Lege Pull Request an …');
  const body =
    `Eingereicht über ${via} (bereinigt, geschwärzt, Checkliste abgehakt).\n\n` +
    `**Rechte:** Die einreichende Person hat bestätigt, die Fotos selbst aufgenommen zu haben, und gibt sie unter der Lizenz des Verzeichnisses frei (${license ? `\`${license}\` laut publisher.json` : 'siehe publisher.json'}).\n\n` +
    sent.map((f) => `- \`photos/${f.kind}/${f.name}\``).join('\n') +
    (existing.length ? `\n\nSchon vorhanden, nicht erneut eingereicht: ${existing.join(', ')}` : '') +
    (requestId ? `\n\n<!-- open-object-photos-request: ${requestId.toLowerCase()} -->` : '') +
    '\n\nBitte unter „Files changed“ jedes Foto ansehen (auch den Hintergrund), dann freigeben und mergen.';
  const pr = await api(
    'POST',
    '/pulls',
    { title: pullRequestTitle(sent), head: branch, base, body },
    'Pull Request anlegen'
  );
  if (!pr.ok) {
    // The PR may exist even when the response was lost or GitHub returned a duplicate-head error.
    const recovered = await findPullRequest().catch(() => null);
    if (recovered) return reconcile(recovered);
    throw pr.fail();
  }
  if (branchExists) return reconcile(pr.data);
  return { url: pr.data.html_url, number: pr.data.number, branch, added: sent.map((f) => f.name), existing, state: pr.data.state, merged: Boolean(pr.data.merged_at), resumed: false };
}
