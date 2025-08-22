from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def api_documentation(request):
    """
    API Documentation endpoint
    """
    documentation = {
        "title": "Todo App API",
        "version": "1.0.0",
        "description": "A RESTful API for managing todo tasks",
        "base_url": "http://127.0.0.1:8000/",
        "endpoints": {
            "GET /": {
                "description": "List all todos",
                "method": "GET",
                "parameters": None,
                "response": "Array of todo objects"
            },
            "POST /add/": {
                "description": "Create a new todo",
                "method": "POST",
                "parameters": {
                    "title": "string (required)",
                    "completed": "boolean (optional, default: False)"
                },
                "example": {
                    "title": "Learn Django",
                    "completed": False
                }
            },
            "PUT /update/<id>/": {
                "description": "Update an existing todo",
                "method": "PUT",
                "parameters": {
                    "title": "string (optional)",
                    "completed": "boolean (optional)"
                },
                "example": {
                    "title": "Learn Django REST Framework",
                    "completed": True
                }
            },
            "DELETE /delete/<id>/": {
                "description": "Delete a todo",
                "method": "DELETE",
                "parameters": None,
                "response": "204 No Content on success"
            }
        },
        "todo_object_structure": {
            "id": "integer",
            "title": "string",
            "completed": "boolean",
            "created_at": "datetime string"
        },
        "status_codes": {
            "200": "Success",
            "201": "Created",
            "204": "No Content",
            "400": "Bad Request",
            "404": "Not Found",
            "500": "Internal Server Error"
        }
    }
    
    return Response(documentation)
