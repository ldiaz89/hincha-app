import os
import logging
import firebase_admin
from firebase_admin import credentials
from django.apps import AppConfig
from django.conf import settings

logger = logging.getLogger(__name__)

class CoreConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'core'

    def ready(self):
        try:
            firebase_admin.get_app()
        except ValueError:
            cred_path = settings.FIREBASE_CREDENTIALS_PATH
            
            if not cred_path:
                logger.warning("FIREBASE_CREDENTIALS_PATH not set in settings.")
                return

            if not os.path.exists(cred_path):
                logger.warning(f"Firebase credentials not found at: {cred_path}")
                return

            try:
                cred = credentials.Certificate(cred_path)
                firebase_admin.initialize_app(cred)
                logger.info("Firebase Admin SDK initialized successfully.")
            except Exception as e:
                logger.error(f"Failed to initialize Firebase Admin SDK: {e}")
