## User Endpoints

| Method | Endpoint | Description | Auth / Role |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Register a new user (patient or doctor). | Public |
| POST | `/api/auth/login` | Authenticate and receive a JWT token. | Public |
| GET | `/api/auth/profile` | Fetch the authenticated user's profile. | JWT required |

