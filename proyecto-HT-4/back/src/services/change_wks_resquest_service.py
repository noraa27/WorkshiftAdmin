from datetime import datetime, timedelta
from flask import Blueprint, jsonify, request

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
    from database import ChangeWKSRequest, User, RequestStatus
    from app import db_session
    # Create a new user instance
    change_request = ChangeWKSRequest()
    # Get the data to be inserted
    change_request_data = request.json
    print(change_request_data)
    # Assign the data
    change_request.user_id = User.get_user_by_username(change_request_data.get('username')).id
    change_request.date = datetime.strptime(change_request_data.get('date'), "%Y-%m-%dT%H:%M:%S.%fZ")+timedelta(days=1)
    change_request.wks_id_old = change_request_data.get('wks_old')
    change_request.wks_id_new = change_request_data.get('wks_new')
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
def all_change_wks_requests_by_status():
    """
    Returns all the users added to the database
    :return: all activated users
    """
    from database import ChangeWKSRequest
    status = request.args.get('status')
    change_wks_requests = ChangeWKSRequest.get_all_change_wks_requests_by_status(status)
    change_wks_requests_dict = []
    if change_wks_requests:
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
            change_wks_requests_dict.append(change_wks_request_dict)
    return jsonify(change_wks_requests_dict)



@blp.route('/all-by-status-and-username', methods=['POST', 'GET'])
def all_change_wks_requests_by_status_and_username():
    """
    Returns all the users added to the database
    :return: all activated users
    """
    from database import ChangeWKSRequest, Workshift
    status = request.args.get('status')
    username = request.args.get('username')
    change_wks_requests = ChangeWKSRequest.get_all_wks_requests_by_status_and_username(status, username)
    change_wks_requests_dict = []
    print(change_wks_requests)
    if change_wks_requests:
        for change_wks in change_wks_requests:
            # x = datetime.strptime(str(user.date_of_birth)[:str(user.date_of_birth).find(' 00:00:00')],"%Y-%m-%d")
            date_string = (str(change_wks.date).split()[0])
            date = datetime.strptime(date_string, "%Y-%m-%d")
            # start_date = start_date.replace(hour=0, minute=0, second=0, microsecond=0)
            wks_old = Workshift.get_workshift_by_id(change_wks.wks_id_old).name
            wks_new = Workshift.get_workshift_by_id(change_wks.wks_id_new).name

            change_wks_request_dict = {
                'id': change_wks.id,
                'user_id': change_wks.user_id,
                'date': change_wks.date,
                'wks_old': wks_old,
                'wks_new': wks_new,
                'status': str(status)
            }
            change_wks_requests_dict.append(change_wks_request_dict)
            print(change_wks_request_dict)
    return jsonify(change_wks_requests_dict)

@blp.route('/all-by-username', methods=['POST', 'GET'])
def all_change_wks_requests_by_username():
    """
    Returns all the users added to the database
    :return: all activated users
    """
    from database import ChangeWKSRequest, Workshift
    username = request.args.get('username')
    print(username)
    change_wks_requests = ChangeWKSRequest.get_all_wks_requests_by_username(username)
    change_wks_requests_dict = []
    print(change_wks_requests)
    if change_wks_requests:
        for change_wks in change_wks_requests:
            # x = datetime.strptime(str(user.date_of_birth)[:str(user.date_of_birth).find(' 00:00:00')],"%Y-%m-%d")
            date_string = (str(change_wks.date).split()[0])
            date = datetime.strptime(date_string, "%Y-%m-%d")
            # start_date = start_date.replace(hour=0, minute=0, second=0, microsecond=0)
            wks_old = Workshift.get_workshift_by_id(change_wks.wks_id_old).name
            wks_new = Workshift.get_workshift_by_id(change_wks.wks_id_new).name

            change_wks_request_dict = {
                'id': change_wks.id,
                'user_id': change_wks.user_id,
                'date': change_wks.date,
                'wks_old': wks_old,
                'wks_new': wks_new,
                'status': change_wks.status.name
            }
            change_wks_requests_dict.append(change_wks_request_dict)
            print(change_wks_request_dict)
    return jsonify(change_wks_requests_dict)


@blp.route('/accept', methods=['POST', 'GET'])
def accept_change_wks_request():
    """
    Accepts a holiday request and returns the updated status
    :return: updated change wks request details
    """
    from database import ChangeWKSRequest, RequestStatus
    from app import db_session
    id = request.json.get('id')  # Get the request ID from the JSON payload
    change_wks = db_session.query(ChangeWKSRequest).with_for_update().filter_by(id=id).one_or_none()  # with_for_update() will lock the selected row for update to ensure no other transactions are modifying it simultaneously.
    print("HR before changes -> hr.id: " + str(change_wks.id) + ", hr.user_id: " + str(change_wks.user_id) +
          ", hr.date: " + str(change_wks.date) + ", hr.old_wks_id: " + str(change_wks.wks_id_old) +
          ", wk.new_wks_id: " + str(change_wks.wks_id_new) + " ,wks.status: " + str(change_wks.status))
    hr_dict = {}
    if change_wks:
        change_wks.status = RequestStatus.APPROVED  # Call accept to update the status
        db_session.flush()  # Force flush to push changes
        db_session.merge(change_wks)  # Ensure object is attached to the session
        db_session.commit()  # Commit the transaction

        hr_dict = {
            'id': id,
            'status': change_wks.status.name # Get the updated status
        }
        print(hr_dict)
    else:
        return jsonify({'error': 'Failed to update the status'}), 400
    return jsonify(hr_dict)


@blp.route('/reject', methods=['POST', 'GET'])
def reject_change_wks_request():
    """
    Accepts a holiday request and returns the updated status
    :return: updated change wks request details
    """
    from database import ChangeWKSRequest, RequestStatus
    from app import db_session
    id = request.json.get('id')  # Get the request ID from the JSON payload
    change_wks = db_session.query(ChangeWKSRequest).with_for_update().filter_by(id=id).one_or_none()  # with_for_update() will lock the selected row for update to ensure no other transactions are modifying it simultaneously.
    print("HR before changes -> hr.id: " + str(change_wks.id) + ", hr.user_id: " + str(change_wks.user_id) +
          ", hr.date: " + str(change_wks.date) + ", hr.old_wks_id: " + str(change_wks.wks_id_old) +
          ", wk.new_wks_id: " + str(change_wks.wks_id_new) + " ,wks.status: " + str(change_wks.status))
    hr_dict = {}
    if change_wks:
        change_wks.status = RequestStatus.REJECTED  # Call accept to update the status
        db_session.flush()  # Force flush to push changes
        db_session.merge(change_wks)  # Ensure object is attached to the session
        db_session.commit()  # Commit the transaction

        hr_dict = {
            'id': id,
            'status': change_wks.status.name # Get the updated status
        }
        print(hr_dict)
    else:
        return jsonify({'error': 'Failed to update the status'}), 400
    return jsonify(hr_dict)