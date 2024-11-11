from audioop import error
from enum import Enum as PythonEnum
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Column, ForeignKey, Integer, String, DateTime, Enum, Time, select, Date
from sqlalchemy.orm import DeclarativeBase, backref
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import relationship

class Base(DeclarativeBase):
  pass

db = SQLAlchemy(model_class=Base)


from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class AccountStatus(PythonEnum):
    # Possible status for an user account
    ACTIVATED = 'ACTIVATED'
    DISABLED = 'DISABLED'

class UserRole(PythonEnum):
    MANAGER = 'manager'
    REGULAR_WORKER = 'regular'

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
    role = Column(Enum(UserRole))
    # Ensure that a User is associated with at least one Team
    teams = relationship('Team', secondary='user_team_association', back_populates='members')
    # Relationship to teams where the user is a manager
    managed_teams = relationship('Team', back_populates='manager')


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
        print(username)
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

    def get_all_users_activated():
        from app import db_session
        stmt = User.query.with_entities(User.id, User.name, User.last_name, User.username, User.dni,
                                        User.date_of_birth,  User.account_status, User.mail, User.password, User.phone, User.role
                                        ).filter(User.account_status == AccountStatus.ACTIVATED)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []:
            users = aux
        else: users = None
        return users

    def get_all_users():
        from app import db_session
        stmt = User.query.with_entities(User.id, User.name, User.last_name, User.username, User.dni,
                                        User.date_of_birth,  User.account_status, User.mail, User.password, User.phone, User.role
                                        ).filter()
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []:
            users = aux
        else: users = None
        return users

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

    def get_managed_users(username):
        from app import db_session
        manager = db_session.query(User).filter_by(username=username).first()
        if not manager:
            return []

        if manager.role != UserRole.MANAGER:
            print(f"{manager.username} no es un manager.")
            return []

        # Usuarios de los equipos gestionados por el manager
        managed_users = []
        for team in manager.managed_teams:
            managed_users.extend(team.members)

        return managed_users


class Team(db.Model):
    __tablename__ = 'teams'
    id = Column(Integer, primary_key=True)
    name = Column(String(255), nullable=False, unique=True)
    members = relationship('User', secondary='user_team_association', back_populates='teams')
    # Foreign key to the User who is the manager of the team
    manager_id = db.Column(db.Integer, db.ForeignKey('users.id'))  # Clave foránea apuntando a 'users.id'

    manager = relationship('User', back_populates='managed_teams')

    # Relationship to the manager
    manager = relationship('User', back_populates='managed_teams')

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
        members = []
        user_dict = {}
        if team != None:
            for user in team.members:
                members.append(user.name + " " + user.last_name)
        else:
            error("No existe el team")
        return members
        
    
    def get_members(id):
        team = Team.get_team_by_id(id)
        members = []
        members_dict = {}
        if team != None:
            for user in team.members:
                members_dict = {
                    'id': user.id,
                    'name': user.name,
                    'last_name': user.last_name
                }
                members.append(members_dict)
        else:
            error("No existe el team")
        return members
    
    def get_members_not_inserted(id):
        team = Team.get_team_by_id(id)
        all_users_activated = User.get_all_users_activated()
        possible_members = []
        member_dict = {}
        if team != None:
            for user in all_users_activated:  
                        if not Team.is_member(id, user.id):
                            member_dict = {
                                'id': user.id,
                                'name': user.name,
                                'last_name': user.last_name
                            }
                            possible_members.append(member_dict)
        else:
            error("No existe el team")
        return possible_members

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


# Association Table
class user_team_association(db.Model): #Returns True if the dni is available and False in case is in use
    __tablename__ = 'user_team_association'
    user_id = Column(Integer, ForeignKey('users.id'), primary_key=True)
    team_id = Column(Integer, ForeignKey('teams.id'), primary_key=True)

class Workshift(db.Model):
    __tablename__ = 'workshifts'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id')) 
    name = Column(String(255), nullable=False, unique=True)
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

    def get_by_name(name):
        from app import db_session
        stmt = select(Workshift).where(Workshift.name == name)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []:
            wks = aux[0][0]
        else: wks = None
        return wks


class UserWorkshift(db.Model):
    __tablename__ = 'user_wks_association'
    user_id = Column(Integer, ForeignKey('users.id'), primary_key=True)
    wks_id = Column(Integer, ForeignKey('workshifts.id'), primary_key=True)
    date = Column(Date, primary_key=True)

    user = relationship("User", backref=backref("user_workshifts", cascade="all, delete-orphan"))
    workshift = relationship("Workshift", backref=backref("user_workshifts", cascade="all, delete-orphan"))

    def getUserWKS(self):
        return f"User: {self.user.name}, Workshift: {self.workshift.name}, Date: {self.date.strftime('%Y-%m-%d %H:%M:%S')}"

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

    def get_holiday_by_user_id(id):
        from app import db_session
        stmt = select(Holiday).where(Holiday.user_id == id)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []:
            holiday = aux[0][0]
        else: holiday = None
        return holiday

