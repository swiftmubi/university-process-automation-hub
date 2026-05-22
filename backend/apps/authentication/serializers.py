# from rest_framework import serializers
# from django.contrib.auth import authenticate
# from .models import User

# class UserSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = User
#         fields = ['id', 'email', 'first_name', 'last_name', 'role', 'phone', 'avatar', 'is_active', 'created_at']
#         read_only_fields = ['id', 'created_at']

# class RegisterSerializer(serializers.ModelSerializer):
#     password = serializers.CharField(write_only=True, min_length=8)
#     password2 = serializers.CharField(write_only=True, min_length=8)

#     class Meta:
#         model = User
#         fields = ['email', 'first_name', 'last_name', 'password', 'password2', 'role', 'phone']

#     def validate(self, attrs):
#         if attrs['password'] != attrs['password2']:
#             raise serializers.ValidationError({"password": "Passwords don't match"})
#         return attrs

#     def create(self, validated_data):
#         validated_data.pop('password2')
#         user = User.objects.create_user(**validated_data)
#         return user

# class LoginSerializer(serializers.Serializer):
#     email = serializers.EmailField()
#     password = serializers.CharField(write_only=True)
    
#     def validate(self, attrs):
#         email = attrs.get('email')
#         password = attrs.get('password')
        
#         user = authenticate(username=email, password=password)
#         if not user:
#             raise serializers.ValidationError('Invalid credentials')
#         if not user.is_active:
#             raise serializers.ValidationError('User account is disabled')
        
#         attrs['user'] = user
#         return attrs






from rest_framework import serializers
from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password
from .models import User


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model - used for displaying user data"""
    
    class Meta:
        model = User
        fields = [
            'id', 'email', 'first_name', 'last_name', 
            'role', 'phone', 'avatar', 'is_active', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class RegisterSerializer(serializers.ModelSerializer):
    """Serializer for user registration with enhanced validation"""
    
    password = serializers.CharField(
        write_only=True, 
        required=True, 
        validators=[validate_password],  # Django's built-in password validation
        min_length=8,
        style={'input_type': 'password'}
    )
    password2 = serializers.CharField(
        write_only=True, 
        required=True,
        min_length=8,
        style={'input_type': 'password'},
        label="Confirm Password"
    )

    class Meta:
        model = User
        fields = [
            'email', 'first_name', 'last_name', 
            'password', 'password2', 'role', 'phone'
        ]

    def validate_email(self, value):
        """Check if email already exists"""
        if User.objects.filter(email=value.lower()).exists():
            raise serializers.ValidationError(
                "A user with this email already exists."
            )
        return value.lower()

    def validate_phone(self, value):
        """Validate phone number format (optional)"""
        if value and len(value) < 10:
            raise serializers.ValidationError(
                "Phone number must be at least 10 characters."
            )
        return value

    def validate(self, attrs):
        """Validate that passwords match"""
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({
                "password": "Password fields didn't match."
            })
        
        # Additional validation: Check if role is valid
        valid_roles = ['STUDENT', 'TEACHER', 'STAFF']
        if attrs.get('role') and attrs['role'] not in valid_roles:
            raise serializers.ValidationError({
                "role": "Invalid role. Only STUDENT, TEACHER, and STAFF can register."
            })
        
        return attrs

    def create(self, validated_data):
        """Create new user with validated data"""
        # Remove password2 as it's not needed for user creation
        validated_data.pop('password2')
        
        # Create user using custom user manager
        user = User.objects.create_user(
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data['first_name'],
            last_name=validated_data['last_name'],
            role=validated_data.get('role', 'STUDENT'),
            phone=validated_data.get('phone', ''),
        )
        
        return user


class LoginSerializer(serializers.Serializer):
    """Serializer for user login"""
    
    email = serializers.EmailField(required=True)
    password = serializers.CharField(
        write_only=True, 
        required=True,
        style={'input_type': 'password'}
    )
    
    def validate(self, attrs):
        """Validate login credentials"""
        email = attrs.get('email', '').lower()
        password = attrs.get('password')
        
        if not email or not password:
            raise serializers.ValidationError(
                'Both email and password are required.'
            )
        
        # Authenticate user
        user = authenticate(username=email, password=password)
        
        if not user:
            raise serializers.ValidationError(
                'Invalid email or password. Please try again.'
            )
        
        if not user.is_active:
            raise serializers.ValidationError(
                'Your account has been disabled. Please contact support.'
            )
        
        attrs['user'] = user
        return attrs


class UserUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating user profile"""
    
    class Meta:
        model = User
        fields = [
            'first_name', 'last_name', 'phone', 'avatar'
        ]
    
    def validate_phone(self, value):
        """Validate phone number"""
        if value and len(value) < 10:
            raise serializers.ValidationError(
                "Phone number must be at least 10 characters."
            )
        return value


class PasswordChangeSerializer(serializers.Serializer):
    """Serializer for changing password"""
    
    old_password = serializers.CharField(
        write_only=True, 
        required=True,
        style={'input_type': 'password'}
    )
    new_password = serializers.CharField(
        write_only=True, 
        required=True,
        validators=[validate_password],
        min_length=8,
        style={'input_type': 'password'}
    )
    new_password2 = serializers.CharField(
        write_only=True, 
        required=True,
        min_length=8,
        style={'input_type': 'password'},
        label="Confirm New Password"
    )
    
    def validate_old_password(self, value):
        """Validate old password"""
        user = self.context['request'].user
        if not user.check_password(value):
            raise serializers.ValidationError(
                "Old password is incorrect."
            )
        return value
    
    def validate(self, attrs):
        """Validate that new passwords match"""
        if attrs['new_password'] != attrs['new_password2']:
            raise serializers.ValidationError({
                "new_password": "New password fields didn't match."
            })
        return attrs
    
    def save(self):
        """Change user password"""
        user = self.context['request'].user
        user.set_password(self.validated_data['new_password'])
        user.save()
        return user