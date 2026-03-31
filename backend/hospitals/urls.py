from django.urls import path
from .views import (
    HospitalAnalyticsView,
    HospitalStaffView,
    StaffDeleteView,
    HospitalSettingsView,
    HospitalAlertsView,
    CorrectionCreateView,
    VerificationsPendingView,
    VerificationApproveView,
    VerificationRejectView,
)

urlpatterns = [
    # Admin Portal
    path('analytics/hospital/<int:pk>/', HospitalAnalyticsView.as_view(), name='hospital-analytics'),
    path('hospitals/<int:pk>/staff/', HospitalStaffView.as_view(), name='hospital-staff'),
    path('staff/<int:pk>/', StaffDeleteView.as_view(), name='staff-delete'),
    path('hospitals/<int:pk>/settings/', HospitalSettingsView.as_view(), name='hospital-settings'),

    # Supervisor Portal
    path('alerts/hospital/<int:pk>/', HospitalAlertsView.as_view(), name='hospital-alerts'),
    path('corrections/', CorrectionCreateView.as_view(), name='correction-create'),
    path('verifications/pending/', VerificationsPendingView.as_view(), name='verifications-pending'),
    path('verifications/<int:pk>/approve/', VerificationApproveView.as_view(), name='verification-approve'),
    path('verifications/<int:pk>/reject/', VerificationRejectView.as_view(), name='verification-reject'),
]
