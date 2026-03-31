from django.urls import path
from .views import (
    ReceptionStateView,
    PatientAdmitView,
    PatientConditionUpdateView,
    PatientDischargeView,
    NearbyHospitalsView,
    TransferRequestView,
    TransferIncomingView,
    TransferAcceptView,
    TransferRejectView,
)

urlpatterns = [
    # Reception Portal
    path('hospital/<int:pk>/state/', ReceptionStateView.as_view(), name='reception-state'),
    path('patients/admit/', PatientAdmitView.as_view(), name='patient-admit'),
    path('patients/<int:pk>/condition/', PatientConditionUpdateView.as_view(), name='patient-condition-update'),
    path('patients/<int:pk>/discharge/', PatientDischargeView.as_view(), name='patient-discharge'),
    path('hospitals/nearby/', NearbyHospitalsView.as_view(), name='nearby-hospitals'),
    # Transfer lifecycle
    path('transfers/request/', TransferRequestView.as_view(), name='transfer-request'),
    path('transfers/incoming/', TransferIncomingView.as_view(), name='transfer-incoming'),
    path('transfers/<int:pk>/accept/', TransferAcceptView.as_view(), name='transfer-accept'),
    path('transfers/<int:pk>/reject/', TransferRejectView.as_view(), name='transfer-reject'),
]
