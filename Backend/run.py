import uvicorn
import os
from dotenv import load_dotenv

# Cargar las variables de entorno (por si necesitas configurar el puerto o host desde el .env)
load_dotenv()

if __name__ == "__main__":
    # Obtener configuraciones del entorno o usar valores por defecto
    host = os.getenv("HOST", "127.0.0.1")
    # El puerto por defecto para FastAPI suele ser 8000
    port = int(os.getenv("PORT", 8000)) 
    
    print(f"Iniciando el servidor de desarrollo en http://{host}:{port}")
    
    uvicorn.run(
        "app.main:app", 
        host=host, 
        port=port, 
        reload=True,  # Recarga automáticamente el servidor cuando haces cambios en el código
        workers=1     # 1 worker es ideal para desarrollo con reload=True
    )
