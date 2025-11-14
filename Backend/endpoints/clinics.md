## Clinic Endpoints

| Method | Endpoint | Description | Auth / Role |
| --- | --- | --- | --- |
| GET | `/api/clinics` | Fetch all clinics. | JWT required |
| GET | `/api/clinics/:id` | Fetch a single clinic by ID. | JWT required |
| POST | `/api/clinics` | Create a new clinic entry. | JWT required, `doctor` |
| PUT | `/api/clinics/:id` | Update clinic name, address, or contact. | JWT required, `doctor` |
| DELETE | `/api/clinics/:id` | Remove a clinic. | JWT required, `doctor` |

