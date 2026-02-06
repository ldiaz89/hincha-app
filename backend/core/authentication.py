import firebase_admin
from firebase_admin import auth
from rest_framework import authentication
from rest_framework import exceptions
from django.contrib.auth.models import User
from django.conf import settings

class FirebaseAuthentication(authentication.BaseAuthentication):
    def authenticate(self, request):
        auth_header = request.headers.get('Authorization')
        if not auth_header:
            return None

        id_token = auth_header.split(' ').pop()
        
        if not id_token:
             return None

        try:
            decoded_token = auth.verify_id_token(id_token)
            uid = decoded_token.get('uid')
            email = decoded_token.get('email')
        except Exception:
            raise exceptions.AuthenticationFailed('Invalid Firebase token')

        if not uid:
             raise exceptions.AuthenticationFailed('Token contained no UID')

        # Logic to map Firebase User to Local Django User
        user, created = User.objects.get_or_create(username=uid, defaults={'email': email})
        
        return (user, None)
