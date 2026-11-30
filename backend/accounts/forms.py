from django.contrib.auth import get_user_model
from django.contrib.auth.forms import UserCreationForm

User = get_user_model()


class SignupForm(UserCreationForm):
    """US-07: real member registration backed by Django's user model.

    Passwords are validated by AUTH_PASSWORD_VALIDATORS and stored hashed by
    Django; no shared demo password is involved.
    """

    class Meta(UserCreationForm.Meta):
        model = User
        fields = ("username",)
