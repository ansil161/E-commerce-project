from django.contrib.auth import get_user_model
from django.contrib.auth.tokens import PasswordResetTokenGenerator
from django.core.mail import send_mail

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from .seralizer import RegisterSerializer,loginseriallizer,ChangePasswordSerializer
from .authenticaion import CookieJWTAuthentication

User = get_user_model()
activation_token = PasswordResetTokenGenerator()


class RegisterAPI(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            token = activation_token.make_token(user)
            activation_link = f"http://127.0.0.1:8000/api/v1/auth/activate/{user.id}/{token}/"
            send_mail(
                "Activate your account",
                f"Click here to activate: {activation_link}",
                "noreply@supermarket.com",
                [user.email],
            )
            return Response({"success": True, "message": "Registration successful. Check email to activate account."}, status=status.HTTP_201_CREATED)
        return Response({"success": False, "errors": serializer.errors}, status=status.HTTP_400_BAD_REQUEST)


class ActivationAPI(APIView):
    permission_classes = [AllowAny]

    def get(self, request, user_id, token):
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response(
                {"error": "User not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if user.is_active:
            return Response(
                {"message": "Account already activated"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not activation_token.check_token(user, token):
            return Response(
                {"error": "Invalid or expired activation link"},
                status=status.HTTP_400_BAD_REQUEST
            )

        user.is_active = True
        user.status = "active"
        user.save()

        return Response(
            {"message": "Account activated successfully"},
            status=status.HTTP_200_OK
        )


class LoginAPI(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = loginseriallizer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data["email"]
        password = serializer.validated_data["password"]

        user = serializer.validated_data["user"]

        refresh = RefreshToken.for_user(user)
        response = Response({
            "message": "Login successful",
            "user": {"id": user.id, "email": user.email, "username": user.username, "role": user.role}
        })

        
        response.set_cookie("access_token", str(refresh.access_token), httponly=True, samesite="Lax", secure=False, path="/")
        response.set_cookie("refresh_token", str(refresh), httponly=True, samesite="Lax", secure=False, path="/")
        return response


class RefreshAPI(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        refresh_token = request.COOKIES.get("refresh_token")
        if not refresh_token:
            return Response({"error": "Not authenticated"}, status=401)
        try:
            refresh = RefreshToken(refresh_token)
            response = Response({"message": "Token refreshed"})
            response.set_cookie("access_token", str(refresh.access_token), httponly=True, samesite="Lax", secure=False, path="/")
            return response
        except Exception:
            return Response({"error": "Invalid/Expired refresh token"}, status=401)


class LogoutAPI(APIView):
    # authentication_classes = [CookieJWTAuthentication]
    # permission_classes = [IsAuthenticated]

    def post(self, request):
        response = Response({"message": "Logout successful"})
        response.delete_cookie("access_token", path='/')
        response.delete_cookie("refresh_token", path='/')
        return response


class UserIsLogged(APIView):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({
            "id": user.id,
            "email": user.email,
            "username": user.username,
            "role": user.role
        })



class ChangePasswordAPI(APIView):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = request.user
        old_password = serializer.validated_data["old_password"]
        new_password = serializer.validated_data["new_password"]

        if not user.check_password(old_password):
            return Response(
                {"old_password": ["Old password is incorrect"]},
                status=status.HTTP_400_BAD_REQUEST
            )

        user.set_password(new_password)
        user.save()

        return Response(
            {"message": "Password changed successfully"},
            status=status.HTTP_200_OK
        )
