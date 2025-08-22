from django.urls import path
from . import views
from .api_docs import api_documentation

urlpatterns = [
    path('', views.list_todo, name='todo'),
    path('add/', views.add_todo, name='addtodo'),
    path('delete/<int:todo_id>/', views.delete_todo, name='delete_todo'),
    path('update/<int:todo_id>/', views.update_todo, name='update_todo'),
    path('docs/', api_documentation, name='api_docs'),
]