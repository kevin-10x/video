# Security review release (not production)
The original client UI and legacy application sources are preserved. The active Worker entrypoints are deliberately replaced with a local liveness/review-only implementation: no database, KV, R2, Durable Object, queue, AI, credentials, file upload, or network call. All business API paths return 503. This is a fail-closed safety boundary, not a repaired live service.
 
The original Worker sources still need dependency/type fixes, a reviewed database schema and migration strategy, authorization and ownership tests, hard quotas, explicit CORS controls, and authenticated integration tests. Never copy placeholder resource IDs. Enable actual bindings only after ownership, free usage limits and required external service costs have been confirmed separately. No production resources are provisioned by this branch. The original app UI is untouched.

Review-only CI tests use synthetic requests without any credentials. Do not merge or deploy this draft branch until the owner reviews the intentionally disabled functionality and production configuration.
