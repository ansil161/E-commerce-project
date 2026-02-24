
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from django.shortcuts import get_object_or_404
from django.contrib.auth import get_user_model
from .serializer import wishlistserial

from rest_framework.permissions import IsAuthenticated
from account.authenticaion import CookieJWTAuthentication
from .models import Wishlist
from product.models import Product

User=get_user_model()

# Create your views here.
class wishlist(APIView):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):
        wish = Wishlist.objects.filter(user=request.user)
        serializer = wishlistserial(wish, many=True, context={"request": request})
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        product_id = request.data.get("productId")

        if not product_id:
            return Response(
                {"error": "productId is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response(
                {"error": "Product not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        wishlist_item, created = Wishlist.objects.get_or_create(
            user=request.user,
            product=product
        )

        if created:
            return Response(
                {"message": f"{product.name} added to wishlist"},
                status=status.HTTP_201_CREATED
            )

        return Response(
            {"message": f"{product.name} is already in wishlist"},
            status=status.HTTP_200_OK
        )
    
    
class Wishlistitemapi(APIView):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def delete(self, request, item_id):
        try:
            item = Wishlist.objects.get(
                id=item_id,
                user=request.user
            )
        except Wishlist.DoesNotExist:
            return Response(
                {"error": "Wishlist item not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        item.delete()
        return Response(
            {"message": "Item removed from wishlist"},
            status=status.HTTP_200_OK
        )
