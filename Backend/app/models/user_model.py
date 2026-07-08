# /backend/app/models/user_model.py

from sqlalchemy import Boolean, Column, Integer, String
# Nota: Asume que tienes configurada la base de SQLAlchemy

from ..db.base_class import Base # Asume una clase base de SQLAlchemy

class Usuario(Base):
    """Modelo de la tabla 'users'."""
    __tablename__ = "usuarios"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    
    # ----------------------------------------------------
    # CAMPOS CRÍTICOS DE SEGURIDAD
    # ----------------------------------------------------
    
    # Campo para almacenar la contraseña hasheada (usando bcrypt)
    hashed_password = Column(String, nullable=False)
    
    # Campo para almacenar la clave secreta de MFA (la seed del TOTP)
    # Esta es la clave que el backend y la app de autenticación móvil usan
    mfa_secret = Column(String, nullable=True) 

    # ----------------------------------------------------
    # CAMPOS ADICIONALES
    # ----------------------------------------------------
    
    is_active = Column(Boolean, default=True)
    # ... otros campos (nombre, rol, etc.)