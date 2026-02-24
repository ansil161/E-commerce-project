from django.shortcuts import render

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from django.shortcuts import get_object_or_404
from django.contrib.auth import get_user_model
from .serializer import cartserial,cartitemSerial,Addttocartserial

from rest_framework.permissions import IsAuthenticated,AllowAny
from account.authenticaion import CookieJWTAuthentication


from .models import Cart, Cartitem
from product.models import Product


User = get_user_model()

# Create your views here.

class Cartapi(APIView):
 
    authentication_classes = [CookieJWTAuthentication] 
    permission_classes = [IsAuthenticated]

    def get(self, request):
        cart, _ = Cart.objects.get_or_create(user=request.user)
        serializer = cartserial(cart, context={"request": request})
        return Response(serializer.data)
class Addtocartapi(APIView):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = Addttocartserial(data=request.data)
        serializer.is_valid(raise_exception=True)

        product_id = serializer.validated_data["product_id"]
        qty = serializer.validated_data["quantity"]

        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response(
                {"error": "Product not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if product.stock < qty:
            return Response(
                {"error": "Out of stock"},
                status=status.HTTP_400_BAD_REQUEST
            )

        cart, _ = Cart.objects.get_or_create(user=request.user)
        item, _ = Cartitem.objects.get_or_create(cart=cart, product=product)

        item.qty = min(item.qty + qty, 5)
        item.save()

        return Response(
            {"message": "Added to cart"},
            status=status.HTTP_200_OK
        )

class Updatecartapi(APIView):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def patch(self, request, item_id):
        qty = request.data.get("qty")

        if qty is None:
            return Response(
                {"error": "Quantity is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            item = Cartitem.objects.get(
                id=item_id,
                cart__user=request.user
            )
        except Cartitem.DoesNotExist:
            return Response(
                {"error": "Cart item not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if qty < 1:
            item.delete()
            return Response(
                {"message": "Item removed"},
                status=status.HTTP_200_OK
            )

        item.qty = qty
        item.save()

        return Response(
            {"message": "Quantity updated"},
            status=status.HTTP_200_OK
        )

class Removecartapi(APIView):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def delete(self, request, item_id):
      
        item = Cartitem.objects.filter(
            id=item_id,
            cart__user=request.user
        ).first()

       
        if not item:
            return Response(
                {"error": "Cart item not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        item.delete()
        return Response(
            {"message": "Item removed successfully"},
            status=status.HTTP_200_OK
        )