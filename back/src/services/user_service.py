from flask import Blueprint, jsonify, request
from flask_jwt_extended import set_access_cookies, create_access_token
from flask_smorest import abort
from itsdangerous import SignatureExpired, BadSignature
from sqlalchemy import select


api_url = '/api' + '/user'
api_name = 'User'
api_description = 'User service'

blp = Blueprint(
    name=api_name,
    url_prefix=api_url,
    import_name=__name__,
)


@blp.route('/new', methods=['POST', 'GET'])
def insert_user():
    """
    Add a new user to the application
    :return: insertes user 
    """
    from database import User, Team
    from app import db_session
    # Create a new user instance
    user = User()
    # Get the data to be inserted
    user_data = request.json
    print(user_data)
    # Asign the data
    user.name = user_data.get('name')
    user.dni = user_data.get('dni')
    user.last_name = user_data.get('lastName')
    user.date_of_birth = user_data.get('dateOfBirth')
    user.mail = user_data.get('mail')
    user.password = "xxx"    
    user.phone = user_data.get('phone')
    user.account_status = "ACTIVATED"
    #Get the team
    stmt = select(Team).where(Team.id == 1)
    res = db_session.execute(statement=stmt)
    aux = res.fetchall()
    if aux != []:         
        team = aux[0][0]
        user.teams.append(team)
        team_dict = Team.to_dict(team)
    # Add the new user to the database
    db_session.add(user)
    db_session.commit()
    user_dict = {
        'id': user.id,
        'dni': user.dni,
        'name': user.name,
        'last_name': user.last_name,
        'date_of_birth': user.date_of_birth,
        'mail': user.mail,
        'password': user.password,
        'phone': user.phone,
        'teams': User.get_teams(user.id)
    }
    return jsonify({'user': user_dict})


@blp.route('/<int:user_id>', methods=['GET'])
def get_user(user_id):
    """
    Returns all users in the database
    """
    from database import User, db
    from app import db_session
    from sqlalchemy import select
    stmt = select(User).where(User.id == user_id)
    res = db_session.execute(statement=stmt)
    aux = res.fetchall()
    if aux != []:         
        user = aux[0][0]
        user_dict = {
            'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'last_name': user.last_name,
            'date_of_birth': user.date_of_birth,
            'mail': user.mail,
            'phone': user.phone,
            'teams': User.get_teams(user.id)
        }
        print(User.get_teams(user_id))
    else: 
        user_dict = {}
    return jsonify(user_dict)


@blp.route('/all', methods=['GET'])
def all_users():
    """
    Returns all the users added to the database
    :return: user with the given id
    """
    from database import User, Team
    from app import db_session
    users = User.query.all()
    usersDict = []
    #Get the team
    # stmt = select(Team).where(Team.user_id == user.id)
    # res = db_session.execute(statement=stmt)
    # # aux = res.fetchall()
    # if aux != []:         
    #     team = aux[0][0]
    #     user.teams.append(team)
    #     team_dict = Team.to_dict(team)
    if users != []:
        for user in users:
            user_dict = {
            'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'last_name': user.last_name,
            'date_of_birth': user.date_of_birth,
            'mail': user.mail,
            'phone': user.phone,
            'teams': User.get_teams(user.id)
            }
            usersDict.append(user_dict)
    return jsonify(usersDict)


@blp.route('/<int:user_id>/update', methods=['GET', 'PATCH', 'PUT'])
def update_user(user_id):
    """
    Updates the user with the given id
    :return: updated user 
    """
    from database import User
    from app import db_session
    # Get the user that is goig to be updated
    stmt = select(User).where(User.id == user_id)
    res = db_session.execute(statement=stmt)
    user = res.fetchall()
    if user != []:
        user = user[0][0]
        # Once we've got the user data, we can proceed to the update
        user_data = request.json
        user.name = user_data.get('name')
        user.dni = user_data.get('dni')
        user.last_name = user_data.get('lastName')
        user.date_of_birth = user_data.get('dateOfBirth')
        user.mail = user_data.get('mail')
        user.password = "xxx" 
        user.phone = user_data.get('phone')
        # We save the changes
        db_session.commit()
        user_dict = {
            'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'last_name': user.last_name,
            'date_of_birth': user.date_of_birth,
            'mail': user.mail,
            'phone': user.phone,
            'account_status': "ACTIVATED",
            'teams': User.get_teams(user.id)
        }
        print(user_dict)
    else:
        user_dict = {}
    return jsonify(user_dict)

#  UPDATE
@blp.route('/<int:user_id>/remove', methods=['GET', 'DELETE'])
def delete_user(user_id):
    """
    Returns the deleted user indentified by the given id
    :param id: id of the user to be deleted
    :return: deleted user identified by the given id
    """
    from database import User
    from app import db_session
    # Get the user that is goig to be updated
    stmt = select(User).where(User.id == user_id)
    res = db_session.execute(statement=stmt)
    res = res.fetchall()   # IMPORTANTE: Primero obtenemos la lista y luego se comprueba si está vacia o no
    if res != []: 
        user = res[0][0]             
        user_dict = {
        'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'last_name': user.last_name,
            'date_of_birth': user.date_of_birth,
            'mail': user.mail,
            'phone': user.phone,
            'account_status': "DISABLED",
            'teams': User.get_teams(user.id)
        }
        # Delete the user
        db_session.delete(user)
        db_session.commit()
    else:
        user_dict={}

    return jsonify(user_dict)
