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

class Workshift(db.Model):
    __tablename__ = 'workshifts'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    starting_hour = db.Column(db.DateTime)
    ending_hour = db.Column(db.DateTime)


class Holiday(db.Model):
    __tablename__ = 'holidays'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'))
    start_date = db.Column(db.DateTime)
    end_date = db.Column(db.DateTime)


# # Team Schema

# class TeamSchema(Schema):
#     """Team schema"""
#     id = fields.Integer(primary_key=True , required=True)
#     name = fields.Str(required=True)
#     manager_id = fields.Integer()



# # User Schema

# class UserSchema(Schema):
#     """User schema"""
#     id = fields.Integer(primary_key=True , required=True)
#     name = fields.Str(required=True)
#     last_name = fields.Str()
#     password = fields.Str(required=True, unique=True)
