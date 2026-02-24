from django.db import transaction
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import get_user_model
from .serializer import Orderserial, Ordercreateserial
from .models import Order, OrderItem
from cart.models import Cart
from rest_framework.permissions import IsAuthenticated
from account.authenticaion import CookieJWTAuthentication
from 

User = get_user_model()


class Orderapi(APIView):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = Ordercreateserial(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = request.user
        cart, _ = Cart.objects.get_or_create(user=user)
        cart_items = cart.items.select_related("product")

        if not cart_items.exists():
            return Response({"error": "Cart is empty"}, status=400)

        total = sum(item.product.price * item.qty for item in cart_items)

        try:
            with transaction.atomic():
                order = Order.objects.create(
                    user=user,
                    total=total,
                    status="Pending",
                    **serializer.validated_data
                )

                for item in cart_items:
               
                    if item.qty > item.product.stock:
                        raise ValueError(f"Not enough stock for {item.product.name}")

                    OrderItem.objects.create(
                        order=order,
                        product=item.product,
                        qty=item.qty,
                        price=item.product.price
                    )

                cart_items.delete()

        except Exception as e:
            return Response({"error": f"Order creation failed: {str(e)}"}, status=500)

        return Response(
            {"message": "Order created successfully", "order": Orderserial(order, context={"request": request}).data},
            status=201
        )
