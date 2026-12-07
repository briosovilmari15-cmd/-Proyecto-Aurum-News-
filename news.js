export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const apiKey = process.env.NEWSDATA_API_KEY;
  const { category = 'top', country = '', language = '', q = '', image = '', page = '' } = req.query;

  if (!apiKey || apiKey === 'tu_clave_real_de_newsdata') {
    return res.status(200).json({ demoMode: true, results: [] });
  }

  try {
    const params = new URLSearchParams({ apikey: apiKey });
    if (category && category !== 'all') params.append('category', category);
    if (country && country !== 'all') params.append('country', country);
    if (language && language !== 'all') params.append('language', language);
    if (q) params.append('q', q);
    if (image === '1') params.append('image', '1');
    if (page) params.append('page', page);

    const response = await fetch(`https://newsdata.io/api/1/latest?${params.toString()}`);
    const data = await response.json();

    if (!response.ok || data.status === 'error') {
      return res.status(response.status || 500).json({
        error: data.results?.message || 'Error consultando NewsData.io',
        code: response.status
      });
    }

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Error interno en el proxy de noticias' });
  }
}