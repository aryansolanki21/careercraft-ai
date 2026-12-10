
BEGIN;

CREATE TABLE users (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    email VARCHAR(254) NOT NULL,
    name VARCHAR(100) NOT NULL,

    image TEXT,
    password_hash TEXT,

    subscription TIMESTAMPTZ,

    free_requests_used INTEGER NOT NULL DEFAULT 0
        CHECK (free_requests_used >= 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT users_email_key UNIQUE (email)
);

COMMIT;
