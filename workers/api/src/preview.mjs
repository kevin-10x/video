// Free-tier safety boundary: no external services, storage, real authentication or jobs.
const origin = 'https://afrotoon-frontend.pages.dev';
const healthPaths = new Set(['/api/health', '/api/health/live']);
const headersFor = request => {
  const headers = new Headers({'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'});
  if (request.headers.get('Origin') === origin) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }
  return headers;
};
export default {
  async fetch(request) {
    const pathname = new URL(request.url).pathname;
    const headers = headersFor(request);
    const response = (status, body) => new Response(JSON.stringify(body), {status, headers});
    if (request.headers.has('Origin') && request.headers.get('Origin') !== origin) {
      return response(403, {error:'Origin not allowed'});
    }
    if (request.method === 'OPTIONS') return new Response(null, {status:204, headers});
    if (request.method === 'GET' && healthPaths.has(pathname)) return response(200, {status:'healthy', mode:'review', integrations:'disabled'});
    if (pathname === '/api/health/ready') return response(503, {ready:false, reason:'Production integrations not configured'});
    if (pathname.startsWith('/api/')) return response(503, {error:'This review preview does not accept credentials, files, or AI jobs.'});
    return response(404, {error:'Not found'});
  }
};
