from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from .models import (
    Category, Product, ProductImage, Review, UserProfile,
    Order, OrderItem, Cart, CartItem, Wishlist, Notification, Activity, UserSettings,
    Currency, FlashSale, Deal, NewArrival, ShippingZone, ShippingMethod,
    ReturnPolicy, ReturnRequest
)


class UserSerializer(serializers.ModelSerializer):
    """User serializer"""
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'date_joined', 'is_staff']
        read_only_fields = ['id', 'is_staff']


class UserRegistrationSerializer(serializers.ModelSerializer):
    """User registration serializer"""
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password2 = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password2', 'first_name', 'last_name']

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        return attrs

    def create(self, validated_data):
        validated_data.pop('password2')
        user = User.objects.create_user(**validated_data)
        return user


class UserProfileSerializer(serializers.ModelSerializer):
    """User profile serializer"""
    user = UserSerializer(read_only=True)

    class Meta:
        model = UserProfile
        fields = ['id', 'user', 'phone', 'address', 'city', 'state', 'country', 'postal_code', 'avatar']


class CategorySerializer(serializers.ModelSerializer):
    """Category serializer"""
    product_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'image', 'is_active', 'product_count', 'created_at']

    def get_product_count(self, obj):
        return obj.products.filter(is_active=True).count()


class ProductImageSerializer(serializers.ModelSerializer):
    """Product image serializer"""
    class Meta:
        model = ProductImage
        fields = ['id', 'image', 'is_primary']


class ReviewSerializer(serializers.ModelSerializer):
    """Review serializer"""
    user = UserSerializer(read_only=True)

    class Meta:
        model = Review
        fields = ['id', 'user', 'rating', 'comment', 'created_at', 'updated_at']
        read_only_fields = ['user', 'created_at', 'updated_at']


class ProductListSerializer(serializers.ModelSerializer):
    """Product list serializer (lightweight)"""
    category_name = serializers.CharField(source='category.name', read_only=True)
    primary_image = serializers.SerializerMethodField()
    average_rating = serializers.ReadOnlyField()
    
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'category_name', 'price', 'discount_price', 
            'final_price', 'stock', 'in_stock', 'is_featured', 'primary_image',
            'average_rating', 'weight_kg', 'requires_shipping', 'created_at'
        ]

    def get_primary_image(self, obj):
        primary_image = obj.images.filter(is_primary=True).first()
        if primary_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(primary_image.image.url)
        return None


class ProductDetailSerializer(serializers.ModelSerializer):
    """Product detail serializer (full info)"""
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='category', write_only=True
    )
    images = ProductImageSerializer(many=True, read_only=True)
    reviews = ReviewSerializer(many=True, read_only=True)
    average_rating = serializers.ReadOnlyField()
    
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'description', 'category', 'category_id',
            'price', 'discount_price', 'final_price', 'stock', 'in_stock',
            'is_active', 'is_featured', 'images', 'reviews', 'average_rating',
            'weight_kg', 'length_cm', 'width_cm', 'height_cm', 'requires_shipping',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['slug', 'created_at', 'updated_at']


class CartItemSerializer(serializers.ModelSerializer):
    """Cart item serializer"""
    product = ProductListSerializer(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(), source='product', write_only=True
    )
    subtotal = serializers.ReadOnlyField()

    class Meta:
        model = CartItem
        fields = ['id', 'product', 'product_id', 'quantity', 'subtotal', 'created_at']
        read_only_fields = ['created_at']


class CartSerializer(serializers.ModelSerializer):
    """Cart serializer"""
    items = CartItemSerializer(many=True, read_only=True)
    total_items = serializers.ReadOnlyField()
    subtotal = serializers.ReadOnlyField()

    class Meta:
        model = Cart
        fields = ['id', 'items', 'total_items', 'subtotal', 'created_at', 'updated_at']


class OrderItemSerializer(serializers.ModelSerializer):
    """Order item serializer"""
    product = ProductListSerializer(read_only=True)
    subtotal = serializers.ReadOnlyField()

    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'quantity', 'price', 'subtotal']


class OrderSerializer(serializers.ModelSerializer):
    """Order serializer"""
    items = OrderItemSerializer(many=True, read_only=True)
    user = UserSerializer(read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'user', 'order_number', 'full_name', 'email', 'phone',
            'address', 'city', 'state', 'country', 'postal_code',
            'subtotal', 'shipping_cost', 'total', 'status', 'payment_status',
            'payment_method', 'payment_reference', 'items',
            'created_at', 'updated_at', 'paid_at', 'shipped_at', 'delivered_at'
        ]
        read_only_fields = ['order_number', 'user', 'created_at', 'updated_at']


