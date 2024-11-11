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
    from database import ChangeWKSRequest, User, RequestStatus, UserWorkshift
    from app import db_session
    from datetime import datetime, timedelta

    # Create a new change request instance
    change_request = ChangeWKSRequest()

    # Get the data to be inserted
    change_request_data = request.json
    print(change_request_data)

    # Extract the user_id from username
    user = User.get_user_by_username(change_request_data.get('username'))
    if not user:
        return jsonify({'error': 'User not found'}), 404

    # Get the date and add the timedelta
    change_request_date = datetime.strptime(change_request_data.get('date'), "%Y-%m-%dT%H:%M:%S.%fZ") + timedelta(days=1)

    # Check if there is already a user workshift on the requested date
    existing_shift = db_session.query(UserWorkshift).filter(
        UserWorkshift.user_id == user.id,
        UserWorkshift.date == change_request_date.date(),  # Checking for the exact date (not time)
        UserWorkshift.wks_id == change_request_data.get('wks_old')
    ).first()

    print("fecha solicitada: ", change_request_date.date())
    if existing_shift:
        print("El turno existe en la fecha solicitada.")
    else:
        print("No existe un turno asignado en la fecha solicitada.")

    # Validación adicional para asegurarse de que el ID del turno antiguo es diferente al nuevo
    if change_request_data.get('wks_old') == change_request_data.get('wks_new'):
        return jsonify({'error': 'The old workshift ID cannot be the same as the new workshift ID'}), 400

    # If a shift exists and the shift IDs are different, proceed with the change request insertion
    if existing_shift and change_request_data.get('wks_old') != change_request_data.get('wks_new'):
        # Assign the data for the change request
        change_request.user_id = user.id
        change_request.date = change_request_date
        change_request.wks_id_old = change_request_data.get('wks_old')
        change_request.wks_id_new = change_request_data.get('wks_new')
        change_request.status = RequestStatus.PENDING

        # Add to the session and commit the transaction
        db_session.add(change_request)
        db_session.commit()

        # Prepare the response data
        change_request_dict = {
            'id': change_request.id,
            'user_id': change_request.user_id,
            'date': change_request.date,
            'wks_old': change_request.wks_id_old,
            'wks_new': change_request.wks_id_new,
            'status': str(change_request.status)
        }

        # Return the change request as JSON response
        return jsonify({'change_wks_request': change_request_dict})

    # If no shift exists or if the workshift IDs are the same, return an error
    return jsonify({'error': 'There is no work shift on the requested date, or the workshift IDs are the same'}), 400


@blp.route('/all-by-username', methods=['GET'])
def get_workshift_requests():
    """
    Obtiene las solicitudes de cambio de turno de acuerdo al rol del usuario (manager o trabajador).
    """
    from database import ChangeWKSRequest, User, Team, Workshift, UserRole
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

        # Filtrar solicitudes de cambio de turno de los usuarios subordinados
        workshift_requests = ChangeWKSRequest.query.filter(ChangeWKSRequest.user_id.in_(subordinate_user_ids)).all()

        # Comprobación: imprimir las solicitudes obtenidas
        print("Solicitudes obtenidas para los subordinados:", workshift_requests)
    else:
        # Si es trabajador, obtener solo sus propias solicitudes
        workshift_requests = ChangeWKSRequest.query.filter_by(user_id=user.id).all()

    # Convertir los resultados en un formato JSON, incluyendo el formato específico para los campos
    requests_list = []
    for change_wks in workshift_requests:
        # Obtener los nombres de los turnos antiguos y nuevos
        wks_old = Workshift.get_workshift_by_id(change_wks.wks_id_old).name
        wks_new = Workshift.get_workshift_by_id(change_wks.wks_id_new).name

        # Crear el diccionario de la solicitud con los valores requeridos
        change_wks_request_dict = {
            'id': change_wks.id,
            'user_id': change_wks.user_id,
            'date': change_wks.date.strftime('%Y-%m-%d'),  # Formateo de fecha
            'wks_old': wks_old,
            'wks_new': wks_new,
            'status': change_wks.status.name  # Convertir Enum a nombre
        }
        requests_list.append(change_wks_request_dict)

    # Retornar la lista de solicitudes en formato JSON
    return jsonify(requests_list), 200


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
    Accepts a change workshift request and returns the updated status
    :return: updated change workshift request details
    """
    from database import ChangeWKSRequest, RequestStatus, UserWorkshift, Workshift
    from app import db_session
    id = request.json.get('id')  # Get the request ID from the JSON payload

    # Get the change workshift request object from the database
    change_wks = db_session.query(ChangeWKSRequest).with_for_update().filter_by(id=id).one_or_none()

    if change_wks:
        print("Before changes -> change_wks.id: " + str(change_wks.id) +
              ", user_id: " + str(change_wks.user_id) + ", date: " + str(change_wks.date) +
              ", old_wks_id: " + str(change_wks.wks_id_old) + ", new_wks_id: " +
              str(change_wks.wks_id_new) + " ,status: " + str(change_wks.status))

        hr_dict = {}

        # Step 1: Update the status of the change workshift request to APPROVED
        change_wks.status = RequestStatus.APPROVED
        db_session.flush()  # Force flush to push changes
        db_session.merge(change_wks)  # Ensure object is attached to the session

        # Step 2: Delete the old UserWorkshift entry
        # Adjust the date comparison to ignore time part by truncating the time
        date_only = change_wks.date.date()  # Only use the date part (no time)

        user_workshift_to_delete = db_session.query(UserWorkshift).filter(
            UserWorkshift.user_id == change_wks.user_id,
            UserWorkshift.date == date_only,  # Compare only the date part (ignores time)
            UserWorkshift.wks_id == change_wks.wks_id_old  # Check for the old workshift ID
        ).one_or_none()  # Use one_or_none to check if the record exists

        if user_workshift_to_delete:
            print(f"Deleting old UserWorkshift: {user_workshift_to_delete}")
            db_session.delete(user_workshift_to_delete)  # Delete the old workshift entry
        else:
            print("No old UserWorkshift found to delete.")

        # Step 3: Add the new UserWorkshift with the new workshift ID
        new_workshift = Workshift.get_workshift_by_id(change_wks.wks_id_new)  # Assuming `Workshift` has a method to get workshift by ID
        if new_workshift:
            new_user_workshift = UserWorkshift()
            new_user_workshift.user_id = change_wks.user_id
            new_user_workshift.date = change_wks.date  # Assuming this is a datetime object, keep it as is
            new_user_workshift.wks_id = change_wks.wks_id_new

            db_session.add(new_user_workshift)
            print(f"Added new UserWorkshift: {new_user_workshift}")

        # Step 4: Commit the changes for the ChangeWKSRequest and the UserWorkshift changes
        db_session.commit()  # Commit the transaction for both workshift changes and request update

        # Step 5: Return the updated change workshift request details
        hr_dict = {
            'id': id,
            'status': change_wks.status.name  # Get the updated status of the change request
        }
        print("Change Workshift Request Updated: ", hr_dict)

        return jsonify(hr_dict)
    else:
        return jsonify({'error': 'Failed to update the status'}), 400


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