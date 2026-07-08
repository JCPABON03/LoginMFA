# /backend/app/schemas/user_schema.py

from pydantic import BaseModel, EmailStr
from typing import Optional

# -----------------
# Esquemas de Entrada (Input)
# -----------------

class UserCreate(BaseModel):
    """Esquema para crear un nuevo usuario (Registro)."""
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    """Esquema para la primera fase de login (Credenciales)."""
    email: EmailStr
    password: str

class UserOTPVerification(BaseModel):
    """Esquema para la segunda fase de login (Verificación OTP)."""
    email: EmailStr # o podrías usar un token de sesión temporal del paso 1
    otp_token: str # El código de 6 dígitos ingresado por el usuario

# -----------------
# Esquemas de Salida (Output)
# -----------------

class UserOut(BaseModel):
    """Esquema para enviar datos de usuario de vuelta al frontend (sin información sensible)."""
    id: int
    email: EmailStr
    is_active: bool = True
    
    class Config:
        # Permite mapear los campos del modelo ORM al esquema Pydantic
        from_attributes = True 

class Token(BaseModel):
    """Esquema para el token de sesión (JWT) que se envía tras la verificación exitosa."""
    access_token: str
    token_type: str = "bearer"