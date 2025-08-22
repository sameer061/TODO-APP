from django.contrib import admin
from .models import Todo

# Register your models here.

@admin.register(Todo)
class TodoAdmin(admin.ModelAdmin):
    list_display = ['title', 'completed', 'created_at']
    list_filter = ['completed', 'created_at']
    search_fields = ['title']
    list_editable = ['completed']
    readonly_fields = ['created_at']
    
    # Organize fields in the detail view
    fieldsets = (
        ('Task Information', {
            'fields': ('title', 'completed')
        }),
        ('Timestamps', {
            'fields': ('created_at',),
            'classes': ('collapse',),
        }),
    )
    
    # Custom actions
    actions = ['mark_completed', 'mark_pending']
    
    @admin.action(description='Mark selected tasks as completed')
    def mark_completed(self, request, queryset):
        updated = queryset.update(completed=True)
        self.message_user(
            request,
            f'{updated} task(s) marked as completed.',
        )
    
    @admin.action(description='Mark selected tasks as pending')
    def mark_pending(self, request, queryset):
        updated = queryset.update(completed=False)
        self.message_user(
            request,
            f'{updated} task(s) marked as pending.',
        )
