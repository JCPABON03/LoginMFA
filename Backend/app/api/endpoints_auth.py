from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import JSONResponse
from typing import Any
from sqlalchemy.orm import Session # Necesario para la inyección de dependencia

# Importaciones de la aplicación (Asegúrate de que las rutas sean correctas: ..Core y ..db)
from ..schemas.user_schema import UserCreate, UserLogin, UserOTPVerification, Token
from ..Core.security import get_password_hash, verify_password, create_access_token
from ..services.mfa_service import generate_mfa_secret, generate_qr_uri, verify_otp_token
from ..db.db import get_db #  Importación de la dependencia de la DB
from ..Crud import users as crud_users # Importación del CRUD real

from datetime import timedelta

# Inicializar el Router
router = APIRouter()

# ----------------------------------------------------------------------
# RUTA DE REGISTRO (Persistente en PostgreSQL)
# ----------------------------------------------------------------------
@router.post("/register", status_code=status.HTTP_201_CREATED)
def register_user(
    user_in: UserCreate,
    db: Session = Depends(get_db) #  Inyección de la sesión de la DB
) -> Any:
    """
    Registra un usuario, hashea la contraseña y genera la clave secreta MFA, guardando todo en la DB.
    """
    # 1. Verificar si el usuario ya existe (usando el CRUD real)
    if crud_users.get_user_by_email(db, email=user_in.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El email ya está registrado"
        )

    # 2. Hashing y Generación del Secreto MFA
    hashed_password = get_password_hash(user_in.password)
    mfa_secret = generate_mfa_secret()

    # 3. Guardar en DB (¡Llamando a la función CRUD real!)
    try:
        db_user = crud_users.create_user(
            db=db,
            user_data=user_in,
            hashed_password=hashed_password,
            mfa_secret=mfa_secret
        )
    except Exception as e:
        # Esto captura errores de SQL o de Integridad
        print(f"Error al guardar en la DB: {e}")
        raise HTTPException(status_code=500, detail="Error de persistencia de datos.")

    # 4. Generar el URI para el QR
    qr_uri = generate_qr_uri(email=user_in.email, secret=mfa_secret)
    
    # 5. Respuesta exitosa (con el ID real generado por la DB)
    return JSONResponse(content={
        "message": "Registro exitoso. ¡Configura el MFA!",
        "qr_uri": qr_uri,
        "user_id": db_user.id # Usamos el ID real obtenido después del commit
    }, status_code=status.HTTP_201_CREATED)


# ----------------------------------------------------------------------
# RUTAS DE LOGIN (Refactorizadas para usar la DB real)
# ----------------------------------------------------------------------

@router.post("/login-step1")
def login_step1(user_in: UserLogin, db: Session = Depends(get_db)): #  Inyección de la DB
    """
    Primer paso del login: verifica el email y la contraseña usando la DB real.
    """
    # Reemplazo de fake_db.get() por el CRUD real
    user_data = crud_users.get_user_by_email(db, email=user_in.email)

    if not user_data:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales incorrectas"
        )

    # Verifica la Contraseña
    # user_data.hashed_password se accede como atributo de objeto de SQLAlchemy
    if not verify_password(user_in.password, user_data.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales incorrectas"
        )

    # Si la contraseña es correcta, indicamos al frontend que continúe con el MFA
    return {"message": "Contraseña verificada. Ingrese el Token MFA."}


@router.post("/login-step2", response_model=Token)
def login_step2(otp_in: UserOTPVerification, db: Session = Depends(get_db)): #  Inyección de la DB
    """
    Segundo paso del login: verifica el token OTP.
    Si es exitoso, emite el JWT.
    """
    # Reemplazo de fake_db.get() por el CRUD real
    user_data = crud_users.get_user_by_email(db, email=otp_in.email)
    
    if not user_data:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuario no encontrado para verificación OTP."
        )

    # 1. Recuperar la clave secreta
    mfa_secret = user_data.mfa_secret # Accede al atributo del objeto
    
    if not mfa_secret:
          raise HTTPException(
              status_code=status.HTTP_400_BAD_REQUEST,
              detail="MFA no configurado para este usuario."
          )

    # 2. Verificar el Token OTP
    is_otp_valid = verify_otp_token(mfa_secret, otp_in.otp_token)

    if not is_otp_valid:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token MFA inválido o expirado."
        )

    # 3. Éxito: Generar y devolver el JWT
    user_id = user_data.id # Accede al ID real de la DB
    access_token_expires = timedelta(minutes=60) # Usar la duración definida en security.py
    access_token = create_access_token(
        subject=user_id, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}