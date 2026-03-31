# MedGrid Frontend-Backend Handoff Guide

This document provides a comprehensive overview of the MedGrid React SPA. It is designed to help backend developers understand the frontend architecture, role-based access, local state shapes, and the required API endpoints to replace the current frontend mock data.

---

## 🏗️ 1. Global Architecture & Routing

The frontend is built using **React + Vite** and **Tailwind CSS**. It uses `react-router-dom` for navigation.

### Current Routes:
- `/` or [/index.html](file:///d:/firebox/chrome%20Download/reactConvert/index.html): Main landing page (Static informational site with Modals for Auth)
- `/patient-portal`: Patient Dashboard (Role: `patient`)
- `/admin-portal`: Platform Admin Dashboard (Role: `admin`)
- `/supervisor-portal`: Network Supervisor Monitor (Role: `supervisor`)
- `/reception-portal`: Hospital Reception Desk (Role: `reception`)

*Note: Ambulance and Reception legacy HTML files exist, but the React conversion covers the above portals.*

### Authentication Core ([src/utils/auth.js](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/utils/auth.js))
Currently, authentication is entirely mocked in `localStorage`.
- **`medgrid_access_token`**: Stores a mock JWT token.
- **`medgrid_session`**: Stores session data (email, role).
- **`medgrid_user`**: Stores deeper user context (id, hospital ID, name).

**Backend Requirement:**
The backend needs a central Identity Provider (IdP) or JWT-based authentication system returning to the frontend:
- `access_token`
- User object `{ id, name, email, role, hospitalId, hospitalName }`

#### Required Auth API Endpoints
| HTTP Method | Endpoint Payload / Route | Description | Expected Payload |
|-------------|--------------------------|-------------|------------------|
| `POST`      | `/api/auth/login`        | Authenticates a user. | `{ email, password }` |
| `POST`      | `/api/auth/register`     | Creates a new user node. | `{ name, email, password, role, hospitalId }` |
| `GET`       | `/api/auth/me`           | Validates token and gets user info. | `Authorization: Bearer <token>` |

---

## 👤 2. Patient Portal (`/patient-portal`)
**Location:** [src/pages/PatientPortal/PatientPortal.jsx](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/PatientPortal/PatientPortal.jsx)

This portal provides patients with self-service tools like finding hospitals, booking specific slots, checking emergency queues, and launching an SOS request.

### Internal State & Components
- **[SearchSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/PatientPortal/components/SearchSection.jsx#3-174)**: Queries hospitals by location or specialty.
- **[HospitalProfile](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/PatientPortal/components/HospitalProfile.jsx#3-107)**: Displays a single hospital's public profile, queue numbers, and bed availability. Contains a [BookingWizard](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/PatientPortal/components/BookingWizard.jsx#4-119) to schedule appointments.
- **`EmergencySection`**: Handles high-priority ambulance SOS dispatch.
- **[MyBookingsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/PatientPortal/components/MyBookingsSection.jsx#3-52)**: Lists the patient's active and historical appointments.

### Required API Endpoints
| HTTP Method | Endpoint | Description | Frontend Usage |
|-------------|----------|-------------|----------------|
| `GET` | `/api/hospitals?search={query}` | Fetch nearby hospitals and live bed/queue stats. | [SearchSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/PatientPortal/components/SearchSection.jsx#3-174) |
| `GET` | `/api/hospitals/{id}`           | Get specific hospital details and doctors.       | [HospitalProfile](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/PatientPortal/components/HospitalProfile.jsx#3-107) |
| `POST`| `/api/bookings`                 | Submit a new booking (Appointment/Bed).          | [BookingWizard](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/PatientPortal/components/BookingWizard.jsx#4-119) |
| `GET` | `/api/patients/{id}/bookings`   | Fetch user's appointment history.                | [MyBookingsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/PatientPortal/components/MyBookingsSection.jsx#3-52) |
| `POST`| `/api/emergency/sos`            | Dispatch an ambulance with GPS payload.          | `EmergencySection` |

---

## 🏢 3. Admin Portal (`/admin-portal`)
**Location:** [src/pages/AdminPortal/AdminPortal.jsx](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/AdminPortal/AdminPortal.jsx)

This portal provides high-level hospital directors with analytics, KPI tracking, and staff management capabilities.

### Internal State & Components
- **[DashboardSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/AdminPortal/components/DashboardSection.jsx#9-163)**: Renders `Chart.js` graphs (Admissions, Resource Split, Utilization). Computes overall hospital efficiency.
- **[StaffSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/AdminPortal/components/StaffSection.jsx#5-188)**: Lists active supervisors and receptionists under this hospital.
- **[SettingsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/AdminPortal/components/SettingsSection.jsx#3-88)**: Updates hospital global settings (Capacity limits, AI thresholds).

### Required API Endpoints
| HTTP Method | Endpoint | Description | Frontend Usage |
|-------------|----------|-------------|----------------|
| `GET` | `/api/analytics/hospital/{id}`  | Fetches rolling 7-day KPIs for charts. | [DashboardSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/AdminPortal/components/DashboardSection.jsx#9-163) |
| `GET` | `/api/hospitals/{id}/staff`     | Gets list of users tied to this hospital. | [StaffSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/AdminPortal/components/StaffSection.jsx#5-188) |
| `DELETE`| `/api/staff/{id}`             | Revokes staff access (Admin only). | [StaffSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/AdminPortal/components/StaffSection.jsx#5-188) |
| `PUT` | `/api/hospitals/{id}/settings`  | Updates hospital operational variables. | [SettingsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/AdminPortal/components/SettingsSection.jsx#3-88) |

---

## 👁️ 4. Supervisor Portal (`/supervisor-portal`)
**Location:** [src/pages/SupervisorPortal/SupervisorPortal.jsx](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/SupervisorPortal/SupervisorPortal.jsx)

The real-time operational monitor. The frontend currently uses an isolated local `setInterval` loop in [data.js](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/data.js) to simulate WebSocket events.

### Internal State & Components
- **State ([data.js](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/data.js))**: Generates continuous background noise (bed allocations, emergencies) and triggers AI anomalies.
- **[MonitorSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/SupervisorPortal/components/MonitorSection.jsx#4-100)**: Reads the live simulation feed and high-risk alerts.
- **[AlertsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/SupervisorPortal/components/AlertsSection.jsx#3-53)**: A table archive of generated anomalies.
- **[CorrectionsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/SupervisorPortal/components/CorrectionsSection.jsx#4-99)**: An audit terminal to manually override automated AI actions via form submissions.
- **[VerificationsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/SupervisorPortal/components/VerificationsSection.jsx#4-42)**: A queue of unverified external facilities requesting network access.

### Required API Endpoints
To migrate the simulated frontend [data.js](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/data.js) into reality, the backend must implement **WebSockets (or SSE)** combined with REST.

| HTTP Method | Endpoint / WebSocket channel | Description | Frontend Usage |
|-------------|------------------------------|-------------|----------------|
| `WS/WSS`| `ws://api.medgrid/stream/{h_id}` | Real-time push of `{ type: 'admission|emergency|alert', msg }` | [MonitorSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/SupervisorPortal/components/MonitorSection.jsx#4-100) feed |
| `GET`   | `/api/alerts/hospital/{id}`      | Fetch historical AI flags/anomalies. | [AlertsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/SupervisorPortal/components/AlertsSection.jsx#3-53) |
| `POST`  | `/api/corrections`               | Submit a manual audit log modifying system state. | [CorrectionsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/SupervisorPortal/components/CorrectionsSection.jsx#4-99) |
| `GET`   | `/api/verifications/pending`     | Get new nodes pending supervisor approval. | [VerificationsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/SupervisorPortal/components/VerificationsSection.jsx#4-42) |
| `POST`  | `/api/verifications/{id}/approve`| Approve a node into the MedGrid network. | [VerificationsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/SupervisorPortal/components/VerificationsSection.jsx#4-42) |

---

## 🛎️ 5. Reception Portal (`/reception-portal`)
**Location:** [src/pages/ReceptionPortal/ReceptionPortal.jsx](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/ReceptionPortal.jsx)

The ground-level operational hub. This is a **highly state-driven** container where multiple tabs (Admissions, Beds, Transfers, Patient Manifest) rely on exactly the same dataset.

### Internal State & Components
- **[ReceptionPortal](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/ReceptionPortal.jsx#11-166) State Shape:**
  ```javascript
  {
      hospital: { name: "...", id: "..." },
      patients: [ { id, name, condition, bedId, ward, history: [] } ],
      beds: { general: [], icu: [], emergency: [] },
      activity: []
  }
  ```
- **[RegistrationSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/components/RegistrationSection.jsx#4-142)**: Form to admit a patient. Currently pushes a new object into the global `patients` state array.
- **[BedsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/components/BedsSection.jsx#4-90)**: Interactive map. Reads the `beds` state to color-code occupied vs available beds.
- **[TransfersSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/components/TransfersSection.jsx#4-187)**: Connects to other hospitals. Updates `patient.ward` to "OUTGOING" and releases their bed.
- **[PatientsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/components/PatientsSection.jsx#4-275)**: Searchable table of active patients. Contains modals to override `condition` strings and push [Discharge](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/components/PatientsSection.jsx#53-81) events (which frees up the `beds` grid).

### Required API Endpoints
This portal needs CRUD operations on the Patient and Bed entities.

| HTTP Method | Endpoint | Description | Frontend Usage |
|-------------|----------|-------------|----------------|
| `GET`   | `/api/hospital/{id}/state`     | Fetches initial bundle of active patients and beds. | [ReceptionPortal](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/ReceptionPortal.jsx#11-166) load |
| `POST`  | `/api/patients/admit`          | Admits patient. Updates bed map in DB. | [RegistrationSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/components/RegistrationSection.jsx#4-142) |
| `PUT`   | `/api/patients/{id}/condition` | Add a medical log array append. | [PatientsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/components/PatientsSection.jsx#4-275) (Update Modal) |
| `POST`  | `/api/patients/{id}/discharge` | Discharges patient and frees their bed. | [PatientsSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/components/PatientsSection.jsx#4-275) (Discharge) |
| `GET`   | `/api/hospitals/nearby`        | Uses geospatial query to find close nodes with ICU. | [TransfersSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/components/TransfersSection.jsx#4-187) |
| `POST`  | `/api/transfers/request`       | Initiate an inter-hospital transfer request. | [TransfersSection](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/components/TransfersSection.jsx#4-187) |

---

## 🛠️ Integration Checklist for Backend Devs

1. **Remove Local State Gradually:** Instead of deleting the mock arrays in `Auth` and [data.js](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/data.js) immediately, replace the `useEffect` mounts with standard [fetch()](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/components/HospitalSearchAndGrid.jsx#12-45) or `axios.get()` wrappers.
2. **Standardize the Patient & Activity Entities:** The frontend uses varying shapes (`name`, [age](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/AboutPage.jsx#12-201), `condition`, `history` arrays). Your database schema should map cleanly to the JSON mock data structures found in [src/pages/ReceptionPortal/data.js](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/ReceptionPortal/data.js) and [src/pages/SupervisorPortal/data.js](file:///d:/firebox/chrome%20Download/reactConvert/medgrid-react/src/pages/SupervisorPortal/data.js).
3. **Real-time Engine Integration:** The live activity hubs (Supervisor/Reception) are currently driven by `setInterval`. You will need to implement a true message broker (like Redis Pub/Sub + Django Channels/FastAPI WebSockets) to broadcast these events cleanly to connected clients.
