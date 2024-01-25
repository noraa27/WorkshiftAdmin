from enum import Enum as PythonEnum
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Column, ForeignKey, Integer, String, DateTime, Enum, Table, Time
from sqlalchemy.orm import DeclarativeBase
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import relationship

class Base(DeclarativeBase):
  pass

db = SQLAlchemy(model_class=Base)


from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Team(db.Model):
    __tablename__ = 'teams'
    id = Column(Integer, primary_key=True)
    name = Column(String(255), nullable=False)
    members = relationship('User', secondary='user_team_association', back_populates='teams')

    def members_to_dict(team):
        members_names = []
        for user in team.members:
            members_names.append(user.name + " " + user.last_name)
        return {
            'members': members_names
        }

    def to_str(team):
        return team.name

class AccountStatus(PythonEnum):
    # Possible status for an user account
    ACTIVATED = 'ACTIVATED'
    DISABLED = 'DISABLED'

class User(db.Model):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True)
    dni = Column(String(255), unique=True, nullable=False)
    name = Column(String(255), nullable=False)
    last_name = Column(String(255), nullable=False)
    date_of_birth = Column(DateTime, nullable= False)
    mail = Column(String(255), nullable=False)    
    password = Column(String(255), nullable=False)
    phone = Column(String(15), nullable=False)
    account_status = Column(Enum(AccountStatus))
    teams = relationship('Team', secondary='user_team_association', back_populates='members')

    def get_teams(id):
        from sqlalchemy import select
        from app import db_session
        stmt = select(User).where(User.id == id)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        teams_dicts = []
        if aux != []:         
            user = aux[0][0]            
            for team in user.teams:
                teams_dicts.append(Team.to_str(team))    
        return teams_dicts

# Association Table
class user_team_association(db.Model): 
    __tablename__ = 'user_team_association'
    user_id = Column(Integer, ForeignKey('users.id'), primary_key=True)
    team_id = Column(Integer, ForeignKey('teams.id'), primary_key=True)

class Workshift(db.Model):
    __tablename__ = 'workshifts'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id')) 
    name = Column(String(255), nullable=False)
    starting_hour = Column(Time)
    ending_hour = Column(Time)

class Holiday(db.Model):
    __tablename__ = 'holidays'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    start_date = Column(DateTime)
    end_date = Column(DateTime)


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
