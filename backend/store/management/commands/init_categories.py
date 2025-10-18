from django.core.management.base import BaseCommand
from store.models import Category

class Command(BaseCommand):
    help = 'Initialize database with default categories and sample data'

    def handle(self, *args, **options):
        categories_data = [
            {
                'name': 'Electronics',
                'description': 'Latest gadgets, smartphones, laptops, and electronic accessories',
                'is_active': True,
            },
            {
                'name': 'Fashion',
                'description': 'Trendy clothing, shoes, and fashion accessories for men and women',
                'is_active': True,
            },
            {
                'name': 'Home & Garden',
                'description': 'Furniture, decor, appliances, and gardening supplies',
                'is_active': True,
            },
            {
                'name': 'Sports & Outdoors',
                'description': 'Sports equipment, outdoor gear, and fitness accessories',
                'is_active': True,
            },
            {
                'name': 'Health & Beauty',
                'description': 'Personal care, cosmetics, and wellness products',
                'is_active': True,
            },
            {
                'name': 'Books & Media',
                'description': 'Books, movies, music, and digital media',
                'is_active': True,
            },
            {
                'name': 'Toys & Games',
                'description': 'Toys, games, and entertainment for all ages',
                'is_active': True,
            },
            {
                'name': 'Automotive',
                'description': 'Car parts, accessories, and automotive tools',
                'is_active': True,
            },
        ]

        created_count = 0
        for category_data in categories_data:
            category, created = Category.objects.get_or_create(
                name=category_data['name'],
                defaults=category_data
            )
            if created:
                created_count += 1
                self.stdout.write(
                    self.style.SUCCESS(f'Created category: {category.name}')
                )
            else:
                # Update existing category if needed
                for key, value in category_data.items():
                    if key != 'name' and getattr(category, key) != value:
                        setattr(category, key, value)
                        category.save()
                        self.stdout.write(
                            f'Updated category: {category.name}'
                        )
                        break

        self.stdout.write(
            self.style.SUCCESS(f'Successfully initialized {created_count} categories')
        )
