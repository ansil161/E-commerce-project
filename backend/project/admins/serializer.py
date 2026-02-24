from rest_framework import serializers
from django.contrib.auth import get_user_model


from product.models import Product
from order.models import Order,OrderItem



User=get_user_model()



class AdminSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=[
            "id","username","email","role","status","is_active","date_joined",
        ]


class ProductSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(use_url=True)
    class Meta:
        model=Product
        fields=['id','name','category','price','stock','image']



class Orderitemserializer(serializers.ModelSerializer):
    product_name=serializers.CharField(source='product.name',read_only=True)
    class Meta:
        model=OrderItem
        fields=['product_name','order','product','qty','price']


class Orderserializer(serializers.ModelSerializer):
    items=Orderitemserializer(many=True,read_only=True)
    class Meta:
        model=Order
        fields=['total','id','status','address','phone','pincode','user_id','created_at','items']