class OrderCreateSerializer(serializers.ModelSerializer):
    """Order creation serializer"""
    class Meta:
        model = Order
        fields = [
            'full_name', 'email', 'phone', 'address', 'city', 
            'state', 'country', 'postal_code', 'shipping_cost'
        ]

    def create(self, validated_data):
        user = self.context['request'].user
        cart = user.cart
        
        if not cart.items.exists():
            raise serializers.ValidationError("Cart is empty")
        
        # Calculate totals
        subtotal = cart.subtotal
        shipping_cost = validated_data.get('shipping_cost', 0)
        total = subtotal + shipping_cost
        
        # Create order
        order = Order.objects.create(
            user=user,
            subtotal=subtotal,
            shipping_cost=shipping_cost,
            total=total,
            **validated_data
        )
        
        # Create order items from cart
        for cart_item in cart.items.all():
            OrderItem.objects.create(
                order=order,
                product=cart_item.product,
                quantity=cart_item.quantity,
                price=cart_item.product.final_price
            )
        
        # Clear cart
        cart.items.all().delete()
        
        return order


class WishlistSerializer(serializers.ModelSerializer):
    """Wishlist serializer"""
    products = ProductListSerializer(many=True, read_only=True)

    class Meta:
        model = Wishlist
        fields = ['id', 'user', 'products', 'created_at', 'updated_at']
        read_only_fields = ['id', 'user', 'created_at', 'updated_at']

class NotificationSerializer(serializers.ModelSerializer):
    """Notification serializer"""
    class Meta:
        model = Notification
        fields = ['id', 'title', 'message', 'type', 'is_read', 'created_at']
        read_only_fields = ['id', 'created_at']


class ActivitySerializer(serializers.ModelSerializer):
    """Activity serializer"""
    class Meta:
        model = Activity
        fields = ['id', 'activity_type', 'description', 'metadata', 'created_at']
        read_only_fields = ['id', 'created_at']


class UserSettingsSerializer(serializers.ModelSerializer):
    """User settings serializer"""
    class Meta:
        model = UserSettings
        fields = [
            'id', 'email_notifications', 'sms_notifications', 'marketing_emails',
            'language', 'currency', 'two_factor_enabled', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class ChangePasswordSerializer(serializers.Serializer):
    """Change password serializer"""
    current_password = serializers.CharField(required=True)
    new_password = serializers.CharField(required=True, validators=[validate_password])
    confirm_password = serializers.CharField(required=True)

    def validate(self, attrs):
        if attrs['new_password'] != attrs['confirm_password']:
            raise serializers.ValidationError({"confirm_password": "New passwords didn't match."})
        return attrs


class CurrencySerializer(serializers.ModelSerializer):
    """Currency serializer"""
    class Meta:
        model = Currency
        fields = [
            'id', 'code', 'name', 'symbol', 'exchange_rate',
            'is_active', 'is_base_currency', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class FlashSaleSerializer(serializers.ModelSerializer):
    """Flash sale serializer"""
    products = ProductListSerializer(many=True, read_only=True)
    categories = CategorySerializer(many=True, read_only=True)
    product_ids = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(), source='products', many=True, write_only=True, required=False
    )
    category_ids = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='categories', many=True, write_only=True, required=False
    )
    is_ongoing = serializers.ReadOnlyField()
    is_upcoming = serializers.ReadOnlyField()
    is_expired = serializers.ReadOnlyField()

    class Meta:
        model = FlashSale
        fields = [
            'id', 'title', 'description', 'discount_percentage', 'start_time', 'end_time',
            'is_active', 'products', 'categories', 'product_ids', 'category_ids',
            'is_ongoing', 'is_upcoming', 'is_expired', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class DealSerializer(serializers.ModelSerializer):
    """Deal serializer"""
    applicable_products = ProductListSerializer(many=True, read_only=True)
    applicable_categories = CategorySerializer(many=True, read_only=True)
    product_ids = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(), source='applicable_products', many=True, write_only=True, required=False
    )
    category_ids = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='applicable_categories', many=True, write_only=True, required=False
    )
    is_valid = serializers.ReadOnlyField()

    class Meta:
        model = Deal
        fields = [
            'id', 'title', 'description', 'discount_type', 'discount_value',
            'minimum_purchase', 'maximum_discount', 'start_date', 'end_date',
            'is_active', 'usage_limit', 'used_count', 'applicable_products',
            'applicable_categories', 'product_ids', 'category_ids', 'is_valid',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'used_count', 'created_at', 'updated_at']


