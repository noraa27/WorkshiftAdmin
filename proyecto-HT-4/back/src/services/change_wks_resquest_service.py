from datetime import datetime, timedelta
from sre_parse import TYPE_FLAGS
from flask import Blueprint, jsonify, request
from flask_jwt_extended import set_access_cookies, create_access_token
from flask_smorest import abort
from itsdangerous import SignatureExpired, BadSignature
from numpy import integer
from sqlalchemy import select
import jwt

api_url = '/api' + '/change_wks_request'
api_name = 'ChangeWKSRequest'
api_description = 'Change WKS Request service'

blp = Blueprint(
    name=api_name,
    url_prefix=api_url,
    import_name=__name__,
)


@blp.route('/new', methods=['POST', 'GET'])
def insert_change_wks_request():
    """
    Add a new change request to the application
    :return: inserts new change request
    """
    from database import ChangeWKSRequest, User, RequestStatus, Workshift
    from app import db_session
    # Create a new user instance
    change_request = ChangeWKSRequest()
    # Get the data to be inserted
    change_request_data = request.json
    #print(change_request_data)
    # Assign the data
    change_request.user_id = User.get_user_by_username(change_request_data.get('username')).id
    change_request.date = datetime.strptime(change_request_data.get('date'), "%Y-%m-%dT%H:%M:%S.%fZ")+timedelta(days=1)
    print(Workshift.get_by_name(change_request_data.get('wks_old')).id)
    print(Workshift.get_by_name(change_request_data.get('wks_new')).id)
    change_request.wks_old = Workshift.get_by_name(change_request_data.get('wks_old')).id
    change_request.wks_new = Workshift.get_by_name(change_request_data.get('wks_new')).id
    change_request.status = RequestStatus.PENDING

    db_session.add(change_request)
    db_session.commit()
    change_request_dict = {
        'id': change_request.id,
        'user_id': change_request.user_id,
        'date': change_request.date,
        'wks_old': change_request.wks_id_old,
        'wks_new': change_request.wks_id_new,
        'status': str(change_request.status)
    }

    return jsonify({'change_wks_request': change_request_dict})


@blp.route('/all-by-status', methods=['POST', 'GET'])
def all_holiday_requests_by_status():
    """
    Returns all the users added to the database
    :return: all activated users
    """
    from database import User, ChangeWKSRequest, AccountStatus
    from app import db_session
    status = request.args.get('status')
    change_wks_requests = ChangeWKSRequest.get_all_change_wks_requests_by_status(status)
    change_wks_requests_dict = []
    if change_wks_requests_dict != []:
        for change_wks in change_wks_requests:
            # x = datetime.strptime(str(user.date_of_birth)[:str(user.date_of_birth).find(' 00:00:00')],"%Y-%m-%d")
            date_string = (str(change_wks.date).split()[0])
            date = datetime.strptime(date_string, "%Y-%m-%d")
           # start_date = start_date.replace(hour=0, minute=0, second=0, microsecond=0)

            change_wks_request_dict = {
                'id': change_wks.id,
                'user_id': change_wks.user_id,
                'date': change_wks.date,
                'wks_id_old': change_wks.wks_id_old,
                'wks_id_new': change_wks.wks_id_new,
                'status': str(status)
            }
            print(change_wks_request_dict)
            change_wks_requests_dict.append(change_wks_request_dict)
    return jsonify(change_wks_requests_dict)



@blp.route('/all-by-status-and-username', methods=['POST', 'GET'])
def all_holiday_requests_by_status_and_username():
    """
    Returns all the users added to the database
    :return: all activated users
    """
    from database import User, ChangeWKSRequest, AccountStatus
    from app import db_session
    status = request.args.get('status')
    username = request.args.get('username')
    holiday_requests = ChangeWKSRequest.get_all_wks_requests_by_status_and_username(status, username)
    change_wks_requests_dict = []
    if change_wks_requests_dict != []:
        for change_wks in change_wks_requests:
            # x = datetime.strptime(str(user.date_of_birth)[:str(user.date_of_birth).find(' 00:00:00')],"%Y-%m-%d")
            date_string = (str(change_wks.date).split()[0])
            date = datetime.strptime(date_string, "%Y-%m-%d")
            # start_date = start_date.replace(hour=0, minute=0, second=0, microsecond=0)

            change_wks_request_dict = {
                'id': change_wks.id,
                'user_id': change_wks.user_id,
                'date': change_wks.date,
                'wks_id_old': change_wks.wks_id_old,
                'wks_id_new': change_wks.wks_id_new,
                'status': str(status)
            }
            print(change_wks_request_dict)
            change_wks_requests_dict.append(change_wks_request_dict)
    return jsonify(change_wks_requests_dict)