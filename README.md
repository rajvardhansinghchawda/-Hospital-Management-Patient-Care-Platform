# 🏥 MedGrid - Hospital Management & Patient Care Platform

> **A comprehensive, real-time hospital management system combining intelligent resource allocation, patient scheduling, and operational monitoring into a unified digital platform.**

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [API Endpoints](#api-endpoints)
- [User Roles & Portals](#user-roles--portals)
- [Architecture](#architecture)
- [Development Guidelines](#development-guidelines)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Project Overview

**MedGrid** is a state-of-the-art hospital management platform designed to streamline operations across multiple healthcare facilities. It provides real-time bed allocation, patient booking, emergency response coordination, and comprehensive analytics for hospital administrators.

### Core Objectives
- **✅ Optimize Hospital Resources**: Intelligent bed allocation and capacity management
- **✅ Improve Patient Experience**: Seamless booking, queue management, and emergency response
- **✅ Enable Real-time Monitoring**: Live operational dashboards for supervisors
- **✅ Facilitate Collaboration**: Multi-hospital network coordination
- **✅ Support Decision Making**: Analytics-driven insights for hospital management

### Problem Solved
Traditional hospital management relies on manual processes, fragmented systems, and delayed communication. MedGrid unifies all operations into a single, intelligent platform that reduces wait times, optimizes resource utilization, and enables rapid emergency response across hospital networks.

---

## 🌟 Key Features

### 👨‍⚕️ Patient Portal
- **Hospital Search & Discovery**: Find nearby hospitals with real-time bed availability
- **Smart Booking System**: Schedule appointments and reserve beds with intuitive wizards
- **Emergency SOS**: Rapid ambulance dispatch with GPS tracking
- **Booking History**: Track all appointments and health records
- **Queue Management**: Real-time wait time visibility

### 🏢 Admin Portal  
- **Comprehensive Dashboard**: Visual analytics on admissions, resource utilization, and KPIs
- **Staff Management**: Oversee supervisors, receptionists, and clinical staff
- **Hospital Settings**: Configure capacity limits and operational thresholds
- **Performance Metrics**: 7-day rolling KPIs and efficiency tracking
- **Report Generation**: Export analytics and operational reports

### 👁️ Supervisor Portal
- **Real-time Monitoring**: Live stream of bed allocations, admissions, and emergencies
- **AI Alert System**: Automated anomaly detection and high-risk alerts
- **Manual Corrections**: Audit trail for overriding automated system actions
- **Facility Verification**: Manage external facility network access requests
- **Alert Archive**: Historical log of all system notifications

### 🏥 Reception Portal
- **Patient Check-in**: Fast registration and appointment confirmation
- **Bed Assignment**: Real-time bed allocation and management
- **Queue Tracking**: Monitor patient flow and wait times
- **Emergency Protocols**: Rapid escalation for critical cases

### 🌍 Multi-Hospital Network
- **Hospital-to-Hospital Transfers**: Seamless patient referrals between facilities
- **Network Analytics**: Cross-facility performance comparison
- **Resource Sharing**: Request and allocate resources across network
- **Unified Authentication**: Single login for entire network

---

## 🛠️ Technology Stack

### Backend Architecture
| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Framework** | Django 4.x | Web framework with built-in ORM |
| **API** | Django REST Framework | RESTful API development |
| **Authentication** | JWT (SimpleJWT) | Token-based authentication |
| **Real-time** | Django Channels + Daphne | WebSocket support for live updates |
| **Task Queue** | Celery | Asynchronous task processing |
| **Database** | PostgreSQL | Primary relational database |
| **Caching** | Redis | Session and data caching |
| **Geolocation** | GeoDjango | Location-based hospital search |

### Frontend Architecture
| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Framework** | React 19.x | UI component library |
| **Build Tool** | Vite | Fast development and production builds |
| **Routing** | React Router v7 | Client-side navigation |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Charts** | Chart.js + react-chartjs-2 | Data visualization |
| **State Management** | React Context + Local Storage | Client-side state |

### DevOps & Deployment
| Component | Technology |
|-----------|-----------|
| **Containerization** | Docker |
| **Orchestration** | Docker Compose |
| **Web Server** | Nginx |
| **Application Server** | Gunicorn |

---

## 📁 Project Structure

```
medgrid/
├── README.md                          # This file
├── backend_integration_guide.md        # Frontend-Backend integration specs
├── HACKATHON_WEBSITE_README.md         # Original hackathon details
│
├── backend/                            # Django Backend Application
│   ├── manage.py                       # Django management script
│   ├── medgrid_backend/                # Main Django project
│   │   ├── settings/
│   │   │   ├── base.py                 # Base settings
│   │   │   └── local.py                # Local development settings
│   │   ├── asgi.py                     # Async gateway interface
│   │   ├── wsgi.py                     # WSGI configuration
│   │   ├── celery.py                   # Celery configuration
│   │   ├── urls.py                     # Main URL router
│   │   └── routing.py                  # WebSocket routing
│   │
│   ├── accounts/                       # User authentication & authorization
│   │   ├── models.py                   # User, role definitions
│   │   ├── views.py                    # Auth endpoints
│   │   ├── serializers.py              # Request/response serialization
│   │   ├── permissions.py              # Role-based access control
│   │   ├── urls.py                     # Auth routes
│   │   └── migrations/
│   │
│   ├── hospitals/                      # Hospital management
│   │   ├── models.py                   # Hospital, bed, department models
│   │   ├── views.py                    # Hospital endpoints
│   │   ├── serializers.py              # Hospital data serialization
│   │   ├── signals.py                  # Hospital event handlers
│   │   ├── urls.py                     # Hospital routes
│   │   └── migrations/
│   │
│   ├── patients/                       # Patient management
│   │   ├── models.py                   # Patient profiles, medical history
│   │   ├── views.py                    # Patient endpoints
│   │   ├── serializers.py              # Patient data serialization
│   │   ├── signals.py                  # Patient event handlers
│   │   ├── urls.py                     # Patient routes
│   │   └── migrations/
│   │
│   ├── bookings/                       # Appointment & bed booking
│   │   ├── models.py                   # Booking, appointment models
│   │   ├── views.py                    # Booking endpoints
│   │   ├── urls.py                     # Booking routes
│   │   └── migrations/
│   │
│   ├── realtime/                       # Real-time monitoring & alerts
│   │   ├── models.py                   # Alert, activity log models
│   │   ├── consumers.py                # WebSocket consumers
│   │   ├── tasks.py                    # Celery tasks for monitoring
│   │   ├── routing.py                  # WebSocket routing
│   │   ├── views.py                    # Alert endpoints
│   │   └── migrations/
│   │
│   ├── seed_data.py                    # Sample data generation
│   ├── seed_hospitals.py               # Hospital seed script
│   ├── setup_gis.py                    # GeoDjango setup
│   └── debug_register.py               # User registration helpers
│
├── medgrid-react/                      # React Frontend Application
│   ├── package.json                    # Dependencies & scripts
│   ├── vite.config.js                  # Vite configuration
│   ├── tailwind.config.js              # Tailwind CSS configuration
│   ├── postcss.config.js               # PostCSS plugins
│   ├── eslint.config.js                # ESLint rules
│   ├── index.html                      # HTML entry point
│   │
│   ├── src/
│   │   ├── main.jsx                    # React entry point
│   │   ├── App.jsx                     # Main app component
│   │   ├── index.css                   # Global styles
│   │   ├── style.css                   # Additional styles
│   │   │
│   │   ├── components/                 # Reusable components
│   │   │   ├── Navbar.jsx              # Navigation header
│   │   │   ├── Modals.jsx              # Auth modals
│   │   │   ├── Chatbot.jsx             # AI chatbot
│   │   │   ├── HeroSection.jsx         # Landing hero
│   │   │   ├── FeaturesSections.jsx    # Features showcase
│   │   │   ├── StaticSections.jsx      # Static content
│   │   │   ├── ContentSections.jsx     # Content blocks
│   │   │   ├── HospitalSearchAndGrid.jsx # Hospital search UI
│   │   │   └── ...
│   │   │
│   │   ├── pages/                      # Page components
│   │   │   ├── AboutPage.jsx           # About page
│   │   │   ├── SignInPage.jsx          # Login page
│   │   │   ├── SignUpPage.jsx          # Registration page
│   │   │   │
│   │   │   ├── PatientPortal/          # Patient dashboard
│   │   │   │   ├── PatientPortal.jsx   # Main patient portal
│   │   │   │   └── components/
│   │   │   │       ├── SearchSection.jsx
│   │   │   │       ├── HospitalProfile.jsx
│   │   │   │       ├── BookingWizard.jsx
│   │   │   │       ├── MyBookingsSection.jsx
│   │   │   │       └── EmergencySection.jsx
│   │   │   │
│   │   │   ├── AdminPortal/            # Admin dashboard
│   │   │   │   ├── AdminPortal.jsx
│   │   │   │   └── components/
│   │   │   │       ├── DashboardSection.jsx
│   │   │   │       ├── StaffSection.jsx
│   │   │   │       └── SettingsSection.jsx
│   │   │   │
│   │   │   ├── SupervisorPortal/       # Supervisor monitoring
│   │   │   │   ├── SupervisorPortal.jsx
│   │   │   │   └── components/
│   │   │   │       ├── MonitorSection.jsx
│   │   │   │       ├── AlertsSection.jsx
│   │   │   │       ├── CorrectionsSection.jsx
│   │   │   │       └── VerificationsSection.jsx
│   │   │   │
│   │   │   └── ReceptionPortal/        # Reception & check-in
│   │   │       ├── ReceptionPortal.jsx
│   │   │       └── data.js             # Mock data generator
│   │   │
│   │   └── utils/                      # Utility functions
│   │       ├── auth.js                 # Authentication helpers
│   │       └── ...
│   │
│   ├── public/
│   │   └── assets/
│   │       └── images/                 # Static assets
│   │
│   └── dist/                           # Production build (generated)
│
└── assets/
    └── images/                         # Project images
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Python** 3.11+
- **Node.js** 18+ & npm 9+
- **PostgreSQL** 14+
- **Redis** 6.0+
- **Docker** & **Docker Compose** (optional, for containerized setup)

### Backend Setup

#### 1. Clone Repository & Create Virtual Environment
```bash
cd backend
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

#### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

#### 3. Environment Variables
Create a `.env` file in the `backend/` directory:
```env
# Django Settings
DJANGO_SECRET_KEY=your-secret-key-here
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/medgrid_db

# JWT Authentication
JWT_SECRET_KEY=your-jwt-secret-key
JWT_ALGORITHM=HS256

# Redis (for caching & Celery)
REDIS_URL=redis://localhost:6379

# CORS Settings
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000

# Email Configuration (optional)
EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend
```

#### 4. Database Setup
```bash
# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# (Optional) Load sample data
python manage.py seed_hospitals
python manage.py seed_data
```

#### 5. Run Development Server
```bash
# Terminal 1: Django development server
python manage.py runserver

# Terminal 2: Celery worker (for async tasks)
celery -A medgrid_backend worker -l info

# Terminal 3: Redis (if not running as service)
redis-server
```

The backend will be available at `http://localhost:8000/`

---

### Frontend Setup

#### 1. Navigate to Frontend Directory
```bash
cd medgrid-react
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Environment Variables
Create a `.env` file in `medgrid-react/` directory:
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_WS_URL=ws://localhost:8000/ws
```

#### 4. Run Development Server
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173/`

#### 5. Build for Production
```bash
npm run build
npm run preview
```

---

## 📡 API Endpoints

### Authentication Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/auth/register` | Register new user | ❌ |
| `POST` | `/api/auth/login` | User login (returns JWT) | ❌ |
| `GET` | `/api/auth/me` | Get current user info | ✅ |
| `POST` | `/api/auth/logout` | User logout | ✅ |
| `POST` | `/api/auth/refresh` | Refresh JWT token | ✅ |

### Hospital Management
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/hospitals` | List all hospitals (with filters) |
| `GET` | `/api/hospitals/{id}` | Get hospital details |
| `GET` | `/api/hospitals/{id}/beds` | Get hospital bed status |
| `GET` | `/api/hospitals/{id}/staff` | Get hospital staff list |
| `PUT` | `/api/hospitals/{id}/settings` | Update hospital settings |

### Patient Management
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/patients/{id}` | Get patient profile |
| `PUT` | `/api/patients/{id}` | Update patient profile |
| `GET` | `/api/patients/{id}/bookings` | Get patient's bookings |
| `GET` | `/api/patients/{id}/history` | Get medical history |

### Bookings & Appointments
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/bookings` | Create new booking |
| `GET` | `/api/bookings/{id}` | Get booking details |
| `PUT` | `/api/bookings/{id}` | Update booking |
| `DELETE` | `/api/bookings/{id}` | Cancel booking |
| `GET` | `/api/bookings` | List bookings (paginated) |

### Real-time & Alerts
| Method | Endpoint | Description |
|--------|----------|-------------|
| `WS` | `/ws/stream/{hospital_id}` | WebSocket stream for live updates |
| `GET` | `/api/alerts/{hospital_id}` | Get hospital alerts |
| `POST` | `/api/alerts/{id}/acknowledge` | Acknowledge alert |

### Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/analytics/hospital/{id}` | Hospital KPI analytics |
| `GET` | `/api/analytics/network` | Network-wide analytics |

---

## 👥 User Roles & Portals

### 1. **Patient** (`patient`)
- Access: `/patient-portal`
- Permissions: Search hospitals, book appointments, view own bookings, SOS requests
- Dashboard: Personal bookings, health records, hospital recommendations

### 2. **Administrator** (`admin`)
- Access: `/admin-portal`
- Permissions: Full hospital management, staff oversight, settings configuration
- Dashboard: Analytics, KPIs, staff management, reporting

### 3. **Supervisor** (`supervisor`)
- Access: `/supervisor-portal`
- Permissions: Real-time monitoring, alert management, system corrections
- Dashboard: Live bed allocation, emergency alerts, AI anomalies, corrections log

### 4. **Reception** (`reception`)
- Access: `/reception-portal`
- Permissions: Patient check-in, appointment confirmation, queue management
- Dashboard: Check-in queue, bed updates, emergency escalation

### 5. **Network Admin** (`network_admin`)
- Access: Full system access across all hospitals
- Permissions: Network-wide settings, facility verification, cross-hospital analytics
- Dashboard: Multi-hospital overview, network performance metrics

---

## 🏗️ Architecture

### Backend Architecture Diagram
```
┌─────────────────────┐
│   React Frontend    │
│   (Port 5173)       │
└─────────────────────┘
          │
          │ HTTP/WebSocket
          ▼
┌─────────────────────────────────────┐
│   Nginx Reverse Proxy               │
│   (Port 80/443)                     │
└─────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────┐
│   Django + DRF                      │
│   (Port 8000)                       │
│   ├─ REST API Endpoints             │
│   ├─ WebSocket Support (Daphne)     │
│   └─ Celery Task Queue              │
└─────────────────────────────────────┘
     │              │              │
     ▼              ▼              ▼
┌──────────┐  ┌──────────┐  ┌──────────┐
│PostgreSQL│  │  Redis   │  │Celery    │
│  (Port   │  │ (Port    │  │Worker    │
│  5432)   │  │ 6379)    │  │(async)   │
└──────────┘  └──────────┘  └──────────┘
```

### Data Model Relationships
```
Hospital ◄─────────┐
  │                │
  ├─ Beds          ├──── ActivityLog
  ├─ Staff         │
  ├─ Departments   │
  │                │
  └─ Settings      └──── Alert
        ▲                  │
        │                  │
        └─ Patient ◄─ Booking
```

---

## 💻 Development Guidelines

### Code Style
- **Python**: Follow PEP 8 (use `black` for formatting, `flake8` for linting)
- **JavaScript**: Use ESLint configuration provided (`npm run lint`)
- **Naming**: Use descriptive names; follow camelCase for JS, snake_case for Python

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/feature-name

# Make changes and commit
git add .
git commit -m "feat: detailed commit message"

# Push and create pull request
git push origin feature/feature-name
```

### Testing
```bash
# Backend tests
pytest backend/

# Frontend tests
npm run test
```

### Adding New Features

#### Backend
1. Create model in relevant app's `models.py`
2. Create serializer in `serializers.py`
3. Create viewset in `views.py`
4. Register routes in `urls.py`
5. Create migration: `python manage.py makemigrations`
6. Write tests in `tests.py`

#### Frontend
1. Create component in appropriate folder
2. Add route in `App.jsx` if new page
3. Import and style with Tailwind CSS
4. Connect to API using fetch or axios
5. Handle loading/error states

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Contribution Guidelines
- Write clear, descriptive commit messages
- Update documentation for significant changes
- Ensure all tests pass before submitting PR
- Follow code style guidelines
- Add tests for new functionality

---

## 📄 License

This project is proprietary and developed for healthcare management purposes. Unauthorized copying or distribution is prohibited.

For licensing inquiries, please contact the project maintainers.

---

## 📞 Support & Contact

- **Issues**: Report bugs and feature requests via GitHub Issues
- **Documentation**: See [backend_integration_guide.md](backend_integration_guide.md) for API details
- **Questions**: Create a discussion or contact the development team

---

## 🔄 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-03-31 | Initial release with core features |

---

## 📚 Additional Resources

- [Backend Integration Guide](backend_integration_guide.md) - Frontend-Backend API specifications
- [Hackathon Details](HACKATHON_WEBSITE_README.md) - Event information
- Django Documentation: https://docs.djangoproject.com/
- React Documentation: https://react.dev/
- Django REST Framework: https://www.django-rest-framework.org/

---

**Built with ❤️ for better healthcare management**
** Design by RAJWARDHAN SINGH CHAWDA **

