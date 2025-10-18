from rest_framework import viewsets, status, filters, generics
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAdminUser
from rest_framework_simplejwt.views import TokenObtainPairView
from django.contrib.auth.models import User
from django.db.models import Q, Count, Avg
from django.shortcuts import get_object_or_404
from django.core.mail import send_mail
from django.conf import settings
import sys
import os

# Add parent directory to path to import config
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import CONFIG

from .models import (
    Category, Product, ProductImage, Review, UserProfile,
    Order, OrderItem, Cart, CartItem, Wishlist, Notification, Activity, UserSettings,
    Currency, FlashSale, Deal, NewArrival, ShippingZone, ShippingMethod,
    ReturnPolicy, ReturnRequest
)
from .serializers import (
    CategorySerializer, ProductListSerializer, ProductDetailSerializer,
    ReviewSerializer, UserProfileSerializer, OrderSerializer, OrderCreateSerializer,
    CartSerializer, CartItemSerializer, WishlistSerializer,
    UserSerializer, UserRegistrationSerializer, ProductImageSerializer,
    NotificationSerializer, ActivitySerializer, UserSettingsSerializer, ChangePasswordSerializer,
    CurrencySerializer, FlashSaleSerializer, DealSerializer, NewArrivalSerializer,
    ShippingZoneSerializer, ShippingMethodSerializer, ReturnPolicySerializer, ReturnRequestSerializer
)
from .permissions import IsAdminOrReadOnly, IsOwnerOrAdmin


# Authentication Views
@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    """Register a new user"""
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        
        # Send welcome email
        try:
            send_mail(
                subject=f'Welcome to {CONFIG["SITE_NAME"]}!',
                message=f'Thank you for joining {CONFIG["SITE_NAME"]}. We are excited to have you!',
                from_email=CONFIG['COMPANY_EMAIL'],
                recipient_list=[user.email],
                fail_silently=True,
            )
        except:
            pass
        
        return Response({
            'message': 'User registered successfully',
            'user': UserSerializer(user).data
        }, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_current_user(request):
    """Get current authenticated user"""
    serializer = UserSerializer(request.user)
    return Response(serializer.data)


# Category ViewSet
class CategoryViewSet(viewsets.ModelViewSet):
    """Category CRUD operations"""
    queryset = Category.objects.filter(is_active=True)
    serializer_class = CategorySerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'


# Product ViewSet
class ProductViewSet(viewsets.ModelViewSet):
    """Product CRUD operations"""
    queryset = Product.objects.filter(is_active=True).prefetch_related('images', 'reviews')
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description', 'category__name']
    ordering_fields = ['price', 'created_at', 'name']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.action == 'list':
            return ProductListSerializer
        return ProductDetailSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        
        # Filter by category
        category_slug = self.request.query_params.get('category', None)
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        
        # Filter by price range
        min_price = self.request.query_params.get('min_price', None)
        max_price = self.request.query_params.get('max_price', None)
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)
        
        # Filter featured products
        featured = self.request.query_params.get('featured', None)
        if featured and featured.lower() == 'true':
            queryset = queryset.filter(is_featured=True)
        
        # Filter in-stock products
        in_stock = self.request.query_params.get('in_stock', None)
        if in_stock and in_stock.lower() == 'true':
            queryset = queryset.filter(stock__gt=0)
        
        return queryset

    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def add_review(self, request, slug=None):
        """Add a review to a product"""
        product = self.get_object()
        
        # Check if user already reviewed this product
        if Review.objects.filter(product=product, user=request.user).exists():
            return Response(
                {'error': 'You have already reviewed this product'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        serializer = ReviewSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user, product=product)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def upload_image(self, request, slug=None):
        """Upload an image for a product"""
        product = self.get_object()
        
        serializer = ProductImageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(product=product)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# User Profile ViewSet
class UserProfileViewSet(viewsets.ModelViewSet):
    """User profile CRUD operations"""
    queryset = UserProfile.objects.all()
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated, IsOwnerOrAdmin]

    def get_queryset(self):
        if self.request.user.is_staff:
            return UserProfile.objects.all()
        return UserProfile.objects.filter(user=self.request.user)

    @action(detail=False, methods=['get'])
    def me(self, request):
        """Get current user's profile"""
        profile = get_object_or_404(UserProfile, user=request.user)
        serializer = self.get_serializer(profile)
        return Response(serializer.data)


