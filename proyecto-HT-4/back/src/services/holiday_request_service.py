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
    from database import HolidayRequest, User, RequestStatus
    from app import  db_session
    """
    Add a new holiday request to the application.
    :return: Inserts a new holiday request if no conflict exists.
    """
    # Create a new HolidayRequest instance
    hr = HolidayRequest()

    # Get the incoming JSON data
    holiday_request_data = request.json
    print(holiday_request_data)

    # Get the user ID based on the username
    user = User.get_user_by_username(holiday_request_data.get('username'))

    if not user:
        return jsonify({'message': 'User not found'}), 404

    hr.user_id = user.id

    # Convert start and end dates to datetime objects
    start_date = datetime.strptime(holiday_request_data.get('start_date'), "%Y-%m-%dT%H:%M:%S.%fZ") + timedelta(days=1)
    end_date = datetime.strptime(holiday_request_data.get('end_date'), "%Y-%m-%dT%H:%M:%S.%fZ") + timedelta(days=1)

    # Check if there are existing holiday requests that overlap with the new dates
    overlapping_requests = db_session.query(HolidayRequest).filter(
        HolidayRequest.user_id == user.id,
        HolidayRequest.status == RequestStatus.PENDING,
        (HolidayRequest.start_date <= end_date) & (HolidayRequest.end_date >= start_date)
    ).all()

    if overlapping_requests:
        return jsonify({'message': 'There is already a pending holiday request during the selected dates'}), 400

    # If no overlap, assign the dates to the new holiday request
    hr.start_date = start_date
    hr.end_date = end_date
    hr.status = RequestStatus.PENDING

    # Add the holiday request to the database and commit
    db_session.add(hr)
    db_session.commit()

    # Return the created holiday request as a response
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
    from database import HolidayRequest, RequestStatus, Holiday, UserWorkshift, ChangeWKSRequest
    from app import db_session
    id = request.json.get('id')  # Get the request ID from the JSON payload
    hr = db_session.query(HolidayRequest).with_for_update().filter_by(id=id).one_or_none()  # Lock the selected row for update
    print("HR before changes -> hr.id: " + str(hr.id) + ", hr.user_id: " + str(hr.user_id) + ", hr.start_date: " + str(hr.start_date) + ", hr.end_date: " + str(hr.end_date) + ", hr.status: " + str(hr.status))
    hr_dict = {}

    if hr:
        # Update the status of the holiday request to APPROVED
        hr.status = RequestStatus.APPROVED
        db_session.flush()  # Force flush to push changes
        db_session.merge(hr)  # Ensure object is attached to the session

        # Eliminate existing workshifts within the requested holiday dates
        db_session.query(UserWorkshift).filter(
            UserWorkshift.user_id == hr.user_id,
            UserWorkshift.date >= hr.start_date.date(),
            UserWorkshift.date <= hr.end_date.date()
        ).delete(synchronize_session='fetch')  # Delete all workshifts for the user within the holiday date range

        # Eliminate existing change workshift requests within the requested holiday dates
        db_session.query(ChangeWKSRequest).filter(
            ChangeWKSRequest.user_id == hr.user_id,
            ChangeWKSRequest.date >= hr.start_date.date(),
            ChangeWKSRequest.date <= hr.end_date.date()
        ).delete(synchronize_session='fetch')  # Delete all change workshift requests for the user within the holiday date range

        # Create a new holiday entry
        new_holiday = Holiday()
        new_holiday.user_id = hr.user_id
        new_holiday.start_date = hr.start_date
        new_holiday.end_date = hr.end_date

        new_holiday.end_date = hr.end_date + timedelta(days=1)

        db_session.add(new_holiday)
        db_session.commit()  # Commit the transaction

        hr_dict = {
            'id': id,
            'status': hr.status.name  # Get the updated status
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

@blp.route('/all-holidays-by-username', methods=['GET'])
def get_holiday_requests():
    """
    Obtiene las solicitudes de vacaciones de acuerdo al rol del usuario (manager o trabajador).
    """
    from database import HolidayRequest, User, Team, UserRole
    username = request.args.get('username')

    # Obtener el usuario logueado
    user = User.query.filter_by(username=username).first()

    if not user:
        return jsonify({"message": "User not found"}), 404

    # Consultar las solicitudes dependiendo de si es manager o no
    if user.role == UserRole.MANAGER:
        # Obtener los equipos que el usuario gestiona
        teams_managed = Team.query.filter_by(manager_id=user.id).all()
        team_ids = [team.id for team in teams_managed]

        # Obtener los IDs de los usuarios pertenecientes a los equipos que gestiona
        subordinate_users = User.get_managed_users(username=username)  # Asegúrate de que devuelve una lista de objetos User
        subordinate_user_ids = [subordinate.id for subordinate in subordinate_users]

        # Comprobación: imprimir los IDs de los subordinados
        print("IDs de los usuarios subordinados:", subordinate_user_ids)

        # Si no hay subordinados, devolver una respuesta vacía
        if not subordinate_user_ids:
            return jsonify({"message": "No subordinates found for this manager."}), 404

        # Filtrar solicitudes de vacaciones de los usuarios subordinados
        holiday_requests = HolidayRequest.query.filter(HolidayRequest.user_id.in_(subordinate_user_ids)).all()

        # Comprobación: imprimir las solicitudes obtenidas
        print("Solicitudes de vacaciones obtenidas para los subordinados:", holiday_requests)
    else:
        # Si es trabajador, obtener solo sus propias solicitudes
        holiday_requests = HolidayRequest.query.filter_by(user_id=user.id).all()

    # Convertir los resultados en un formato JSON, incluyendo el formato específico para los campos
    requests_list = []
    for holiday_request in holiday_requests:
        # Obtener las fechas de inicio y fin de las vacaciones
        start_date = holiday_request.start_date.strftime('%Y-%m-%d')  # Formateo de fecha
        end_date = holiday_request.end_date.strftime('%Y-%m-%d')  # Formateo de fecha

        # Crear el diccionario de la solicitud con los valores requeridos
        holiday_request_dict = {
            'id': holiday_request.id,
            'user_id': holiday_request.user_id,
            'start_date': start_date,
            'end_date': end_date,
            'status': holiday_request.status.name  # Convertir Enum a nombre
        }
        requests_list.append(holiday_request_dict)

    # Retornar la lista de solicitudes en formato JSON
    return jsonify(requests_list), 200
