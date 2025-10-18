from django.core.management.base import BaseCommand
from store.models import Currency

class Command(BaseCommand):
    help = 'Initialize database with default currencies'

    def handle(self, *args, **options):
        currencies_data = [
            {
                'code': 'NGN',
                'name': 'Nigerian Naira',
                'symbol': '₦',
                'exchange_rate': 1.0,
                'is_active': True,
                'is_base_currency': True,
            },
            {
                'code': 'USD',
                'name': 'US Dollar',
                'symbol': '$',
                'exchange_rate': 1600.0,  # 1 USD = 1600 NGN (approximate)
                'is_active': True,
                'is_base_currency': False,
            },
            {
                'code': 'EUR',
                'name': 'Euro',
                'symbol': '€',
                'exchange_rate': 1750.0,  # 1 EUR = 1750 NGN (approximate)
                'is_active': True,
                'is_base_currency': False,
            },
            {
                'code': 'GBP',
                'name': 'British Pound',
                'symbol': '£',
                'exchange_rate': 2000.0,  # 1 GBP = 2000 NGN (approximate)
                'is_active': True,
                'is_base_currency': False,
            },
        ]

        created_count = 0
        updated_count = 0

        for currency_data in currencies_data:
            currency, created = Currency.objects.get_or_create(
                code=currency_data['code'],
                defaults=currency_data
            )

            if created:
                created_count += 1
                self.stdout.write(
                    self.style.SUCCESS(f'Created currency: {currency.code} - {currency.name}')
                )
            else:
                # Update existing currency if needed
                updated = False
                for key, value in currency_data.items():
                    if key != 'code' and getattr(currency, key) != value:
                        setattr(currency, key, value)
                        updated = True

                if updated:
                    currency.save()
                    updated_count += 1
                    self.stdout.write(
                        f'Updated currency: {currency.code} - {currency.name}'
                    )

        self.stdout.write(
            self.style.SUCCESS(f'Successfully initialized {created_count} currencies')
        )

        if updated_count > 0:
            self.stdout.write(
                self.style.SUCCESS(f'Updated {updated_count} existing currencies')
            )
