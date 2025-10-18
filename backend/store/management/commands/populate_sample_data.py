from django.core.management.base import BaseCommand
from django.utils import timezone
from store.models import Category, Product, ProductImage, Currency

class Command(BaseCommand):
    help = 'Populate sample data for the store'

    def handle(self, *args, **options):
        # Create sample currencies
        currencies_data = [
            {'code': 'NGN', 'name': 'Nigerian Naira', 'symbol': '₦', 'rate': 1.0, 'is_base': True},
            {'code': 'USD', 'name': 'US Dollar', 'symbol': '$', 'rate': 1600.0, 'is_base': False},
            {'code': 'EUR', 'name': 'Euro', 'symbol': '€', 'rate': 1750.0, 'is_base': False},
            {'code': 'GBP', 'name': 'British Pound', 'symbol': '£', 'rate': 2000.0, 'is_base': False},
        ]

        for curr_data in currencies_data:
            currency, created = Currency.objects.get_or_create(
                code=curr_data['code'],
                defaults={
                    'name': curr_data['name'],
                    'symbol': curr_data['symbol'],
                    'exchange_rate': curr_data['rate'],
                    'is_active': True,
                    'is_base_currency': curr_data['is_base']
                }
            )
            if created:
                self.stdout.write(f'Created currency: {currency}')

        # Create sample categories
        categories_data = [
            {'name': 'Electronics', 'description': 'Electronic devices and gadgets'},
            {'name': 'Fashion', 'description': 'Clothing and accessories'},
            {'name': 'Home & Garden', 'description': 'Home improvement and garden supplies'},
            {'name': 'Sports', 'description': 'Sports equipment and accessories'},
            {'name': 'Books', 'description': 'Books and educational materials'},
            {'name': 'Beauty', 'description': 'Beauty and personal care products'},
        ]

        for cat_data in categories_data:
            category, created = Category.objects.get_or_create(
                name=cat_data['name'],
                defaults={
                    'description': cat_data['description'],
                    'is_active': True
                }
            )
            if created:
                self.stdout.write(f'Created category: {category}')

        # Create sample products
        products_data = [
            {
                'name': 'Premium Wireless Headphones',
                'description': 'High-quality wireless headphones with noise cancellation',
                'price': 299.99,
                'stock': 50,
                'category_name': 'Electronics',
                'is_featured': True,
            },
            {
                'name': 'Smart Fitness Watch',
                'description': 'Advanced fitness tracking watch with heart rate monitor',
                'price': 199.99,
                'stock': 30,
                'category_name': 'Electronics',
                'is_featured': True,
            },
            {
                'name': 'Professional Camera Lens',
                'description': '85mm f/1.4 portrait lens for DSLR cameras',
                'price': 599.99,
                'stock': 15,
                'category_name': 'Electronics',
                'is_featured': True,
            },
            {
                'name': 'Ergonomic Office Chair',
                'description': 'Comfortable office chair with lumbar support',
                'price': 349.99,
                'stock': 20,
                'category_name': 'Home & Garden',
                'is_featured': False,
            },
            {
                'name': 'Organic Cotton T-Shirt',
                'description': 'Comfortable 100% organic cotton t-shirt',
                'price': 29.99,
                'stock': 100,
                'category_name': 'Fashion',
                'is_featured': False,
            },
            {
                'name': 'Yoga Mat Premium',
                'description': 'Non-slip yoga mat made from natural rubber',
                'price': 49.99,
                'stock': 40,
                'category_name': 'Sports',
                'is_featured': False,
            },
        ]

        for prod_data in products_data:
            category = Category.objects.get(name=prod_data['category_name'])

            product, created = Product.objects.get_or_create(
                name=prod_data['name'],
                defaults={
                    'description': prod_data['description'],
                    'category': category,
                    'price': prod_data['price'],
                    'stock': prod_data['stock'],
                    'is_active': True,
                    'is_featured': prod_data['is_featured']
                }
            )
            if created:
                self.stdout.write(f'Created product: {product}')

        # Summary
        self.stdout.write(
            self.style.SUCCESS(
                f'Successfully created:\n'
                f'  Categories: {Category.objects.count()}\n'
                f'  Products: {Product.objects.count()}\n'
                f'  Featured Products: {Product.objects.filter(is_featured=True).count()}\n'
                f'  Currencies: {Currency.objects.count()}'
            )
        )
