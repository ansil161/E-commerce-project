from django.db import models
from product.models import Product
from django.contrib.auth import get_user_model
# Create your models here.
User=get_user_model()



class Order(models.Model):
    
    status_choice = (
        ('Pending', 'Pending'),
        ('Success', 'Success'),
    )

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=status_choice)
    address = models.CharField(max_length=255)
    phone = models.CharField(max_length=20)
    pincode = models.CharField(max_length=20)
    created_at = models.DateTimeField(auto_now_add=True)    


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    qty = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)

