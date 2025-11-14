## Immunization Record Endpoints

| Method | Endpoint | Description | Auth / Role |
| --- | --- | --- | --- |
| GET | `/api/immunization` | List records. Patients see their own; doctors see theirs. | JWT required |
| GET | `/api/immunization/:id` | Fetch a specific record (patients only see their own). | JWT required |
| GET | `/api/immunization/patient/:patient_id` | Fetch records for a specific patient. Patients limited to self. | JWT required |
| POST | `/api/immunization` | Create a new immunization record for a patient. | JWT required, `doctor` |
| PUT | `/api/immunization/:id` | Update vaccine, date, or notes for a record. | JWT required, `doctor` |
| DELETE | `/api/immunization/:id` | Delete an immunization record. | JWT required, `doctor` |

