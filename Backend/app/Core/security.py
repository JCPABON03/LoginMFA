from datetime import datetime, timedelta, timezone
from typing import Any, Union
import bcrypt  # Usamos la librería nativa directamente

from jose import jwt, JWTError

# ----------------------------------------------------
# Configuración JWT
# ----------------------------------------------------
SECRET_KEY = "clave_super_secreta_y_larga" 
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 

# ----------------------------------------------------
# Funciones NATIVAS para Hashing de Contraseñas (Sin Passlib)
# ----------------------------------------------------

def get_password_hash(password: str) -> str:
    """Retorna el hash de una contraseña plana usando bcrypt nativo."""
    # Convierte la contraseña en bytes
    password_bytes = password.encode('utf-8')
    # Genera la sal (salt) y calcula el hash
    salt = bcrypt.gensalt()
    hashed_bytes = bcrypt.hashpw(password_bytes, salt)
    # Retorna el hash como un string para guardarlo en la Base de Datos
    return hashed_bytes.decode('utf-8')

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifica si la contraseña plana coincide con el hash guardado."""
    try:
        plain_bytes = plain_password.encode('utf-8')
        hashed_bytes = hashed_password.encode('utf-8')
        # Compara de forma segura los bytes
        return bcrypt.checkpw(plain_bytes, hashed_bytes)
    except Exception:
        return False

# ----------------------------------------------------
# Funciones para Creación y Manejo de JWT
# ----------------------------------------------------

def create_access_token(
    subject: Union[str, Any], expires_delta: timedelta = None
) -> str:
    """Crea un nuevo JSON Web Token (JWT)."""
    now = datetime.now(timezone.utc)
    
    if expires_delta:
        expire = now + expires_delta
    else:
        expire = now + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode = {"exp": expire, "sub": str(subject)}
    
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def decode_access_token(token: str) -> Union[str, None]:
    """Decodifica el JWT y retorna el subject (ID de usuario)."""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            return None
        return user_id
    except JWTError:
        return None