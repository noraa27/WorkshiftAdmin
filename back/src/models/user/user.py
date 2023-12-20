from typing import List, Optional
from google.auth.transport import requests
from google.auth.exceptions import GoogleAuthError
from google.oauth2 import id_token
from sqlalchemy import String
from sqlalchemy.orm import mapped_column, Mapped, relationship
from flask_sqlalchemy import SQLAlchemy 


db = SQLAlchemy()     #creating the database


class User(db.Model):
    """
    User class, representing users from any role in the company
    """

    __tablename__ = 'user'
    __table_args__ = {'extend_existing': True}

    id: Mapped[int] = mapped_column(String(80), primary_key=True)
    name: Mapped[str] = mapped_column(String(80))
    last_name: Mapped[Optional[str]] = mapped_column(String(80))
    password: Mapped[str] = mapped_column(String(80))
    