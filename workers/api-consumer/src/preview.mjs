// No queue handler/binding or outbound work is enabled in the review runtime.
export default { async fetch() {
  return Response.json({error:'AI consumer is disabled in review mode'}, {status:503, headers:{'Cache-Control':'no-store'}});
} };