# Cart ViewSet
class CartViewSet(viewsets.ViewSet):
    """Cart operations"""
    permission_classes = [IsAuthenticated]

    def list(self, request):
        """Get user's cart"""
        cart, created = Cart.objects.get_or_create(user=request.user)
        serializer = CartSerializer(cart, context={'request': request})
        return Response(serializer.data)

    @action(detail=False, methods=['post'])
    def add_item(self, request):
        """Add item to cart"""
        cart, created = Cart.objects.get_or_create(user=request.user)
        product_id = request.data.get('product_id')
        quantity = int(request.data.get('quantity', 1))
        
        try:
            product = Product.objects.get(id=product_id, is_active=True)
        except Product.DoesNotExist:
            return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)
        
        # Check stock
        if product.stock < quantity:
            return Response({'error': 'Insufficient stock'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Add or update cart item
        cart_item, created = CartItem.objects.get_or_create(cart=cart, product=product)
        if not created:
            cart_item.quantity += quantity
        else:
            cart_item.quantity = quantity
        cart_item.save()
        
        serializer = CartSerializer(cart, context={'request': request})
        return Response(serializer.data)

    @action(detail=False, methods=['post'])
    def update_item(self, request):
        """Update cart item quantity"""
        cart = get_object_or_404(Cart, user=request.user)
        item_id = request.data.get('item_id')
        quantity = int(request.data.get('quantity', 1))
        
        try:
            cart_item = CartItem.objects.get(id=item_id, cart=cart)
        except CartItem.DoesNotExist:
            return Response({'error': 'Cart item not found'}, status=status.HTTP_404_NOT_FOUND)
        
        # Check stock
        if cart_item.product.stock < quantity:
            return Response({'error': 'Insufficient stock'}, status=status.HTTP_400_BAD_REQUEST)
        
        cart_item.quantity = quantity
        cart_item.save()
        
        serializer = CartSerializer(cart, context={'request': request})
        return Response(serializer.data)

    @action(detail=False, methods=['post'])
    def remove_item(self, request):
        """Remove item from cart"""
        cart = get_object_or_404(Cart, user=request.user)
        item_id = request.data.get('item_id')
        
        try:
            cart_item = CartItem.objects.get(id=item_id, cart=cart)
            cart_item.delete()
        except CartItem.DoesNotExist:
            return Response({'error': 'Cart item not found'}, status=status.HTTP_404_NOT_FOUND)
        
        serializer = CartSerializer(cart, context={'request': request})
        return Response(serializer.data)

    @action(detail=False, methods=['post'])
    def clear(self, request):
        """Clear all items from cart"""
        cart = get_object_or_404(Cart, user=request.user)
        cart.items.all().delete()
        
        serializer = CartSerializer(cart, context={'request': request})
        return Response(serializer.data)


# Order ViewSet
class OrderViewSet(viewsets.ModelViewSet):
    """Order CRUD operations"""
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.is_staff:
            return Order.objects.all().prefetch_related('items__product')
        return Order.objects.filter(user=self.request.user).prefetch_related('items__product')

    def get_serializer_class(self):
        if self.action == 'create':
            return OrderCreateSerializer
        return OrderSerializer

    def create(self, request, *args, **kwargs):
        """Create a new order"""
        serializer = self.get_serializer(data=request.data, context={'request': request})
        serializer.is_valid(raise_exception=True)
        order = serializer.save()
        
        # Send order confirmation email
        try:
            send_mail(
                subject=f'Order Confirmation - {order.order_number}',
                message=f'Thank you for your order! Your order number is {order.order_number}. Total: ₦{order.total}',
                from_email=CONFIG['COMPANY_EMAIL'],
                recipient_list=[order.email],
                fail_silently=True,
            )
        except:
            pass
        
        # Return full order details
        response_serializer = OrderSerializer(order, context={'request': request})
        return Response(response_serializer.data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def update_status(self, request, pk=None):
        """Update order status (admin only)"""
        order = self.get_object()
        new_status = request.data.get('status')
        
        if new_status not in dict(Order.STATUS_CHOICES):
            return Response({'error': 'Invalid status'}, status=status.HTTP_400_BAD_REQUEST)
        
        order.status = new_status
        order.save()
        
        # Send status update email
        try:
            send_mail(
                subject=f'Order Status Update - {order.order_number}',
                message=f'Your order {order.order_number} status has been updated to: {new_status}',
                from_email=CONFIG['COMPANY_EMAIL'],
                recipient_list=[order.email],
                fail_silently=True,
            )
        except:
            pass
        
        serializer = OrderSerializer(order, context={'request': request})
        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def verify_payment(self, request, pk=None):
        """Verify payment for an order"""
        order = self.get_object()
        payment_reference = request.data.get('reference')
        
        if not payment_reference:
            return Response({'error': 'Payment reference is required'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Here you would verify with Paystack API
        # For now, we'll just update the order
        order.payment_reference = payment_reference
        order.payment_status = 'paid'
        from django.utils import timezone
        order.paid_at = timezone.now()
        order.status = 'processing'
        order.save()
        
        serializer = OrderSerializer(order, context={'request': request})
        return Response(serializer.data)


# Wishlist ViewSet
class WishlistViewSet(viewsets.ViewSet):
    """Wishlist operations"""
    permission_classes = [IsAuthenticated]

    def list(self, request):
        """Get user's wishlist"""
        wishlist, created = Wishlist.objects.get_or_create(user=request.user)
        serializer = WishlistSerializer(wishlist, context={'request': request})
        return Response(serializer.data)

    @action(detail=False, methods=['post'])
    def add_product(self, request):
        """Add product to wishlist"""
        wishlist, created = Wishlist.objects.get_or_create(user=request.user)
        product_id = request.data.get('product_id')

        try:
            product = Product.objects.get(id=product_id, is_active=True)
        except Product.DoesNotExist:
            return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)

        wishlist.products.add(product)
        serializer = WishlistSerializer(wishlist, context={'request': request})
        return Response(serializer.data)

    @action(detail=False, methods=['post'])
    def remove_product(self, request):
        """Remove product from wishlist"""
        wishlist = get_object_or_404(Wishlist, user=request.user)
        product_id = request.data.get('product_id')

        try:
            product = Product.objects.get(id=product_id)
            wishlist.products.remove(product)
        except Product.DoesNotExist:
            return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)

        serializer = WishlistSerializer(wishlist, context={'request': request})
        return Response(serializer.data)
@api_view(['GET'])
@permission_classes([AllowAny])
def get_config(request):
    """Get public configuration"""
    return Response({
        'site_name': CONFIG['SITE_NAME'],
        'company_email': CONFIG['COMPANY_EMAIL'],
        'company_phone': CONFIG['COMPANY_PHONE'],
        'company_address': CONFIG['COMPANY_ADDRESS'],
        'copyright_year': CONFIG['COPYRIGHT_YEAR'],
    })


# Dashboard Views
class ProfileViewSet(viewsets.ModelViewSet):
    """User profile management"""
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return UserProfile.objects.filter(user=self.request.user)

    def get_object(self):
        # Get or create user profile
        profile, created = UserProfile.objects.get_or_create(user=self.request.user)
        return profile

    def perform_update(self, serializer):
        # Log activity
        Activity.objects.create(
            user=self.request.user,
            activity_type='profile_updated',
            description='User profile was updated'
        )
        serializer.save()


class OrderViewSet(viewsets.ReadOnlyModelViewSet):
    """User orders"""
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)


class AnalyticsViewSet(viewsets.ViewSet):
    """User analytics"""
    permission_classes = [IsAuthenticated]

    def list(self, request):
        user = request.user

        # Calculate spending analytics
        orders = Order.objects.filter(user=user, status='delivered')
        total_spent = sum(order.total for order in orders)
        order_count = orders.count()

        # Get spending by category
        category_spending = {}
        for order in orders:
            for item in order.items.all():
                category = item.product.category.name
                if category not in category_spending:
                    category_spending[category] = 0
                category_spending[category] += float(item.price * item.quantity)

        # Get monthly spending data (last 6 months)
        from datetime import datetime, timedelta
        monthly_data = []
        for i in range(5, -1, -1):
            date = datetime.now() - timedelta(days=30*i)
            month_orders = orders.filter(created_at__year=date.year, created_at__month=date.month)
            monthly_data.append({
                'month': date.strftime('%b'),
                'amount': sum(order.total for order in month_orders)
            })

        return Response({
            'total_spent': total_spent,
            'order_count': order_count,
            'category_spending': category_spending,
            'monthly_data': monthly_data,
            'favorite_category': max(category_spending.items(), key=lambda x: x[1])[0] if category_spending else None,
        })


class NotificationViewSet(viewsets.ModelViewSet):
    """User notifications"""
    serializer_class = NotificationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)

    @action(detail=True, methods=['patch'])
    def read(self, request, pk=None):
        notification = self.get_object()
        notification.is_read = True
        notification.save()
        return Response({'message': 'Notification marked as read'})

    @action(detail=False, methods=['post'])
    def mark_all_read(self, request):
        self.get_queryset().filter(is_read=False).update(is_read=True)
        return Response({'message': 'All notifications marked as read'})


class ActivityViewSet(viewsets.ReadOnlyModelViewSet):
    """User activities"""
    serializer_class = ActivitySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Activity.objects.filter(user=self.request.user)[:50]  # Limit to last 50 activities


class SettingsViewSet(viewsets.ModelViewSet):
    """User settings"""
    serializer_class = UserSettingsSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ['get', 'post', 'patch', 'put', 'delete']

    def get_queryset(self):
        return UserSettings.objects.filter(user=self.request.user)

    def get_object(self):
        settings, created = UserSettings.objects.get_or_create(user=self.request.user)
        return settings


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def change_password(request):
    """Change user password"""
    serializer = ChangePasswordSerializer(data=request.data)
    if serializer.is_valid():
        user = request.user
        if not user.check_password(serializer.validated_data['current_password']):
            return Response({'error': 'Current password is incorrect'}, status=status.HTTP_400_BAD_REQUEST)

        user.set_password(serializer.validated_data['new_password'])
        user.save()

        # Log activity
        Activity.objects.create(
            user=user,
            activity_type='password_changed',
            description='User password was changed'
        )

        return Response({'message': 'Password changed successfully'})
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_account(request):
    """Delete user account"""
    user = request.user
    user.delete()

    # Log activity before deletion
    Activity.objects.create(
        user=user,
        activity_type='account_deleted',
        description='User account was deleted'
    )

    return Response({'message': 'Account deleted successfully'})


# Currency Management Views
class CurrencyViewSet(viewsets.ModelViewSet):
    """Currency management for admin users"""
    queryset = Currency.objects.all()
    serializer_class = CurrencySerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['get', 'post', 'patch', 'delete']

    def perform_create(self, serializer):
        serializer.save()

    def perform_update(self, serializer):
        serializer.save()


@api_view(['GET'])
@permission_classes([AllowAny])
def get_currencies(request):
    """Get all active currencies for frontend"""
    currencies = Currency.objects.filter(is_active=True)
    serializer = CurrencySerializer(currencies, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_exchange_rates(request):
    """Get current exchange rates"""
    base_currency = Currency.objects.filter(is_base_currency=True).first()
    if not base_currency:
        # Create default NGN base currency if it doesn't exist
        base_currency, created = Currency.objects.get_or_create(
            code='NGN',
            defaults={
                'name': 'Nigerian Naira',
                'symbol': '₦',
                'exchange_rate': 1.0,
                'is_active': True,
                'is_base_currency': True
            }
        )

    currencies = Currency.objects.filter(is_active=True)
    rates = {}
    for currency in currencies:
        rates[currency.code] = currency.exchange_rate

    return Response({
        'base_currency': base_currency.code,
        'rates': rates
    })


# Flash Sale Management Views
class FlashSaleViewSet(viewsets.ModelViewSet):
    """Flash sale management for admin users"""
    queryset = FlashSale.objects.all()
    serializer_class = FlashSaleSerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['get', 'post', 'patch', 'delete']

    def perform_create(self, serializer):
        serializer.save()

    def perform_update(self, serializer):
        serializer.save()


@api_view(['GET'])
@permission_classes([AllowAny])
def get_active_flash_sales(request):
    """Get all active flash sales"""
    from django.utils import timezone
    now = timezone.now()
    flash_sales = FlashSale.objects.filter(
        is_active=True,
        start_time__lte=now,
        end_time__gte=now
    ).prefetch_related('products', 'categories')

    serializer = FlashSaleSerializer(flash_sales, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_flash_sale_products(request, sale_id):
    """Get products in a specific flash sale"""
    try:
        flash_sale = FlashSale.objects.get(id=sale_id, is_active=True)
        products = flash_sale.products.filter(is_active=True)
        serializer = ProductListSerializer(products, many=True, context={'request': request})
        return Response(serializer.data)
    except FlashSale.DoesNotExist:
        return Response({'error': 'Flash sale not found'}, status=404)


# Shop API Views
class CategoryListView(generics.ListAPIView):
    """List all categories for shop filtering"""
    queryset = Category.objects.filter(is_active=True)
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]


@api_view(['GET'])
@permission_classes([AllowAny])
def get_shop_recommendations(request):
    """Get product recommendations for shop page"""
    try:
        # Featured products (Top Deals)
        featured_products = Product.objects.filter(
            is_active=True,
            is_featured=True
        ).prefetch_related('images', 'category')[:6]

        # New arrivals
        new_arrivals = Product.objects.filter(
            is_active=True
        ).order_by('-created_at').prefetch_related('images', 'category')[:6]

        # Most popular (based on orders/reviews)
        popular_products = Product.objects.filter(
            is_active=True
        ).annotate(
            order_count=Count('orderitem')
        ).order_by('-order_count').prefetch_related('images', 'category')[:6]

        return Response({
            'top_deals': ProductListSerializer(featured_products, many=True, context={'request': request}).data,
            'new_arrivals': ProductListSerializer(new_arrivals, many=True, context={'request': request}).data,
            'most_popular': ProductListSerializer(popular_products, many=True, context={'request': request}).data,
        })
    except Exception as e:
        return Response({'error': str(e)}, status=500)


# Deal Management Views
class DealViewSet(viewsets.ModelViewSet):
    """Deal management for admin users"""
    queryset = Deal.objects.all().prefetch_related('applicable_products', 'applicable_categories')
    serializer_class = DealSerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['get', 'post', 'patch', 'delete']

    def perform_create(self, serializer):
        serializer.save()

    def perform_update(self, serializer):
        serializer.save()


@api_view(['GET'])
@permission_classes([AllowAny])
def get_active_deals(request):
    """Get all active deals"""
    from django.utils import timezone
    now = timezone.now()
    deals = Deal.objects.filter(
        is_active=True,
        start_date__lte=now,
        end_date__gte=now
    ).prefetch_related('applicable_products', 'applicable_categories')

    serializer = DealSerializer(deals, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_deal_products(request, deal_id):
    """Get products in a specific deal"""
    try:
        deal = Deal.objects.get(id=deal_id, is_active=True)
        products = deal.applicable_products.filter(is_active=True)
        serializer = ProductListSerializer(products, many=True, context={'request': request})
        return Response(serializer.data)
    except Deal.DoesNotExist:
        return Response({'error': 'Deal not found'}, status=404)


# New Arrival Management Views
class NewArrivalViewSet(viewsets.ModelViewSet):
    """New arrival management for admin users"""
    queryset = NewArrival.objects.all().select_related('product')
    serializer_class = NewArrivalSerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['get', 'post', 'patch', 'delete']

    def perform_create(self, serializer):
        serializer.save()

    def perform_update(self, serializer):
        serializer.save()


@api_view(['GET'])
@permission_classes([AllowAny])
def get_featured_new_arrivals(request):
    """Get currently featured new arrivals"""
    from django.utils import timezone
    thirty_days_ago = timezone.now() - timezone.timedelta(days=30)

    new_arrivals = NewArrival.objects.filter(
        is_featured=True,
        arrival_date__gte=thirty_days_ago,
        featured_until__isnull=True
    ).select_related('product').order_by('-priority', '-arrival_date')[:12]

    # Also include products with featured_until in the future
    future_featured = NewArrival.objects.filter(
        is_featured=True,
        featured_until__gte=timezone.now()
    ).select_related('product').order_by('-priority', '-arrival_date')

    # Combine and deduplicate
    all_arrivals = list(new_arrivals) + list(future_featured)
    seen_products = set()
    unique_arrivals = []
    for arrival in all_arrivals:
        if arrival.product.id not in seen_products:
            unique_arrivals.append(arrival)
            seen_products.add(arrival.product.id)
            if len(unique_arrivals) >= 12:
                break

    serializer = NewArrivalSerializer(unique_arrivals, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAdminUser])
def mark_product_as_new_arrival(request):
    """Mark a product as new arrival"""
    product_id = request.data.get('product_id')
    priority = request.data.get('priority', 0)

    if not product_id:
        return Response({'error': 'Product ID is required'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        product = Product.objects.get(id=product_id, is_active=True)

        # Create or update new arrival entry
        new_arrival, created = NewArrival.objects.get_or_create(
            product=product,
            defaults={'priority': priority}
        )

        if not created:
            new_arrival.priority = priority
            new_arrival.is_featured = True
            new_arrival.arrival_date = timezone.now()
            new_arrival.save()

        serializer = NewArrivalSerializer(new_arrival, context={'request': request})
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    except Product.DoesNotExist:
        return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)


# Shipping Management Views
class ShippingZoneViewSet(viewsets.ModelViewSet):
    """Shipping zone management for admin users"""
    queryset = ShippingZone.objects.all()
    serializer_class = ShippingZoneSerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['get', 'post', 'patch', 'delete']

    def perform_create(self, serializer):
        serializer.save()

    def perform_update(self, serializer):
        serializer.save()


class ShippingMethodViewSet(viewsets.ModelViewSet):
    """Shipping method management for admin users"""
    queryset = ShippingMethod.objects.all().prefetch_related('zones')
    serializer_class = ShippingMethodSerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['get', 'post', 'patch', 'delete']

    def perform_create(self, serializer):
        serializer.save()

    def perform_update(self, serializer):
        serializer.save()


@api_view(['POST'])
@permission_classes([AllowAny])
def calculate_shipping(request):
    """Calculate shipping costs for cart items"""
    items = request.data.get('items', [])
    destination = request.data.get('destination', {})

    if not items:
        return Response({'error': 'No items provided'}, status=status.HTTP_400_BAD_REQUEST)

    # Calculate total weight and item count
    total_weight_kg = 0
    item_count = 0
    order_subtotal = 0

    for item_data in items:
        try:
            product = Product.objects.get(id=item_data['product_id'], is_active=True)
            quantity = item_data['quantity']
            item_count += quantity
            total_weight_kg += product.weight_kg * quantity
            order_subtotal += product.final_price * quantity
        except Product.DoesNotExist:
            return Response({'error': f'Product {item_data["product_id"]} not found'}, status=status.HTTP_404_NOT_FOUND)

    # Get applicable shipping zones based on destination
    applicable_zones = ShippingZone.objects.filter(is_active=True)

    # Filter by country
    if destination.get('country'):
        applicable_zones = applicable_zones.filter(
            Q(countries__contains=[destination['country']])
        )

    # Filter by state
    if destination.get('state'):
        applicable_zones = applicable_zones.filter(
            Q(states__contains=[destination['state']])
        )

    # Filter by city (highest priority)
    if destination.get('city'):
        applicable_zones = applicable_zones.filter(
            Q(cities__contains=[destination['city']])
        )

    methods = []
    for zone in applicable_zones.order_by('-priority'):
        for method in zone.methods.filter(is_active=True):
            cost = method.calculate_cost(total_weight_kg, item_count, order_subtotal)
            if cost is not None:  # Method is applicable
                methods.append({
                    'id': method.id,
                    'name': method.name,
                    'description': method.description,
                    'estimated_delivery': method.get_estimated_delivery(),
                    'total_cost': float(cost),
                    'base_cost': float(method.base_rate),
                    'weight_cost': float(total_weight_kg * method.per_kg_rate),
                    'item_cost': float(item_count * method.per_item_rate),
                    'is_free_shipping': cost == 0 and order_subtotal >= (method.free_shipping_threshold or 0)
                })

    # Sort by cost (cheapest first)
    methods.sort(key=lambda x: x['total_cost'])

    return Response({
        'total_weight_kg': total_weight_kg,
        'item_count': item_count,
        'order_subtotal': order_subtotal,
        'methods': methods[:5]  # Return top 5 cheapest options
    })


# Return Policy Management Views
class ReturnPolicyViewSet(viewsets.ModelViewSet):
    """Return policy management for admin users"""
    queryset = ReturnPolicy.objects.all().prefetch_related('applicable_products', 'applicable_categories')
    serializer_class = ReturnPolicySerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['get', 'post', 'patch', 'delete']

    def perform_create(self, serializer):
        serializer.save()

    def perform_update(self, serializer):
        serializer.save()


class ReturnRequestViewSet(viewsets.ModelViewSet):
    """Return request management"""
    queryset = ReturnRequest.objects.all().select_related('order', 'product', 'user', 'return_policy')
    serializer_class = ReturnRequestSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.is_staff:
            return ReturnRequest.objects.all().select_related('order', 'product', 'user', 'return_policy')
        return ReturnRequest.objects.filter(user=self.request.user).select_related('order', 'product', 'return_policy')

    def perform_create(self, serializer):
        # Auto-assign return policy based on product
        product = serializer.validated_data.get('product')
        if product:
            # Find applicable return policy for this product
            applicable_policies = ReturnPolicy.objects.filter(
                Q(is_active=True) &
                (Q(applies_to_all_products=True) |
                 Q(applicable_products=product) |
                 Q(applicable_categories=product.category))
            ).exclude(
                Q(excluded_products=product) |
                Q(excluded_categories=product.category)
            ).order_by('-priority')

            if applicable_policies.exists():
                serializer.save(return_policy=applicable_policies.first())

        serializer.save(user=self.request.user)

    def perform_update(self, serializer):
        serializer.save()


@api_view(['GET'])
@permission_classes([AllowAny])
def get_applicable_return_policies(request, product_id=None):
    """Get return policies applicable to a specific product"""
    try:
        product = Product.objects.get(id=product_id, is_active=True)

        # Find applicable return policies
        applicable_policies = ReturnPolicy.objects.filter(
            Q(is_active=True) &
            (Q(applies_to_all_products=True) |
             Q(applicable_products=product) |
             Q(applicable_categories=product.category))
        ).exclude(
            Q(excluded_products=product) |
            Q(excluded_categories=product.category)
        ).order_by('-priority')

        serializer = ReturnPolicySerializer(applicable_policies, many=True, context={'request': request})
        return Response(serializer.data)

    except Product.DoesNotExist:
        return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_return_request(request):
    """Create a new return request"""
    serializer = ReturnRequestSerializer(data=request.data, context={'request': request})
    if serializer.is_valid():
        return_request = serializer.save()

        # Send notification to admins
        # This could trigger an email or in-app notification

        response_serializer = ReturnRequestSerializer(return_request, context={'request': request})
        return Response(response_serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([IsAdminUser])
def approve_return_request(request, return_id):
    """Approve a return request (admin only)"""
    try:
        return_request = ReturnRequest.objects.get(id=return_id)
        return_request.approve(request.user)

        serializer = ReturnRequestSerializer(return_request, context={'request': request})
        return Response(serializer.data)

    except ReturnRequest.DoesNotExist:
        return Response({'error': 'Return request not found'}, status=status.HTTP_404_NOT_FOUND)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_return_policies(request):
    """Get all active return policies for frontend display"""
    policies = ReturnPolicy.objects.filter(is_active=True).order_by('-priority')
    serializer = ReturnPolicySerializer(policies, many=True, context={'request': request})
    return Response(serializer.data)
