from flask import jsonify
from flask_smorest import Blueprint

api_name = 'Health'
api_url = '/api' + '/health'
api_description = 'Health services'

blp = Blueprint(name=api_name, import_name=__name__, url_prefix=api_url, description=api_description)


@blp.route('/ping', methods=['GET'])
def ping():
    """
    Dummy method to ping the API
    :return: Pong response
    """
    return jsonify({'message': 'Pong'})
