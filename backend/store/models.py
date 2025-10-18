from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator, MaxValueValidator
from django.utils.text import slugify
from django.utils import timezone


class Category(models.Model):
    """Product categories"""
    name = models.CharField(max_length=200, unique=True)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='categories/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = 'Categories'
        ordering = ['name']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Product(models.Model):
    """Product model"""
    name = models.CharField(max_length=300)
    slug = models.SlugField(max_length=300, unique=True, blank=True)
    description = models.TextField()
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='products')
    price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    discount_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True, validators=[MinValueValidator(0)])
    stock = models.IntegerField(validators=[MinValueValidator(0)], default=0)
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)

    # Shipping-related fields
    weight_kg = models.DecimalField(max_digits=6, decimal_places=3, default=0.1, help_text="Weight in kilograms")
    length_cm = models.DecimalField(max_digits=6, decimal_places=2, default=0, help_text="Length in centimeters")
    width_cm = models.DecimalField(max_digits=6, decimal_places=2, default=0, help_text="Width in centimeters")
    height_cm = models.DecimalField(max_digits=6, decimal_places=2, default=0, help_text="Height in centimeters")
    requires_shipping = models.BooleanField(default=True, help_text="Whether this product requires shipping calculation")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    @property
    def final_price(self):
        """Return the final price (discount if available, else regular price)"""
        if self.discount_price and self.discount_price < self.price:
            return self.discount_price
        return self.price

    @property
    def average_rating(self):
        """Calculate average rating from reviews"""
        reviews = self.reviews.all()
        if reviews:
            return sum(review.rating for review in reviews) / len(reviews)
        return 0

    @property
    def in_stock(self):
        """Check if product is in stock"""
        return self.stock > 0

    def get_flash_sale_price(self):
        """Get the current flash sale price if applicable"""
        from django.utils import timezone
        now = timezone.now()

        # Check if product is in any active flash sale
        active_sales = self.flash_sales.filter(
            is_active=True,
            start_time__lte=now,
            end_time__gte=now
        )

        if active_sales.exists():
            sale = active_sales.first()
            discount = sale.discount_percentage / 100
            return self.final_price * (1 - discount)

        return None

    def get_price_in_currency(self, currency_code, base_currency_rate=1):
        """Get product price in specified currency"""
        from django.apps import apps
        Currency = apps.get_model('store', 'Currency')

        try:
            currency = Currency.objects.get(code=currency_code.upper(), is_active=True)
            # Convert from base currency (NGN) to target currency
            price_in_ngn = self.final_price
            return price_in_ngn * currency.exchange_rate
        except Currency.DoesNotExist:
            # Fallback to base price if currency not found
            return self.final_price

    def get_current_price(self, currency_code='NGN'):
        """Get the current effective price considering flash sales and currency"""
        flash_sale_price = self.get_flash_sale_price()

        if flash_sale_price:
            # Apply currency conversion to flash sale price
            return self.get_price_in_currency(currency_code, flash_sale_price)
        else:
            # Apply currency conversion to regular price
            return self.get_price_in_currency(currency_code)

    def __str__(self):
        return self.name


class ProductImage(models.Model):
    """Multiple images for a product"""
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='products/')
    is_primary = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-is_primary', 'created_at']

    def __str__(self):
        return f"Image for {self.product.name}"


class Review(models.Model):
    """Product reviews"""
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='reviews')
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reviews')
    rating = models.IntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)])
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        unique_together = ('product', 'user')

    def __str__(self):
        return f"{self.user.username} - {self.product.name} ({self.rating}/5)"


class UserProfile(models.Model):
    """Extended user profile"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)
    city = models.CharField(max_length=100, blank=True)
    state = models.CharField(max_length=100, blank=True)
    country = models.CharField(max_length=100, default='Nigeria')
    postal_code = models.CharField(max_length=20, blank=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username}'s Profile"


class Order(models.Model):
    """Customer orders"""
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('shipped', 'Shipped'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled'),
    ]

    PAYMENT_STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('paid', 'Paid'),
        ('failed', 'Failed'),
        ('refunded', 'Refunded'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='orders')
    order_number = models.CharField(max_length=100, unique=True, blank=True)
    
    # Shipping information
    full_name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    address = models.TextField()
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    country = models.CharField(max_length=100, default='Nigeria')
    postal_code = models.CharField(max_length=20, blank=True)
    
    # Order details
    subtotal = models.DecimalField(max_digits=10, decimal_places=2)
    shipping_cost = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    
    # Status
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    payment_status = models.CharField(max_length=20, choices=PAYMENT_STATUS_CHOICES, default='pending')
    payment_method = models.CharField(max_length=50, default='paystack')
    payment_reference = models.CharField(max_length=200, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    paid_at = models.DateTimeField(null=True, blank=True)
    shipped_at = models.DateTimeField(null=True, blank=True)
    delivered_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.order_number:
            import uuid
            self.order_number = f"ORD-{uuid.uuid4().hex[:10].upper()}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Order {self.order_number} - {self.user.username}"


class OrderItem(models.Model):
    """Items in an order"""
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.IntegerField(validators=[MinValueValidator(1)])
    price = models.DecimalField(max_digits=10, decimal_places=2)  # Price at time of purchase
    
    class Meta:
        ordering = ['id']

    @property
    def subtotal(self):
        return self.price * self.quantity

    def __str__(self):
        return f"{self.quantity}x {self.product.name} in Order {self.order.order_number}"


class Cart(models.Model):
    """Shopping cart"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='cart')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Cart - {self.user.username}"

    @property
    def total_items(self):
        return sum(item.quantity for item in self.items.all())

    @property
    def subtotal(self):
        return sum(item.subtotal for item in self.items.all())


