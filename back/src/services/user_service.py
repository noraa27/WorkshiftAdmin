from flask import Blueprint, jsonify
from flask_jwt_extended import set_access_cookies, create_access_token
from flask_smorest import abort
from itsdangerous import SignatureExpired, BadSignature

api_url = '/api' + '/user'
api_name = 'User'
api_description = 'User service'

blp = Blueprint(
    name=api_name,
    url_prefix=api_url,
    import_name=__name__,
)


@blp.route('', methods=['GET'])
# @blp.response(200, UserSchema)
def all_users():
    """
    Returns all users in the database
    """

    return "<h1>Hello World</h1>"


@blp.route('/all', methods=['GET'])
def get_user():
    """
    Returns the user with the given id
    :param user_id: id of the user to be returned
    :return: user with the given id
    """
    from database import User
    users = User.query.all()
    return users

@blp.route('/new', methods=['POST'])
def insert_user(id, name, last_name, password):
    """
    Returns the user with the given id
    :param user_id: id of the user to be returned
    :return: user with the given id
    """
    from database import User
    user = User.insert().values(id=id, name=name, last_name=last_name, password=password)
    return user
