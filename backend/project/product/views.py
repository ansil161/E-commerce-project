from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from django.shortcuts import get_object_or_404
from django.contrib.auth import get_user_model
from .serializer import productserial
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated,AllowAny



from .models import Product


User = get_user_model()

# Create your views here.


    
class productapi(APIView):
   
    permission_classes = [AllowAny] 

    def get(self, request):
        category = request.GET.get("category")
        products = Product.objects.all()
        search=request.GET.get('search')

        if category:
            products = products.filter(category__iexact=category)
        if search:
            products=products.filter(name__icontains=search)    


        serializer = productserial(products, many=True, context={"request": request})
        return Response(serializer.data)
    



class Productdetailapi(APIView):
    permission_classes = [AllowAny]

    def get(self, request, pk):
        try:
            product = Product.objects.get(id=pk)
        except Product.DoesNotExist:
            return Response(
                {"error": "Product not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = productserial(product, context={"request": request})
        return Response(serializer.data, status=status.HTTP_200_OK)    