class NewArrivalSerializer(serializers.ModelSerializer):
    """New arrival serializer"""
    product = ProductListSerializer(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(), source='product', write_only=True
    )
    is_currently_featured = serializers.ReadOnlyField()

    class Meta:
        model = NewArrival
        fields = [
            'id', 'product', 'product_id', 'arrival_date', 'featured_until',
            'is_featured', 'priority', 'is_currently_featured', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class ShippingZoneSerializer(serializers.ModelSerializer):
    """Shipping zone serializer"""
    class Meta:
        model = ShippingZone
        fields = [
            'id', 'name', 'countries', 'states', 'cities', 'is_active',
            'priority', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class ShippingMethodSerializer(serializers.ModelSerializer):
    """Shipping method serializer"""
    zones = ShippingZoneSerializer(many=True, read_only=True)
    zone_ids = serializers.PrimaryKeyRelatedField(
        queryset=ShippingZone.objects.all(), source='zones', many=True, write_only=True, required=False
    )

    class Meta:
        model = ShippingMethod
        fields = [
            'id', 'name', 'description', 'base_rate', 'per_kg_rate', 'per_item_rate',
            'free_shipping_threshold', 'minimum_order_amount', 'maximum_order_amount',
            'estimated_days_min', 'estimated_days_max', 'is_active', 'zones', 'zone_ids',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class ReturnPolicySerializer(serializers.ModelSerializer):
    """Return policy serializer"""
    applicable_products = ProductListSerializer(many=True, read_only=True)
    applicable_categories = CategorySerializer(many=True, read_only=True)
    excluded_products = ProductListSerializer(many=True, read_only=True)
    excluded_categories = CategorySerializer(many=True, read_only=True)

    product_ids = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(), source='applicable_products', many=True, write_only=True, required=False
    )
    category_ids = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='applicable_categories', many=True, write_only=True, required=False
    )
    excluded_product_ids = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(), source='excluded_products', many=True, write_only=True, required=False
    )
    excluded_category_ids = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='excluded_categories', many=True, write_only=True, required=False
    )

    class Meta:
        model = ReturnPolicy
        fields = [
            'id', 'name', 'description', 'return_window_days', 'requires_original_packaging',
            'requires_tags_attached', 'requires_receipt', 'allows_exchange', 'allows_refund',
            'allows_store_credit', 'return_shipping_paid_by', 'restocking_fee_percentage',
            'applies_to_all_products', 'applicable_products', 'applicable_categories',
            'excluded_products', 'excluded_categories', 'product_ids', 'category_ids',
            'excluded_product_ids', 'excluded_category_ids', 'is_active', 'priority',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class ReturnRequestSerializer(serializers.ModelSerializer):
    """Return request serializer"""
    order = OrderSerializer(read_only=True)
    product = ProductListSerializer(read_only=True)
    return_policy = ReturnPolicySerializer(read_only=True)
    user = UserSerializer(read_only=True)

    order_id = serializers.PrimaryKeyRelatedField(
        queryset=Order.objects.all(), source='order', write_only=True
    )
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(), source='product', write_only=True
    )
    return_policy_id = serializers.PrimaryKeyRelatedField(
        queryset=ReturnPolicy.objects.all(), source='return_policy', write_only=True, required=False
    )

    class Meta:
        model = ReturnRequest
        fields = [
            'id', 'order', 'order_id', 'product', 'product_id', 'quantity', 'return_type',
            'reason', 'customer_notes', 'condition_description', 'images', 'return_policy',
            'return_policy_id', 'requested_at', 'approved_at', 'completed_at', 'status',
            'admin_notes', 'internal_notes', 'refund_amount', 'exchange_product',
            'store_credit_amount', 'user'
        ]
        read_only_fields = ['id', 'requested_at', 'user']

    def validate(self, attrs):
        """Validate return request data"""
        order = attrs.get('order')
        product = attrs.get('product')
        quantity = attrs.get('quantity', 1)

        if not order or not product:
            raise serializers.ValidationError("Order and product are required")

        # Check if product was actually ordered
        order_item = order.items.filter(product=product).first()
        if not order_item:
            raise serializers.ValidationError("Product was not found in this order")

        # Check quantity
        if quantity > order_item.quantity:
            raise serializers.ValidationError("Cannot return more items than were purchased")

        # Check if return window has expired
        if not order_item.order.created_at:
            raise serializers.ValidationError("Invalid order date")

        return attrs
