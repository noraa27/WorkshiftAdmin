import json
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
    if res: 
        user = res.fetchall()[0][0]
    user_dict = {
        'id': user.id,
        'dni': user.dni,
        'name': user.name,
        'last_name': user.last_name,
        'date_of_birth': user.date_of_birth,
        'mail': user.mail,
        'phone': user.phone,
        'account_status': user.account_status,
        'team_id': user.team_id
    }
    return jsonify(user_dict)

@blp.route('/all', methods=['GET'])
def all_users():
    """
    Returns all the users added to the database
    :return: user with the given id
    """
    from database import User
    users = User.query.all()
    usersDict = []
    for user in users:
        user_dict = {
        'id': user.id,
        'name': user.name,
        'last_name': user.last_name,
        'password': user.password
        }
        usersDict.append(user_dict)
    return usersDict

@blp.route('/new', methods=['POST', 'GET'])
def insert_user():
    """
    Add a new user to the application
    :param name: name of the user to be inserted
    :param last_name: last_name of the user to be inserted
    :param password: password of the user to be inserted
    :return: user with the given id
    """
    from database import User
    from app import db_session
    # Create a new user instance
    user = User()
    user_data = request.json
    user.name = user_data.get('name')
    user.dni = user_data.get('dni')
    user.last_name = user_data.get('last_name')
    user.date_of_birth = user_data.get('date_of_birth')
    user.mail = user_data.get('mail')
    user.password = user_data.get('password')    
    user.phone = user_data.get('phone')
    user.team_id = 1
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
        'account_status': user.account_status
    }
    print(user_dict)
    return jsonify({'user': user_dict})

@blp.route('/<int:user_id>/update', methods=['GET', 'PATCH', 'PUT'])
def update_user(user_id):
    """
    Returns the user with the given id
    :param id: id of the user to be returned
    :param name: id of the user to be returned
    :param last_name: id of the user to be returned
    :param password: id of the user to be returned
    :return: user with the given id
    """
    from database import User
    from app import db_session
    # Get the user that is goig to be updated
    stmt = select(User).where(User.id == user_id)
    res = db_session.execute(statement=stmt)
    print(res)
    user = res.fetchall()
    if user != []:
        user = user[0][0]
        # Once we've got the user data, we can proceed to the update
        user_data = request.json
        user.name = user_data.get('name')
        user.dni = user_data.get('dni')
        user.last_name = user_data.get('last_name')
        user.date_of_birth = user_data.get('date_of_birth')
        user.mail = user_data.get('mail')
        user.password = user_data.get('password')    
        user.phone = user_data.get('phone')
        user.team_id = user_data.get('team_id')
        # We save the changes
        db_session.commit()
        user_dict = {
            'id': user.id,
            'name': user.name,
            'last_name': user.last_name,
            'password': user.password
        }
    else:
        user_dict = {}
    return jsonify(user_dict)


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
        'name': user.name,
        'last_name': user.last_name,
        'password': user.password
        }
        # Delete the user
        db_session.delete(user)
        db_session.commit()
    else:
        user_dict={}

    return jsonify(user_dict)