class CartItem(models.Model):
    """Items in shopping cart"""
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.IntegerField(validators=[MinValueValidator(1)], default=1)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('cart', 'product')
        ordering = ['created_at']

    @property
    def subtotal(self):
        return self.product.final_price * self.quantity

    def __str__(self):
        return f"{self.quantity}x {self.product.name}"


class Notification(models.Model):
    """User notifications"""
    NOTIFICATION_TYPES = [
        ('order', 'Order Update'),
        ('promotion', 'Promotion'),
        ('system', 'System'),
        ('wishlist', 'Wishlist'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    title = models.CharField(max_length=200)
    message = models.TextField()
    type = models.CharField(max_length=20, choices=NOTIFICATION_TYPES, default='system')
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} - {self.title}"


class Activity(models.Model):
    """User activity log"""
    ACTIVITY_TYPES = [
        ('login', 'User Login'),
        ('logout', 'User Logout'),
        ('order_placed', 'Order Placed'),
        ('order_delivered', 'Order Delivered'),
        ('profile_updated', 'Profile Updated'),
        ('password_changed', 'Password Changed'),
        ('wishlist_added', 'Wishlist Item Added'),
        ('wishlist_removed', 'Wishlist Item Removed'),
        ('review_added', 'Review Added'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='activities')
    activity_type = models.CharField(max_length=20, choices=ACTIVITY_TYPES)
    description = models.TextField()
    metadata = models.JSONField(default=dict, blank=True)  # For additional data
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} - {self.activity_type}"


class UserSettings(models.Model):
    """User preferences and settings"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='settings')
    email_notifications = models.BooleanField(default=True)
    sms_notifications = models.BooleanField(default=False)
    marketing_emails = models.BooleanField(default=True)
    language = models.CharField(max_length=10, default='en')
    currency = models.CharField(max_length=3, default='USD')
    two_factor_enabled = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class Wishlist(models.Model):
    """User wishlist"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='wishlist')
    products = models.ManyToManyField(Product, related_name='wishlisted_by')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username}'s Wishlist"


class Currency(models.Model):
    """Currency model for exchange rates"""
    code = models.CharField(max_length=3, unique=True)  # NGN, USD, EUR, GBP
    name = models.CharField(max_length=100)
    symbol = models.CharField(max_length=5)
    exchange_rate = models.DecimalField(max_digits=12, decimal_places=6, validators=[MinValueValidator(0)])
    is_active = models.BooleanField(default=True)
    is_base_currency = models.BooleanField(default=False)  # NGN is base currency
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['code']

    def save(self, *args, **kwargs):
        # Ensure only one base currency
        if self.is_base_currency:
            Currency.objects.filter(is_base_currency=True).update(is_base_currency=False)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.code} - {self.name}"


