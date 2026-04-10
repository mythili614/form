from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['POST'])
def form_api(request):
    data = request.data

    return Response({
        "message": "Form submitted successfully"
    })