from django.test import TestCase
from .models import Product

# Create your tests here.


class test(TestCase):
    def test_hai(self):
        prd=Product.objects.create(
            name='ansil',
            brand='hi',
            category ='sh',
            unit=1,
            stock=10,
            description='hia iama'



        )

        self.assertEqual(prd.name,'ansil')
        self.assertEqual(prd.brand,'hi')
        self.assertEqual(prd.category,'sh')
        self.assertEqual(prd.stock,10)
        self.assertEqual(prd.unit,1)
        self.assertEqual(prd.description,'hia iama')