class RequestStatus(PythonEnum):
    # Possible status for request
    APPROVED = 'APPROVED'
    REJECTED = 'REJECTED'
    PENDING = 'PENDING'


class HolidayRequest(db.Model):
    __tablename__ = 'holidayRequest'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    start_date = Column(DateTime)
    end_date = Column(DateTime)
    status = Column(Enum(RequestStatus))

    def get_all_holiday_requests_by_status(status):
        from app import db_session
        stmt = HolidayRequest.query.with_entities(HolidayRequest.id, HolidayRequest.user_id, HolidayRequest.start_date, HolidayRequest.end_date
                                        ).filter(HolidayRequest.status == status.upper())
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []:
            holiday_requests = aux
        else: holiday_requests = None
        return holiday_requests


    def get_all_holiday_requests_by_status_and_username(status, username):
        from app import db_session
        user = User.get_user_by_username(username)
        stmt = HolidayRequest.query.with_entities(HolidayRequest.id, HolidayRequest.user_id, HolidayRequest.start_date, HolidayRequest.end_date
                                        ).filter(HolidayRequest.status == status.upper()).filter(HolidayRequest.user_id == user.id)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []:
            holiday_requests = aux
        else: holiday_requests = None
        return holiday_requests

    def get_all_holiday_requests_username(username):
        from app import db_session
        user = User.get_user_by_username(username)
        stmt = HolidayRequest.query.with_entities(HolidayRequest.id, HolidayRequest.user_id, HolidayRequest.start_date, HolidayRequest.end_date, HolidayRequest.status
                                                  ).filter(HolidayRequest.user_id == user.id)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []:
            holiday_requests = aux
        else: holiday_requests = None
        return holiday_requests

    def get_by_id(id):
        from app import db_session
        stmt = HolidayRequest.query.filter(HolidayRequest.id == id).first()  # Fetch the first record or None
        return stmt  # Returns the actual HolidayRequest object

    def accept(id):
        from app import db_session
        hr = HolidayRequest.get_by_id(id)  # Fetch the HolidayRequest object
        if hr:
            hr.status = RequestStatus.APPROVED  # Update the status to APPROVED
            db_session.commit()  # Commit the transaction
            return True  # Return True if successful
        return False  # Return False if the request wasn't found



class ChangeWKSRequest(db.Model):
    __tablename__ = 'changeWKSRequest'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    date = Column(DateTime)
    wks_id_old = Column(Integer, ForeignKey('workshifts.id'))
    wks_id_new = Column(Integer, ForeignKey('workshifts.id'))
    status = Column(Enum(RequestStatus))

    def get_all_change_wks_requests_by_status(status):
        from app import db_session
        stmt = ChangeWKSRequest.query.with_entities(ChangeWKSRequest.id, ChangeWKSRequest.user_id, ChangeWKSRequest.date,
                                                    ChangeWKSRequest.wks_id_old, ChangeWKSRequest.wks_id_new).filter(ChangeWKSRequest.status == status.upper())
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []:
            change_wks_requests = aux
        else: change_wks_requests = None
        return change_wks_requests


    def get_all_wks_requests_by_status_and_username(status, username):
        from app import db_session
        user = User.get_user_by_username(username)
        stmt = ChangeWKSRequest.query.with_entities(ChangeWKSRequest.id, ChangeWKSRequest.user_id, ChangeWKSRequest.date,
                                                    ChangeWKSRequest.wks_id_old, ChangeWKSRequest.wks_id_new).filter(ChangeWKSRequest.status == status.upper()).filter(ChangeWKSRequest.user_id == user.id)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []:
            holiday_requests = aux
        else: holiday_requests = None
        return holiday_requests


    def get_all_wks_requests_by_username(username):
        from app import db_session
        user = User.get_user_by_username(username)
        stmt = ChangeWKSRequest.query.with_entities(ChangeWKSRequest.id, ChangeWKSRequest.user_id, ChangeWKSRequest.date,
                                                    ChangeWKSRequest.wks_id_old, ChangeWKSRequest.wks_id_new, ChangeWKSRequest.status).filter(ChangeWKSRequest.user_id == user.id)
        res = db_session.execute(statement=stmt)
        aux = res.fetchall()
        if aux != []:
            holiday_requests = aux
        else: holiday_requests = None
        return holiday_requests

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
