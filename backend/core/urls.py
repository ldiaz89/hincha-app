from django.urls import path
from .views import PingProtectedView, RegisterView, LoginView, LogoutView, UserMeView

urlpatterns = [
    path('ping/protected/', PingProtectedView.as_view(), name='ping-protected'),
    path('auth/register/', RegisterView.as_view(), name='auth-register'),
    path('auth/login/', LoginView.as_view(), name='auth-login'),
    path('auth/logout/', LogoutView.as_view(), name='auth-logout'),
    path('users/me/', UserMeView.as_view(), name='user-me'),
]
