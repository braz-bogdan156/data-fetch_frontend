export async function fetchData(API, index) {
  const res = await fetch(`${API}?index=${index}`);

  if (!res.ok) {
    const text = await res.text();
    return {
      index,
      ok: false,
      status: res.status,
      body: text,
    };
  }

  const data = await res.json();
  return { index, ok: true, data };
}