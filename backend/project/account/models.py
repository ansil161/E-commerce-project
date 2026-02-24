from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.
class User(AbstractUser):
    role_choice=(
        ('admin','Admin'),
        ('user','User')
    )
    email=models.EmailField(unique=True)
    role=models.CharField(max_length=10,choices=role_choice,default='user')
    status=models.CharField(max_length=10,default='inactive')