class FlashSale(models.Model):
    """Flash sale model"""
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    discount_percentage = models.DecimalField(max_digits=5, decimal_places=2, validators=[MinValueValidator(0), MaxValueValidator(100)])
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    is_active = models.BooleanField(default=True)
    products = models.ManyToManyField(Product, related_name='flash_sales', blank=True)
    categories = models.ManyToManyField(Category, related_name='flash_sales', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-start_time']

    def save(self, *args, **kwargs):
        # Auto-deactivate if end time has passed
        if self.end_time < timezone.now():
            self.is_active = False
        super().save(*args, **kwargs)

    @property
    def is_ongoing(self):
        """Check if sale is currently ongoing"""
        now = timezone.now()
        return self.is_active and self.start_time <= now <= self.end_time

    @property
    def is_upcoming(self):
        """Check if sale is upcoming"""
        now = timezone.now()
        return self.is_active and self.start_time > now

    @property
    def is_expired(self):
        """Check if sale has expired"""
        now = timezone.now()
        return self.end_time < now

class Deal(models.Model):
    """Special deals and promotions"""
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    discount_type = models.CharField(max_length=20, choices=[
        ('percentage', 'Percentage'),
        ('fixed_amount', 'Fixed Amount'),
    ], default='percentage')
    discount_value = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    minimum_purchase = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    maximum_discount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    start_date = models.DateTimeField()
    end_date = models.DateTimeField()
    is_active = models.BooleanField(default=True)
    usage_limit = models.IntegerField(null=True, blank=True)  # null = unlimited
    used_count = models.IntegerField(default=0)
    applicable_products = models.ManyToManyField(Product, related_name='deals', blank=True)
    applicable_categories = models.ManyToManyField(Category, related_name='deals', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-start_date']

    def is_valid(self):
        """Check if deal is currently valid"""
        now = timezone.now()
        return (
            self.is_active and
            self.start_date <= now <= self.end_date and
            (self.usage_limit is None or self.used_count < self.usage_limit)
        )

    def calculate_discount(self, product_price):
        """Calculate discount amount for a given product price"""
        if self.discount_type == 'percentage':
            discount = (product_price * self.discount_value) / 100
        else:
            discount = self.discount_value

        if self.maximum_discount and discount > self.maximum_discount:
            discount = self.maximum_discount

        return min(discount, product_price)  # Can't discount more than product price

    def apply_deal(self, product_price, quantity=1):
        """Apply deal to product price"""
        if not self.is_valid():
            return product_price * quantity

        discount = self.calculate_discount(product_price)
        return (product_price - discount) * quantity

    def __str__(self):
        return f"{self.title} ({self.discount_value}{'%' if self.discount_type == 'percentage' else ' ' + str(self.discount_value)} off)"


class NewArrival(models.Model):
    """Track new product arrivals"""
    product = models.OneToOneField(Product, on_delete=models.CASCADE, related_name='new_arrival')
    arrival_date = models.DateTimeField(default=timezone.now)
    featured_until = models.DateTimeField(null=True, blank=True)
    is_featured = models.BooleanField(default=True)
    priority = models.IntegerField(default=0)  # Higher number = higher priority
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-priority', '-arrival_date']

    def is_currently_featured(self):
        """Check if new arrival is currently featured"""
        if not self.is_featured:
            return False

        if self.featured_until and self.featured_until < timezone.now():
            return False

        # Featured for 30 days by default
        thirty_days_ago = timezone.now() - timezone.timedelta(days=30)
        return self.arrival_date >= thirty_days_ago

    def __str__(self):
        return f"New Arrival: {self.product.name}"


class ShippingZone(models.Model):
    """Define shipping zones and rates"""
    name = models.CharField(max_length=100)
    countries = models.JSONField(default=list, help_text="List of countries this zone covers")
    states = models.JSONField(default=list, help_text="List of states this zone covers")
    cities = models.JSONField(default=list, help_text="List of cities this zone covers")
    is_active = models.BooleanField(default=True)
    priority = models.IntegerField(default=0, help_text="Higher priority zones are checked first")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-priority', 'name']

    def __str__(self):
        return self.name


class ShippingMethod(models.Model):
    """Different shipping options"""
    name = models.CharField(max_length=100)  # 'Standard', 'Express', 'Overnight'
    description = models.TextField(blank=True)
    base_rate = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    per_kg_rate = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    per_item_rate = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    free_shipping_threshold = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    minimum_order_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    maximum_order_amount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    estimated_days_min = models.IntegerField(default=1)
    estimated_days_max = models.IntegerField(default=3)
    is_active = models.BooleanField(default=True)
    zones = models.ManyToManyField(ShippingZone, related_name='methods')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']

    def calculate_cost(self, total_weight_kg, item_count, order_subtotal):
        """Calculate total shipping cost for this method"""
        # Check minimum order amount
        if order_subtotal < self.minimum_order_amount:
            return None

        # Check maximum order amount
        if self.maximum_order_amount and order_subtotal > self.maximum_order_amount:
            return None

        # Calculate base cost
        total_cost = self.base_rate

        # Add weight-based cost
        total_cost += total_weight_kg * self.per_kg_rate

        # Add per-item cost
        total_cost += item_count * self.per_item_rate

        # Apply free shipping threshold
        if self.free_shipping_threshold and order_subtotal >= self.free_shipping_threshold:
            total_cost = 0

        return max(0, total_cost)  # Ensure non-negative cost

    def get_estimated_delivery(self):
        """Get estimated delivery time range"""
        return f"{self.estimated_days_min}-{self.estimated_days_max} business days"

    def __str__(self):
        return f"{self.name} - ₦{self.base_rate}"


class ReturnPolicy(models.Model):
    """Configurable return policies for products and categories"""
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)

    # Return conditions
    return_window_days = models.IntegerField(default=30, help_text="Number of days customer can return item")
    requires_original_packaging = models.BooleanField(default=True)
    requires_tags_attached = models.BooleanField(default=True)
    requires_receipt = models.BooleanField(default=True)

    # Return types allowed
    allows_exchange = models.BooleanField(default=True)
    allows_refund = models.BooleanField(default=True)
    allows_store_credit = models.BooleanField(default=True)

    # Costs and fees
    return_shipping_paid_by = models.CharField(max_length=20, choices=[
        ('customer', 'Customer'),
        ('store', 'Store'),
        ('conditional', 'Conditional'),
    ], default='store')
    restocking_fee_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=0)

    # Applicability
    applies_to_all_products = models.BooleanField(default=True)
    applicable_products = models.ManyToManyField(Product, related_name='return_policies', blank=True)
    applicable_categories = models.ManyToManyField(Category, related_name='return_policies', blank=True)
    excluded_products = models.ManyToManyField(Product, related_name='excluded_from_returns', blank=True)
    excluded_categories = models.ManyToManyField(Category, related_name='excluded_from_returns', blank=True)

    # Status
    is_active = models.BooleanField(default=True)
    priority = models.IntegerField(default=0, help_text="Higher priority policies override lower ones")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-priority', '-created_at']

    def is_applicable_to_product(self, product):
        """Check if this policy applies to a specific product"""
        if not self.is_active:
            return False

        # If policy applies to all products and product is not excluded
        if self.applies_to_all_products and product not in self.excluded_products.all():
            return True

        # Check if product is specifically included
        if product in self.applicable_products.all():
            return True

        # Check if product's category is included and not excluded
        if (product.category in self.applicable_categories.all() and
            product.category not in self.excluded_categories.all()):
            return True

        return False

    def __str__(self):
        return f"{self.name} ({self.return_window_days} days)"


