import random
from django.core.mail import send_mail
from django.conf import settings
from rest_framework import status, generics, permissions
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.tokens import RefreshToken
from .models import User
from .serializers import UserSerializer, RegisterSerializer, CustomTokenObtainPairSerializer



class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
     
        otp_code = random.randint(100000, 999999)
        user = serializer.save(otp_verified=False)
        user.otp_code = otp_code
        user.save()

       
        send_mail(
            'QuickCourt OTP Verification',
            f'Your OTP code is {otp_code}',
            settings.DEFAULT_FROM_EMAIL,
            [user.email],
            fail_silently=False,
        )



class VerifyOTPView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email')
        otp_code = request.data.get('otp_code')

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

        if str(user.otp_code) == str(otp_code):
            user.otp_verified = True
            user.save()
            return Response({"message": "OTP verified successfully"})
        else:
            return Response({"error": "Invalid OTP"}, status=status.HTTP_400_BAD_REQUEST)


# Custom JWT Login View
class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


# Current user profile
class MeView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user
    


# users/views.py
import random
from django.core.mail import send_mail
from django.conf import settings
from rest_framework import status, generics, permissions
from rest_framework.response import Response
from .models import User
from .serializers import RegisterSerializer, UserSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        otp_code = random.randint(100000, 999999)
        user = serializer.save(otp_verified=False)
        user.set_otp(otp_code)  # store in DB with expiry

        # Send email
        send_mail(
            subject='QuickCourt OTP Verification',
            message=f'Your OTP code is {otp_code}. It will expire in 10 minutes.',
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[user.email],
            fail_silently=False
        )


class VerifyOTPView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email')
        otp_code = request.data.get('otp_code')

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

        if user.verify_otp(otp_code):
            user.otp_verified = True
            user.otp_code = None
            user.otp_expiry = None
            user.save()
            return Response({"message": "OTP verified successfully"})
        else:
            return Response({"error": "Invalid or expired OTP"}, status=status.HTTP_400_BAD_REQUEST)

# users/views.py
import random
from django.template.loader import render_to_string
from django.utils import timezone
from django.conf import settings
from rest_framework import status, generics, permissions
from rest_framework.response import Response
from django.core.mail import EmailMultiAlternatives
from .models import User
from .serializers import RegisterSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        otp_code = random.randint(100000, 999999)
        user = serializer.save(otp_verified=False)
        user.set_otp(otp_code)  # Save OTP + expiry in DB

        # Prepare HTML email
        html_content = render_to_string('emails/otp_email.html', {
            'full_name': user.full_name,
            'otp_code': otp_code,
            'current_year': timezone.now().year
        })

        subject = 'QuickCourt OTP Verification'
        from_email = settings.DEFAULT_FROM_EMAIL
        to_email = [user.email]

        # Send as HTML email
        email = EmailMultiAlternatives(subject, '', from_email, to_email)
        email.attach_alternative(html_content, "text/html")
        email.send()

class VerifyOTPView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email')
        otp_code = request.data.get('otp_code')

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

        if user.verify_otp(otp_code):
            user.otp_verified = True
            user.otp_code = None
            user.otp_expiry = None
            user.save()
            return Response({"message": "OTP verified successfully"})
        else:
            return Response({"error": "Invalid or expired OTP"}, status=status.HTTP_400_BAD_REQUEST)


# sports/views.py
from rest_framework import viewsets, permissions
from .models import Sport, Venue, VenuePhoto, Court, TimeSlot, Booking, Review, Notification
from .serializers import (
    SportSerializer, VenueSerializer, VenuePhotoSerializer, CourtSerializer,
    TimeSlotSerializer, BookingSerializer, ReviewSerializer, NotificationSerializer
)

class SportViewSet(viewsets.ModelViewSet):
    queryset = Sport.objects.all()
    serializer_class = SportSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


class VenueViewSet(viewsets.ModelViewSet):
    queryset = Venue.objects.all()
    serializer_class = VenueSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


class VenuePhotoViewSet(viewsets.ModelViewSet):
    queryset = VenuePhoto.objects.all()
    serializer_class = VenuePhotoSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


class CourtViewSet(viewsets.ModelViewSet):
    queryset = Court.objects.all()
    serializer_class = CourtSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


class TimeSlotViewSet(viewsets.ModelViewSet):
    queryset = TimeSlot.objects.all()
    serializer_class = TimeSlotSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]


class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


class NotificationViewSet(viewsets.ModelViewSet):
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]
