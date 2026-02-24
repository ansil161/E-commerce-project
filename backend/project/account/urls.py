from django.urls import path
from .views import *

urlpatterns = [
    path('register/', RegisterAPI.as_view(), name='register'),
    path('activate/<int:user_id>/<str:token>/', ActivationAPI.as_view()),
    path('login/', LoginAPI.as_view(), name='login'),
    path('logout/', LogoutAPI.as_view()),
    path('refresh/', RefreshAPI.as_view(), name='token_refresh'),
    path('me/', UserIsLogged.as_view()),
      path("auth/change-password/", ChangePasswordAPI.as_view()),
]
