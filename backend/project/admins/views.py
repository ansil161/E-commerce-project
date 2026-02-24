from django.shortcuts import render
from django.contrib.auth import get_user_model
from rest_framework.views import APIView
from .serializer import AdminSerializer,ProductSerializer,Orderserializer
from rest_framework.response import Response
from rest_framework import status

from product.models import Product
from order.models import Order
from rest_framework.parsers import MultiPartParser,FormParser
User = get_user_model()


# Create your views here.


class adminuser(APIView):

    def get(self,request):
        # if request.user.role!='admin':
        #     return Response({'error':'permission denied'},status=status.HTTP_403_FORBIDDEN)
        user=User.objects.all()
        serializer=AdminSerializer(user,many=True)
        return Response(serializer.data)
    
    
    
class adminproduct(APIView):
    parser_classes = [MultiPartParser, FormParser]

    def get(self, request):
        products = Product.objects.all()
        serializer = ProductSerializer(
            products, many=True, context={"request": request}
        )
        return Response(serializer.data)

    def post(self, request):
        name = request.data.get("name")

        if Product.objects.filter(name__iexact=name).exists():
            return Response(
                {"message": "The item already exists"},
                status=status.HTTP_409_CONFLICT
            )

        serializer = ProductSerializer(data=request.data)
        if serializer.is_valid():
            product = serializer.save()
            return Response(
                {
                    "message": "Item added successfully",
                    "data": ProductSerializer(product).data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



class adminproductdetail(APIView):
    parser_classes = [MultiPartParser, FormParser]

    def get_object(self, pk):
        try:
            return Product.objects.get(pk=pk)
        except Product.DoesNotExist:
            return None

    def put(self, request, pk):
        product = self.get_object(pk)
        if not product:
            return Response(
                {"message": "Product not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ProductSerializer(product, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Product updated successfully", "data": serializer.data}
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        product = self.get_object(pk)
        if not product:
            return Response(
                {"message": "Product not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        product.delete()
        return Response(
            {"message": "Product deleted successfully"},
            status=status.HTTP_200_OK
        )


 

class Userdeatails(APIView):

    def get(self,request,pk):
        try:
            user=User.objects.get(pk=pk)

        except User.DoesNotExist:
            return Response({'message':"the user is does not exist"},status=status.HTTP_404_NOT_FOUND)
            
        serilizer=AdminSerializer(user)
        return Response(serilizer.data)
    
    def patch(self,request,pk):

        try:
            user=User.objects.get(pk=pk)

        except User.DoesNotExist:
            return Response({'message':"the user is does not exist"},status=status.HTTP_404_NOT_FOUND)
            
        status_value=request.data.get('status')

        if status_value not in ['active','inactive']:
            return Response({
                'message':"invalid status"
            },status=status.HTTP_400_BAD_REQUEST)
        user.status=status_value
        user.save()
        return Response({
            'message':'status updated',
            'status':user.status
        },status=status.HTTP_200_OK)
    


class Userorder(APIView):
    def get(self,request,pk):
        order=Order.objects.filter(user_id=pk)
        
        
        serializer=Orderserializer(order,many=True)
   
        return Response(serializer.data,status=status.HTTP_200_OK)
    
    def patch(self,request,pk):
        try:
            order=Order.objects.get(pk=pk)

        except Order.DoesNotExist:
            return Response({'message':'the order doe not exist'},status=status.HTTP_404_NOT_FOUND)  
        newstatus=request.data.get('status')  
        if newstatus not in ['Pending','Success','Cancelled']:
            return Response({'message':'invalid status'},status=status.HTTP_400_BAD_REQUEST)
        
        order.status=newstatus
        order.save()
        return Response({'message':'order status updated','status':order.status},status=status.HTTP_200_OK)
    


class AllOrders(APIView):
    def get(self,request):
        
        a=Order.objects.all()
        serializer=Orderserializer(a,many=True)
        return Response(serializer.data,status=status.HTTP_200_OK)

        
       
        
    


    
    