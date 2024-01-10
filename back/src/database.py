from typing import List
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import ForeignKey 
from sqlalchemy.orm import DeclarativeBase
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import relationship
from marshmallow import fields, Schema

class Base(DeclarativeBase):
  pass

db = SQLAlchemy(model_class=Base)


from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Team(db.Model):
    __tablename__ = 'teams'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    users = db.relationship('User', back_populates='team')

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    last_name = db.Column(db.String(255), nullable=False)
    password = db.Column(db.String(255), nullable=False)
    team_id = db.Column(db.Integer, db.ForeignKey('teams.id'))
    team = db.relationship('Team', back_populates='users')


# # Team Model

# class Team(db.Model):
#     """
#     Team class, representing teams in the company
#     """

#     __tablename__ = 'Team'
#     __table_args__ = {'extend_existing': True}

#     id = db.Column(db.Integer, primary_key=True, autoincrement=True)
#     name = db.Column(db.String)
#     manager_id = db.Column(ForeignKey("User.id")) 
#     users = db.relationship('User', back_populates='team')  # Define the relationship here

# # Team Schema

# class TeamSchema(Schema):
#     """Team schema"""
#     id = fields.Integer(primary_key=True , required=True)
#     name = fields.Str(required=True)
#     manager_id = fields.Integer()


# # User Model

# class User(db.Model):
#     """
#     User class, representing users from any role in the company
#     """

#     __tablename__ = 'User'
#     __table_args__ = {'extend_existing': True}

#     id = db.Column(db.Integer, primary_key=True, autoincrement=True)
#     name= db.Column(db.String)
#     last_name = db.Column(db.String)
#     password = db.Column(db.String)
#     team_id = db.Column(db.Integer, db.ForeignKey('team.id'))
#     team = db.relationship('Team', back_populates='users')  # Specify back_populates
    
# # User Schema

# class UserSchema(Schema):
#     """User schema"""
#     id = fields.Integer(primary_key=True , required=True)
#     name = fields.Str(required=True)
#     last_name = fields.Str()
#     password = fields.Str(required=True, unique=True)
