
// Verify database connection using proper query builder pattern
export async function GET() {
	try {
		// Use dynamic import to isolate Bun dependency
		const { entityQueries } = await import('#lib/database/sql.server.ts');
		const result = await entityQueries.testConnection();

		return Response.json(result);
	} catch (error) {
		return Response.json(
			{
				error: error instanceof Error ? error.message : 'Database unavailable'
			},
			{ status: 503 }
		);
	}
}
