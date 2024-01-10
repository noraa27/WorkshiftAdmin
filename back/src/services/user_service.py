import json
from flask import Blueprint, jsonify, request
from flask_jwt_extended import set_access_cookies, create_access_token
from flask_smorest import abort
from itsdangerous import SignatureExpired, BadSignature
from sqlalchemy import select

from database import UserSchema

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
    from main import db_session
    from sqlalchemy import select
    stmt = select(User).where(User.id == str(user_id))
    res = db_session.execute(statement=stmt)
    user = res.fetchall()[0][0]
    print (user)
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
    Returns the user with the given id
    :param user_id: id of the user to be returned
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

@blp.route('/new', methods=['GET', 'POST'])
def insert_user():
    """
    Returns the user with the given id
    :param id: id of the user to be returned
    :param name: id of the user to be returned
    :param last_name: id of the user to be returned
    :param password: id of the user to be returned
    :return: user with the given id
    """
    from database import User
    from main import db_session
    # Create a new user instance
    user = User(name="john", last_name="smith", password="password")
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
    from main import db_session
    # Get the user that is goig to be updated
    stmt = select(User).where(User.id == str(user_id))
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