class ReturnRequest(models.Model):
    """Customer return requests"""
    RETURN_STATUS_CHOICES = [
        ('pending', 'Pending Review'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('processing', 'Processing Return'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]

    RETURN_TYPE_CHOICES = [
        ('refund', 'Refund'),
        ('exchange', 'Exchange'),
        ('store_credit', 'Store Credit'),
    ]

    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='return_requests')
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='return_requests')
    quantity = models.IntegerField(validators=[MinValueValidator(1)])
    return_type = models.CharField(max_length=20, choices=RETURN_TYPE_CHOICES)
    reason = models.TextField()

    # Customer provided info
    customer_notes = models.TextField(blank=True)
    condition_description = models.TextField(help_text="Customer's description of item condition")
    images = models.ManyToManyField(ProductImage, related_name='return_requests', blank=True)

    # Return details
    return_policy = models.ForeignKey(ReturnPolicy, on_delete=models.SET_NULL, null=True)
    requested_at = models.DateTimeField(auto_now_add=True)
    approved_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    # Status and admin notes
    status = models.CharField(max_length=20, choices=RETURN_STATUS_CHOICES, default='pending')
    admin_notes = models.TextField(blank=True)
    internal_notes = models.TextField(blank=True)

    # Refund/Exchange details
    refund_amount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    exchange_product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True, blank=True, related_name='exchange_requests')
    store_credit_amount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)

    class Meta:
        ordering = ['-requested_at']

    def is_within_return_window(self):
        """Check if return request is within the allowed window"""
        if not self.return_policy:
            return False

        days_since_purchase = (timezone.now() - self.order.created_at).days
        return days_since_purchase <= self.return_policy.return_window_days

    def calculate_refund_amount(self):
        """Calculate the refund amount based on policy"""
        if not self.return_policy or self.return_type != 'refund':
            return 0

        # Get the price paid for this specific item
        order_item = self.order.items.filter(product=self.product).first()
        if not order_item:
            return 0

        refund_amount = order_item.price * self.quantity

        # Apply restocking fee if applicable
        if self.return_policy.restocking_fee_percentage > 0:
            restocking_fee = refund_amount * (self.return_policy.restocking_fee_percentage / 100)
            refund_amount -= restocking_fee

        return max(0, refund_amount)

    def approve(self, admin_user):
        """Approve the return request"""
        from django.contrib.auth.models import User

        self.status = 'approved'
        self.approved_at = timezone.now()
        self.save()

        # Create activity log
        Activity.objects.create(
            user=admin_user,
            activity_type='return_approved',
            description=f'Return request approved for Order #{self.order.order_number}',
            metadata={'return_id': self.id, 'product': self.product.name}
        )

    def complete(self):
        """Mark the return as completed"""
        self.status = 'completed'
        self.completed_at = timezone.now()
        self.save()

    def __str__(self):
        return f"Return #{self.id} - {self.order.order_number} ({self.product.name})"
