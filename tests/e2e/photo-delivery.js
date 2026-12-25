// No external writes. Exercise the production GitHub client and the fixed-cell reader.
export const repo = 'exercise/photos';
export async function mockDelivery(page, { loseResponse = false } = {}) {
  const calls = { pulls: 0, blobs: 0, refs: 0, files: [] };
  let pull;
  let unavailable = loseResponse;
  await page.route('https://frnkmrz.github.io/open-object-photos/registry/publishers.json', route => route.fulfill({ json: {
    format: 'open-object-photos-registry/1',
    publishers: [{ name: 'Exercise', sourceRepo: repo, url: 'https://exercise.github.io/photos/' }]
  } }));
  await page.route('https://exercise.github.io/photos/manifest.json', route => route.fulfill({ json: {
    format: 'open-object-photos/1', zoom: 18, publisher: 'Exercise', license: 'CC0-1.0',
    contact: 'test@example.org', cells: {}
  } }));
  await page.route('https://api.github.com/**', route => {
    const request = route.request();
    const url = new URL(request.url());
    const prefix = '/repos/' + repo;
    if (!url.pathname.startsWith(prefix)) return route.abort();
    const path = url.pathname.slice(prefix.length);
    const send = (json, status = 200) => route.fulfill({ json, status });
    if (request.method() === 'GET') {
      if (!path) return send({ default_branch: 'main' });
      if (path === '/git/ref/heads/main') return send({ object: { sha: 'base' } });
      if (path === '/git/commits/base') return send({ tree: { sha: 'root' } });
      if (path === '/contents/publisher.json') return send({ content: btoa('{"license":"CC0-1.0"}') });
      if (path.startsWith('/git/ref/heads/')) return send({}, 404);
      if (path === '/git/trees/root') return send({ tree: [] });
      if (path === '/pulls') {
        // Prevent automatic read retries from recovering until the simulated restart.
        if (pull && unavailable) { unavailable = false; return send({}, 403); }
        return send(pull && url.searchParams.get('head') === 'exercise:' + pull.head.ref ? [pull] : []);
      }
      if (path === '/pulls/72/files') return send(calls.files.map(filename => ({ filename, status: 'added' })));
      if (path === '/pulls/72') return send(pull);
    }
    if (request.method() === 'POST') {
      if (path === '/git/blobs') return send({ sha: 'blob' + ++calls.blobs }, 201);
      if (path === '/git/trees') {
        calls.files = request.postDataJSON().tree.map(file => file.path);
        return send({ sha: 'new-tree' }, 201);
      }
      if (path === '/git/commits') return send({ sha: 'new-commit' }, 201);
      if (path === '/git/refs') { calls.refs++; return send({}, 201); }
      if (path === '/pulls') {
        calls.pulls++;
        pull = { number: 72, state: 'open', html_url: 'https://github.com/' + repo + '/pull/72', head: { ref: request.postDataJSON().head } };
        return unavailable ? route.abort() : send(pull, 201);
      }
    }
    return route.abort();
  });
  return calls;
}
