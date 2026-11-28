export async function api(path, options = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method: options.method || 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Check that it is running.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

// Runs fn while keeping a store's loading/error refs up to date.
export async function track(state, fn) {
  state.loading.value = true;
  state.error.value = '';
  try {
    return { ok: true, data: await fn() };
  } catch (e) {
    state.error.value = e.message;
    return { ok: false };
  } finally {
    state.loading.value = false;
  }
}
