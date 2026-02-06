from django.urls import path
from .views import PingProtectedView

urlpatterns = [
    path('ping/protected/', PingProtectedView.as_view(), name='ping-protected'),
]
