from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .serializers import UserSerializer, RegisterSerializer
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

class PingProtectedView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            "message": "Authenticated!",
            "user_uid": request.user.username,
            "user_email": request.user.email
        })

class RegisterView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        # The user is already authenticated by FirebaseAuthentication
        # This view serves to update profile fields not present in the token
        user = request.user
        serializer = RegisterSerializer(data=request.data)
        
        if serializer.is_valid():
            user.first_name = serializer.validated_data.get('first_name', user.first_name)
            user.last_name = serializer.validated_data.get('last_name', user.last_name)
            user.save()
            return Response(UserSerializer(user).data)
        return Response(serializer.errors, status=400)

class LoginView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        # Simply returns the user data for the authenticated token
        return Response({
            "user": UserSerializer(request.user).data,
            "message": "Login successful"
        })

class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        # Stateless logout (client should discard token)
        return Response({"message": "Logged out successfully"})

class UserMeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            "user": UserSerializer(request.user).data
        })

