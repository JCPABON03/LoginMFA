from sqlalchemy.orm import Session
from ..models.user_model import Usuario
from ..schemas.user_schema import UserCreate

def get_user_by_email(db: Session, email: str):
    """Obtiene un usuario por su email."""
    # .filter(Usuario.email == email) es el comando de SQLAlchemy para buscar
    return db.query(Usuario).filter(Usuario.email == email).first()

def create_user(db: Session, user_data: UserCreate, hashed_password: str, mfa_secret: str):
    """
    Crea un nuevo usuario y lo guarda de forma persistente en PostgreSQL.
    """
    # Crear la instancia del modelo de SQLAlchemy
    db_user = Usuario(
        email=user_data.email,
        hashed_password=hashed_password,
        mfa_secret=mfa_secret,
        is_active=True
    )
    
    # Comando de Persistencia 
    db.add(db_user)
    db.commit()
    db.refresh(db_user) # Obtiene el ID generado por la DB
    
    return db_user