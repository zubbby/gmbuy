from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    CategoryViewSet, ProductViewSet, UserProfileViewSet,
    OrderViewSet, CartViewSet, WishlistViewSet,
    register_user, get_current_user, get_config,
    ProfileViewSet, AnalyticsViewSet, NotificationViewSet, ActivityViewSet, SettingsViewSet,
    change_password, delete_account, CategoryListView, get_shop_recommendations,
    CurrencyViewSet, FlashSaleViewSet, get_currencies, get_exchange_rates,
    get_active_flash_sales, get_flash_sale_products,
    DealViewSet, get_active_deals, get_deal_products,
    NewArrivalViewSet, get_featured_new_arrivals, mark_product_as_new_arrival,
    ShippingZoneViewSet, ShippingMethodViewSet, calculate_shipping,
    ReturnPolicyViewSet, ReturnRequestViewSet, get_applicable_return_policies,
    create_return_request, approve_return_request, get_return_policies
)

router = DefaultRouter()
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'products', ProductViewSet, basename='product')
router.register(r'profiles', UserProfileViewSet, basename='profile')  # Legacy profile viewset
router.register(r'orders', OrderViewSet, basename='order')
router.register(r'cart', CartViewSet, basename='cart')
router.register(r'wishlist', WishlistViewSet, basename='wishlist')

# Dashboard-specific routers
router.register(r'analytics', AnalyticsViewSet, basename='analytics')
router.register(r'notifications', NotificationViewSet, basename='notification')
router.register(r'activities', ActivityViewSet, basename='activity')
router.register(r'settings', SettingsViewSet, basename='settings')
router.register(r'currencies', CurrencyViewSet, basename='currency')
router.register(r'flash-sales', FlashSaleViewSet, basename='flash_sale')
router.register(r'deals', DealViewSet, basename='deal')
router.register(r'new-arrivals', NewArrivalViewSet, basename='new_arrival')
router.register(r'shipping-zones', ShippingZoneViewSet, basename='shipping_zone')
router.register(r'shipping-methods', ShippingMethodViewSet, basename='shipping_method')
router.register(r'return-policies', ReturnPolicyViewSet, basename='return_policy')
router.register(r'return-requests', ReturnRequestViewSet, basename='return_request')

urlpatterns = [
    # Authentication
    path('auth/register/', register_user, name='register'),
    path('auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/user/', get_current_user, name='current_user'),
    path('auth/change-password/', change_password, name='change_password'),
    path('auth/delete-account/', delete_account, name='delete_account'),
    
    # Config
    path('config/', get_config, name='config'),

    # Shop API endpoints
    path('shop/categories/', CategoryListView.as_view(), name='shop_categories'),
    path('shop/recommendations/', get_shop_recommendations, name='shop_recommendations'),
    path('shop/currencies/', get_currencies, name='shop_currencies'),
    path('shop/exchange-rates/', get_exchange_rates, name='shop_exchange_rates'),
    path('shop/flash-sales/', get_active_flash_sales, name='shop_flash_sales'),
    path('shop/flash-sales/<int:sale_id>/products/', get_flash_sale_products, name='shop_flash_sale_products'),
    path('shop/deals/', get_active_deals, name='shop_deals'),
    path('shop/deals/<int:deal_id>/products/', get_deal_products, name='shop_deal_products'),
    path('shop/new-arrivals/', get_featured_new_arrivals, name='shop_new_arrivals'),
    path('shop/new-arrivals/mark/', mark_product_as_new_arrival, name='shop_mark_new_arrival'),
    path('shop/shipping/calculate/', calculate_shipping, name='shop_shipping_calculate'),
    path('shop/return-policies/', get_return_policies, name='shop_return_policies'),
    path('shop/return-policies/product/<int:product_id>/', get_applicable_return_policies, name='shop_product_return_policies'),
    path('shop/return-requests/', create_return_request, name='shop_create_return_request'),
    path('shop/return-requests/<int:return_id>/approve/', approve_return_request, name='shop_approve_return_request'),
    
    # Router URLs
    path('', include(router.urls)),
]
