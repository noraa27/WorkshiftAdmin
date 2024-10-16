from datetime import datetime, timedelta
from flask import Blueprint, jsonify, request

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
    from database import HolidayRequest
    status = request.args.get('status')
    holiday_requests = HolidayRequest.get_all_holiday_requests_by_status(status)
    holiday_requests_dict = []
    if holiday_requests:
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
    from database import HolidayRequest
    status = request.args.get('status')
    username = request.args.get('username')
    holiday_requests = HolidayRequest.get_all_holiday_requests_by_status_and_username(status, username)
    holiday_requests_dict = []
    if holiday_requests:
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



@blp.route('/all-by-username', methods=['POST', 'GET'])
def all_holiday_requests_by_username():
    """
    Returns all the users added to the database
    :return: all activated users
    """
    from database import HolidayRequest
    username = request.args.get('username')
    holiday_requests = HolidayRequest.get_all_holiday_requests_username(username)
    holiday_requests_dict = []
    if holiday_requests:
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
                'status': hr.status.name
            }
            print(hr_dict)
            holiday_requests_dict.append(hr_dict)
    return jsonify(holiday_requests_dict)


@blp.route('/accept', methods=['POST', 'GET'])
def accept_holiday_request():
    """
    Accepts a holiday request and returns the updated status
    :return: updated holiday request details
    """
    from database import HolidayRequest, RequestStatus
    from app import db_session
    id = request.json.get('id')  # Get the request ID from the JSON payload
    hr = db_session.query(HolidayRequest).with_for_update().filter_by(id=id).one_or_none()  # with_for_update() will lock the selected row for update to ensure no other transactions are modifying it simultaneously.
    print("HR before changes -> hr.id: " + str(hr.id) + ", hr.user_id: " + str(hr.user_id) + ", hr.start_date: " + str(hr.start_date) + ", hr.end_date: " + str(hr.end_date) + ", hr.status: " + str(hr.status))
    hr_dict = {}
    if hr:
        hr.status = RequestStatus.APPROVED  # Call accept to update the status
        db_session.flush()  # Force flush to push changes
        db_session.merge(hr)  # Ensure object is attached to the session
        db_session.commit()  # Commit the transaction

        hr_dict = {
            'id': id,
            'status': hr.status.name # Get the updated status
        }
        print(hr_dict)
    else:
        return jsonify({'error': 'Failed to update the status'}), 400
    return jsonify(hr_dict)


@blp.route('/reject', methods=['POST', 'GET'])
def reject_holiday_request():
    """
    Accepts a holiday request and returns the updated status
    :return: updated holiday request details
    """
    from database import HolidayRequest, RequestStatus
    from app import db_session
    id = request.json.get('id')  # Get the request ID from the JSON payload
    hr = db_session.query(HolidayRequest).with_for_update().filter_by(id=id).one_or_none()  # with_for_update() will lock the selected row for update to ensure no other transactions are modifying it simultaneously.
    print("HR before changes -> hr.id: " + str(hr.id) + ", hr.user_id: " + str(hr.user_id) + ", hr.start_date: " + str(hr.start_date) + ", hr.end_date: " + str(hr.end_date) + ", hr.status: " + str(hr.status))
    hr_dict = {}
    if hr:
        hr.status = RequestStatus.REJECTED  # Call accept to update the status
        db_session.flush()  # Force flush to push changes
        db_session.merge(hr)  # Ensure object is attached to the session
        db_session.commit()  # Commit the transaction

        hr_dict = {
            'id': id,
            'status': hr.status.name # Get the updated status
        }
        print(hr_dict)
    else:
        return jsonify({'error': 'Failed to update the status'}), 400
    return jsonify(hr_dict)

