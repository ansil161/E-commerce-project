from rest_framework import serializers
from .models import Wishlist

class wishlistserial(serializers.ModelSerializer):
    productId = serializers.IntegerField(source="product.id", read_only=True)
    name = serializers.CharField(source="product.name", read_only=True)
    price = serializers.FloatField(source="product.price", read_only=True)
    image = serializers.ImageField(source="product.image", read_only=True)

    class Meta:
        model = Wishlist
        fields = ["id", "productId", "name", "price", "image"]
        
        
        
        