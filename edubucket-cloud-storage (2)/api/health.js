export function GET() {
  return Response.json(
    {
      status: 'ok',
      service: 'edubucket-cloud-storage',
      runtime: 'vercel-serverless',
      storageModel: 'firebase-firestore-sync',
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
      },
    },
  );
}
