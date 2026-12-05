import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_IMAGE_BASE_URL: { public: true, schema: (input) => input },
	S3_ENDPOINT: { schema: (input) => input },
	S3_ACCESS_KEY: { schema: (input) => input },
	S3_SECRET_KEY: { schema: (input) => input },
	S3_BUCKET_NAME: { schema: (input) => input }
});
