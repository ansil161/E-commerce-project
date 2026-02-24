

from rest_framework import serializers
from .models import Cart,Cartitem

class cartitemSerial(serializers.ModelSerializer):
    product_name = serializers.CharField(source="product.name", read_only=True)
    product_price = serializers.DecimalField(
        source="product.price", max_digits=10, decimal_places=2, read_only=True
    )
    product_image = serializers.ImageField(
        source="product.image", read_only=True
    )

    class Meta:
        model = Cartitem
        fields = ["id", "product", "product_name", "product_price", "product_image", "qty"]


class Addttocartserial(serializers.Serializer):
    product_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1, max_value=5)


class cartserial(serializers.ModelSerializer):
    items = cartitemSerial(many=True, read_only=True)

    class Meta:
        model = Cart
        fields = ["id", "user", "items"]
