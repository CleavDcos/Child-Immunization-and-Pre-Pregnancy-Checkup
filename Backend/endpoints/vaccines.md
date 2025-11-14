## Vaccine Endpoints

| Method | Endpoint | Description | Auth / Role |
| --- | --- | --- | --- |
| GET | `/api/vaccines` | Retrieve all vaccines. | JWT required |
| GET | `/api/vaccines/:id` | Retrieve details for a specific vaccine. | JWT required |
| POST | `/api/vaccines` | Create a new vaccine entry. | JWT required, `doctor` |
| PUT | `/api/vaccines/:id` | Update vaccine information. | JWT required, `doctor` |
| DELETE | `/api/vaccines/:id` | Remove a vaccine entry. | JWT required, `doctor` |

