


from rest_framework import serializers
from order.models import OrderItem,Order



class Orderitemserial(serializers.ModelSerializer):
    productId = serializers.IntegerField(source='product.id', read_only=True)
    name = serializers.CharField(source='product.name', read_only=True)
    image = serializers.SerializerMethodField()

    def get_image(self, obj):
        request = self.context.get('request')
        if obj.product.image:
            return request.build_absolute_uri(obj.product.image.url)
        return ""

    class Meta:
        model = OrderItem
        fields = ['id', 'productId', 'name', 'qty', 'price', 'image']

class Orderserial(serializers.ModelSerializer):
    items = Orderitemserial(many=True, read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'user', 'total', 'status', 'address', 'phone', 'pincode', 'created_at', 'items']


class Ordercreateserial(serializers.Serializer):
    address = serializers.CharField()
    phone = serializers.RegexField(
        regex=r'^[6-9]\d{9}$',
        error_messages={"invalid": "Invalid phone number"}
    )
    pincode = serializers.RegexField(
        regex=r'^[1-9][0-9]{5}$',
        error_messages={"invalid": "Invalid pincode"}
    )