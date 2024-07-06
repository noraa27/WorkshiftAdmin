from datetime import datetime, timedelta
from sre_parse import TYPE_FLAGS
from flask import Blueprint, jsonify, request
from flask_jwt_extended import set_access_cookies, create_access_token
from flask_smorest import abort
from itsdangerous import SignatureExpired, BadSignature
from numpy import integer
from sqlalchemy import select
import jwt

api_url = '/api' + '/holiday_request'
api_name = 'HolidayRequest'
api_description = 'Holiday Request service'

blp = Blueprint(
    name=api_name,
    url_prefix=api_url,
    import_name=__name__,
)


@blp.route('/new', methods=['POST', 'GET'])
def insert_holiday_request():
    """
    Add a new holiday request to the application
    :return: inserts a new holiday request
    """
    from database import HolidayRequest, User, RequestStatus
    from app import db_session
    # Create a new user instance
    hr = HolidayRequest()
    # Get the data to be inserted
    holiday_request_data = request.json
    print(holiday_request_data)
    # Assign the data
    hr.user_id = User.get_user_by_username(holiday_request_data.get('username')).id
    #print(User.get_user_by_username(holiday_request_data.get('username')))
    print(User.get_user_by_username(holiday_request_data.get('username')).id)
    hr.start_date = datetime.strptime(holiday_request_data.get('start_date'), "%Y-%m-%dT%H:%M:%S.%fZ")+timedelta(days=1),
    hr.end_date = datetime.strptime(holiday_request_data.get('end_date'), "%Y-%m-%dT%H:%M:%S.%fZ")+timedelta(days=1),
    hr.status = RequestStatus.PENDING

    db_session.add(hr)
    db_session.commit()
    hr_dict = {
        'id': hr.id,
        'user_id': hr.user_id,
        'start_date': hr.start_date,
        'end_date': hr.end_date,
        'status': str(hr.status)
    }
    return jsonify({'holiday_request': hr_dict})


@blp.route('/all-by-status', methods=['POST', 'GET'])
def all_holiday_requests_by_status():
    """
    Returns all the users added to the database
    :return: all activated users
    """
    from database import User, HolidayRequest, AccountStatus
    from app import db_session
    status = request.args.get('status')
    holiday_requests = HolidayRequest.get_all_holiday_requests_by_status(status)
    holiday_requests_dict = []
    if holiday_requests != []:
        for hr in holiday_requests:
            # x = datetime.strptime(str(user.date_of_birth)[:str(user.date_of_birth).find(' 00:00:00')],"%Y-%m-%d")
            start_date_string = (str(hr.start_date).split()[0])
            start_date = datetime.strptime(start_date_string, "%Y-%m-%d")
            start_date = start_date.replace(hour=0, minute=0, second=0, microsecond=0)

            end_date_string = (str(hr.end_date).split()[0])
            end_date = datetime.strptime(end_date_string, "%Y-%m-%d")
            end_date = end_date.replace(hour=0, minute=0, second=0, microsecond=0)
            hr_dict = {
                'id': hr.id,
                'user_id': hr.user_id,
                'start_time': start_date,
                'end_time': end_date,
                'status': str(status)
            }
            print(hr_dict)
            holiday_requests_dict.append(hr_dict)
    return jsonify(holiday_requests_dict)



@blp.route('/all-by-status-and-username', methods=['POST', 'GET'])
def all_holiday_requests_by_status_and_username():
    """
    Returns all the users added to the database
    :return: all activated users
    """
    from database import User, HolidayRequest, AccountStatus
    from app import db_session
    status = request.args.get('status')
    username = request.args.get('username')
    holiday_requests = HolidayRequest.get_all_holiday_requests_by_status_and_username(status, username)
    holiday_requests_dict = []
    if holiday_requests != []:
        for hr in holiday_requests:
            # x = datetime.strptime(str(user.date_of_birth)[:str(user.date_of_birth).find(' 00:00:00')],"%Y-%m-%d")
            start_date_string = (str(hr.start_date).split()[0])
            start_date = datetime.strptime(start_date_string, "%Y-%m-%d")
            start_date = start_date.replace(hour=0, minute=0, second=0, microsecond=0)

            end_date_string = (str(hr.end_date).split()[0])
            end_date = datetime.strptime(end_date_string, "%Y-%m-%d")
            end_date = end_date.replace(hour=0, minute=0, second=0, microsecond=0)
            hr_dict = {
                'id': hr.id,
                'user_id': hr.user_id,
                'start_time': start_date,
                'end_time': end_date,
                'status': str(status)
            }
            print(hr_dict)
            holiday_requests_dict.append(hr_dict)
    return jsonify(holiday_requests_dict)