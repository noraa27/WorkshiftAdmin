from flask_sqlalchemy import SQLAlchemy 
from sqlalchemy.orm import DeclarativeBase
from flask_sqlalchemy import SQLAlchemy
from marshmallow import fields, Schema
# from main import app

class Base(DeclarativeBase):
  pass

db = SQLAlchemy(model_class=Base)

# User Model

class User(db.Model):
    """
    User class, representing users from any role in the company
    """

    __tablename__ = 'user'
    __table_args__ = {'extend_existing': True}

    id = db.Column(db.String, primary_key=True)
    name= db.Column(db.String)
    last_name = db.Column(db.String)
    password = db.Column(db.String)
    
# User Schema

class UserSchema(Schema):
    """User schema"""
    id = fields.Integer(primary_key=True , required=True)
    name = fields.Str(required=True)
    last_name = fields.Str()
    password = fields.Str(required=True, unique=True)


