from django.db import models
from account.models import User
from product.models import Product
# Create your models here.


class Cart(models.Model):
    user=models.OneToOneField(User,on_delete=models.CASCADE)


class Cartitem(models.Model):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE,related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    qty = models.IntegerField(default=1)    

