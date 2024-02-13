from audioop import error
from enum import Enum as PythonEnum
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Column, ForeignKey, Integer, String, DateTime, Enum, Time, select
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
    name = Column(String(255), nullable=False, unique=True)
    members = relationship('User', secondary='user_team_association', back_populates='teams')

    def get_team_by_id(id):
        from app import db_session
        stmt = select(Team).where(Team.id == id)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []: 
            team = aux[0][0]
        else: team = None
        return team
        

    def members_to_dict(id):
        team = Team.get_team_by_id(id)
        members_names = []
        if team != None:
            for user in team.members:
                members_names.append(user.name + " " + user.last_name)
        else:
            error("No existe el team")
        return {
            'members': members_names
        }

    def to_str(id):
        team = Team.get_team_by_id(id)
        str = ""
        if team != None:
            str = team.name
        else: 
            error("No existe el team")
        return str
    
    # Returns True if the user identifued by useer_id is member of the team identified by team_id
    def is_member(team_id, user_id):  
        team = Team.get_team_by_id(team_id)
        is_member = False
        if team != None:
            for member in team.members:
                if(member.id == user_id):
                    is_member = True
        return is_member
    

    def delete_member(team_id, user_id):
        from app import db_session
        Team.get_team_by_id(team_id).members.remove(User.get_user_by_id(user_id))
        # Save changes to the database
        db_session.commit()

class AccountStatus(PythonEnum):
    # Possible status for an user account
    ACTIVATED = 'ACTIVATED'
    DISABLED = 'DISABLED'

class User(db.Model):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True)
    dni = Column(String(255), unique=True, nullable=False)
    name = Column(String(255), nullable=False)
    username = Column(String(255), nullable=False, unique=True)
    last_name = Column(String(255), nullable=False)
    date_of_birth = Column(DateTime, nullable= False)
    mail = Column(String(255), nullable=False, unique=True)    
    password = Column(String(255), nullable=False)
    phone = Column(String(15), nullable=False)
    account_status = Column(Enum(AccountStatus))
    # Ensure that a User is associated with at least one Team
    teams = relationship('Team', secondary='user_team_association', back_populates='members')

    def get_teams(id):
        user = User.get_user_by_id(id)   
        teams_dicts = [] 
        if user != None:    
            for team in user.teams:
                teams_dicts.append(Team.to_str(team.id))    
        return teams_dicts
    

    def get_user_by_id(id):
        from app import db_session
        stmt = select(User).where(User.id == id)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []: 
            user = aux[0][0]
        else: user = None
        return user
    
    def get_user_by_username(username):
        from app import db_session
        stmt = select(User).where(User.username == username)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []: 
            user = aux[0][0]
        else: user = None
        return user
    
    def get_user_by_dni(dni):
        from app import db_session
        stmt = select(User).where(User.dni == dni)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []: 
            user = aux[0][0]
        else: user = None
        return user
    

    def delete_user_from_teams(user_id):
        user = User.get_user_by_id(id=user_id)
        for team in user.teams:
            Team.delete_member(team.id, user_id)


    def check_if_username_available(username): #Returns True if the username is available and False in case is in use
        user = User.get_user_by_username(username=username)
        if user:
            return False
        else:
            return True 
        
    def check_if_dni_available(dni):
        user = User.get_user_by_dni(dni=dni)
        if user:
            return False
        else:
            return True 
               

# Association Table
class user_team_association(db.Model): #Returns True if the dni is available and False in case is in use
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

    def get_workshift_by_id(id):
        from app import db_session
        stmt = select(Workshift).where(Workshift.id == id)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []: 
            wks = aux[0][0]
        else: wks = None
        return wks
    

class Holiday(db.Model):
    __tablename__ = 'holidays'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    start_date = Column(DateTime)
    end_date = Column(DateTime)


    def get_holiday_by_id(id):
        from app import db_session
        stmt = select(Holiday).where(Holiday.id == id)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []: 
            holiday = aux[0][0]
        else: holiday = None
        return holiday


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
