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
        'name': user.name,
        'last_name': user.last_name,
        'password': user.password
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

@blp.route('/new/<string:name>', methods=['POST', 'GET'])
def insert_user(name):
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
    user = User(name=name, last_name="", password="")
    # Add the new user to the database
    db_session.add(user)
    db_session.commit()
    user_dict = {
        'id': user.id,
        'name': user.name,
        'last_name': user.last_name,
        'password': user.password
    }
    return jsonify(user_dict)

@blp.route('/<int:user_id>/update/<string:name>', methods=['GET', 'PATCH', 'PUT'])
def update_user(user_id, name):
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
    user = res.fetchall()[0][0]
    # Once we've got the user, we can proceed to the update
    user.name = name
    # user.last_name = data.last_name
    # user.password = data.password
    # We save the changes
    db_session.commit()
    user_dict = {
        'id': user.id,
        'name': user.name,
        'last_name': user.last_name,
        'password': user.password
    }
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
