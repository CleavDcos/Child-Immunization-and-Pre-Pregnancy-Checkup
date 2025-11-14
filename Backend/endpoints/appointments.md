## Appointment Endpoints

| Method | Endpoint | Description | Auth / Role |
| --- | --- | --- | --- |
| POST | `/api/appointments` | Create a new appointment. Patients pick clinic, date, type, optional doctor. | JWT required, `patient` |
| GET | `/api/appointments` | List appointments. Patients see their own, doctors see theirs. | JWT required |
| GET | `/api/appointments/:id` | Get details for a specific appointment. | JWT required |
| PUT | `/api/appointments/:id` | Update appointment date or type (pending appointments only for patients). | JWT required |
| DELETE | `/api/appointments/:id` | Delete an appointment (pending + own for patients). | JWT required |
| PUT | `/api/appointments/:id/status` | Approve, reject, or complete an appointment and optionally assign doctor. | JWT required, `doctor` |

