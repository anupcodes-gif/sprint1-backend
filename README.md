# Sprint 1: User Registration API

NestJS, MongoDB (Mongoose), DTO validation and bcrypt password hashing.

## Run
1. `npm install`
2. Copy `.env.example` to `.env` and set `MONGODB_URI`
3. `npm run start:dev`

## Endpoint
`POST http://localhost:5050/api/v1/users/register`

```json
{ "name": "Test Student", "email": "test@example.com", "password": "secret123" }
```

| Status | Meaning |
| --- | --- |
| 201 | User created (password not returned) |
| 400 | Invalid or unknown fields |
| 409 | Email already registered |
