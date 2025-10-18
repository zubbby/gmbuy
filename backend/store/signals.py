from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth.models import User
from .models import UserProfile, Cart, Wishlist, Notification, Activity, UserSettings


@receiver(post_save, sender=User)
def create_user_related_objects(sender, instance, created, **kwargs):
    """Create UserProfile, Cart, Wishlist, and UserSettings when a new user is created"""
    if created:
        UserProfile.objects.create(user=instance)
        Cart.objects.create(user=instance)
        Wishlist.objects.create(user=instance)
        UserSettings.objects.create(user=instance)


@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    """Save UserProfile when user is saved"""
    if hasattr(instance, 'profile'):
        instance.profile.save()
