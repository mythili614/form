from django.urls import path
from .views import form_api

urlpatterns = [
   path('form/', form_api)
]