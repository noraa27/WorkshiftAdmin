from flask import Blueprint, jsonify
from flask_jwt_extended import set_access_cookies, create_access_token
from flask_smorest import abort
from itsdangerous import SignatureExpired, BadSignature


# from models.user.user import User
# from models.user.user_schema import UserSchema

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


@blp.route('/<int:user_id>', methods=['GET'])
def get_user(user_id):
    """
    Returns the user with the given id
    :param user_id: id of the user to be returned
    :return: user with the given id
    """
    from models.user.user import User
    from models.user.user_schema import UserSchema
    from models.user.user import User
    user = User.query.get(user_id)
    if user is None:
        abort(404, message="User not found")
    return UserSchema().dump(user)