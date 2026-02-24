from django.db import models

# Create your models here.
def product_image_path(instance, filename):
    if instance.category.lower() == "vegetable":
        return f"vegetable/{filename}"
    return f"fruitsimage/{filename}"


class Product(models.Model):
    name = models.CharField(max_length=200)
    brand = models.CharField(max_length=100, blank=True)
    category = models.CharField(max_length=100)
    unit = models.CharField(max_length=50, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    stock = models.IntegerField()
    image = models.ImageField(upload_to=product_image_path, blank=True,null=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name