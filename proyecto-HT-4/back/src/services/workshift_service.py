from datetime import datetime, timedelta
import logging
from flask import Blueprint, jsonify, request

api_url = '/api' + '/workshift'
api_name = 'Workshift'
api_description = 'Workshift service'

blp = Blueprint(
    name=api_name,
    url_prefix=api_url,
    import_name=__name__,
)

@blp.route('/new', methods=['GET', 'POST'])
def insert_wks():
    """
    Adds a new workshift to the database
    :param name: name of the workshift to be inserted
    :return: created workshift
    """
    from database import Workshift
    from app import db_session
    # Create a new workshift instance
    wks = Workshift()
    # Get the data to be inserted
    wks_data = request.json
    # Asign the data
    wks.name = wks_data.get('name')
    wks.starting_hour = wks_data.get('startingHour')
    wks.ending_hour = wks_data.get('endingHour')
    # Add the new workshift to the database
    db_session.add(wks)
    db_session.commit()
    wks_dict = {
        'id': wks.id,
        'name': wks.name,
        'starting_hour': str(wks.starting_hour.strftime('%H:%M')),
        'ending_hour': str(wks.ending_hour.strftime('%H:%M'))
    }
    return jsonify(wks_dict)


@blp.route('/<int:wks_id>', methods=['GET'])
def get_wks(wks_id):
    """
    Returns the workshift whose id corresponds to the one introduced 
    """
    from database import Workshift
    wks = Workshift.get_workshift_by_id(wks_id)
    if wks != []: 
        wks_dict = {
            'id': wks.id,
            'name': wks.name,
            'starting_hour': str(wks.starting_hour.strftime('%H:%M')),
            'ending_hour': str(wks.ending_hour.strftime('%H:%M'))
        }
    else:
        wks_dict = {}
    return jsonify(wks_dict)


@blp.route('/all', methods=['GET'])
def all_workshifts():
    """
    Returns all the workshifts added to the database
    :return: all workshifts registered in the database 
    """
    from database import Workshift
    workshifts = Workshift.query.all()
    wksDict = []
    if workshifts != []:
        for wks in workshifts:
            wks_dict = {
            'id': wks.id,
            'name': wks.name,
            'starting_hour': str(wks.starting_hour.strftime('%H:%M')),
            'ending_hour': str(wks.ending_hour.strftime('%H:%M'))
            }
            wksDict.append(wks_dict)
    return wksDict

@blp.route('/user/<int:user_id>/all', methods=['GET'])
def all_user_workshifts(user_id):
    """
    Returns all the workshifts for a specific user from the database
    :param user_id: ID of the user to get workshifts for
    :return: all workshifts associated with the user in the database
    """
    from database import UserWorkshift  # Asegúrate de importar la clase correcta

    # Filtra los turnos de trabajo por el user_id
    workshifts = UserWorkshift.query.filter_by(user_id=user_id).all()  # Cambié 'Workshift' por 'UserWorkshift'
    wksDict = []

    # Si se encuentran turnos, prepara el resultado
    if workshifts:
        for wks in workshifts:
            wks_dict = {
                'user_id': wks.user_id,
                'wks_id': wks.wks_id,
                'date': wks.date.strftime('%Y-%m-%dT%H:%M')
            }
            wksDict.append(wks_dict)

    return wksDict

@blp.route('/<int:wks_id>/update', methods=['GET', 'PATCH', 'PUT'])
def update_wks(wks_id):
    """
    Uodates the workshift with the given id
    :param id: id of the workshift to be updated
    :return: updated workshift
    """
    from database import Workshift
    from app import db_session
    # Get the team that is goig to be updated
    wks = Workshift.get_workshift_by_id(wks_id)
    if wks:
        wks_data = request.json 
        # Once we've got the team, we can proceed to the update
        wks.name = wks_data.get('name')
        wks.starting_hour = wks_data.get('startingHour')
        wks.ending_hour = wks_data.get('endingHour')
        # We save the changes
        db_session.commit()
        wks_dict = {
            'id': wks.id,
            'name': wks.name,
            'starting_hour': str(wks.starting_hour.strftime('%H:%M')),
            'ending_hour': str(wks.ending_hour.strftime('%H:%M'))
        }
    else:
        wks_dict = {}
    return jsonify(wks_dict)


@blp.route('/<int:wks_id>/remove', methods=['GET', 'DELETE'])
def delete_wks(wks_id):
    """
    Returns the deleted workshift indentified by the given id
    :param id: id of the workshift to be deleted
    :return: deleted workshift identified by the given id
    """
    from database import Workshift
    from app import db_session
    # Get the user that is goig to be deleted
    wks = Workshift.get_workshift_by_id(wks_id)
    if wks != None:           
        wks_dict = {
        'id': wks.id,
        'name': wks.name,
        'starting_hour': str(wks.starting_hour.strftime('%H:%M')),
        'ending_hour': str(wks.ending_hour.strftime('%H:%M'))
        }
        # Delete the user
        db_session.delete(wks)
        db_session.commit()
    else:
        wks_dict={}

    return jsonify(wks_dict)


@blp.route('/add_wks_to_user', methods=['GET', 'POST', 'PATCH', 'PUT'])
def add_wks_to_user():
    """
    Adds a new workshift to the database
    :param name: name of the workshift to be inserted
    :return: created workshift
    """
    from database import Workshift, User, UserWorkshift
    from app import db_session
    #Get the data to be inserted
    data = request.json
    print("DATOS        ")
    print(data)
    wks_id = data.get('wksID')
    user_id = data.get('userID')
    date = data.get('date')
    logging.debug(f"Received start_date: {date}")
    wks = Workshift.get_workshift_by_id(wks_id)
    user = User.get_user_by_id(user_id)
    wks.user_id = user_id
    user_wks_association_dict = {}
    if(user and wks):
        user_wks_association_new = UserWorkshift()
        user_wks_association_new.user_id = user_id
        # Parse the string to a datetime object
        # Convierte la cadena ISO 8601 a un objeto datetime
        dt_object = datetime.fromisoformat(date.replace("Z", "+00:00"))
        # Extrae solo la parte de la fecha en formato YYYY-MM-DD
        mysql_date = dt_object.date().strftime('%Y-%m-%d')
        user_wks_association_new.wks_id = wks_id
        user_wks_association_new.date = mysql_date
        user_wks_association_dict = {
            'user_id': wks.name,
            'wks_id': wks_id,
            'date': str(mysql_date)
        }
        db_session.add(user_wks_association_new)
        db_session.commit()

    return jsonify(user_wks_association_dict)

@blp.route('/<int:wks_id>/<int:user_id>/<string:date>', methods=['GET'])
def get_wks_user(wks_id):
    """
    Returns the workshift whose id corresponds to the one introduced
    """
    from database import Workshift
    wks = Workshift.get_workshift_by_id(wks_id)
    if wks != []:
        wks_dict = {
            'id': wks.id,
            'name': wks.name,
            'starting_hour': str(wks.starting_hour.strftime('%H:%M')),
            'ending_hour': str(wks.ending_hour.strftime('%H:%M'))
        }
    else:
        wks_dict = {}
    return jsonify(wks_dict)


@blp.route('/delete_wks_to_user', methods=['DELETE'])
def delete_wks_to_user():
    """
    Deletes a workshift assigned to a user in the database
    :param wksID: workshift ID
    :param userID: user ID
    :param date: date of the workshift assignment
    :return: confirmation message
    """
    from database import Workshift, User, UserWorkshift
    from app import db_session
    from datetime import datetime

    # Get the data to be used
    data = request.json
    print("DATOS        ")
    print(data)

    wks_id = data.get('wksID')
    user_id = data.get('userID')
    date = data.get('date')

    # Find the workshift and user
    wks = Workshift.get_workshift_by_id(wks_id)
    user = User.get_user_by_id(user_id)

    if user and wks:
        # Find the specific UserWorkshift entry
        dt_object = datetime.fromisoformat(date.replace("Z", "+00:00"))
        mysql_date = dt_object.date().strftime('%Y-%m-%d')

        # Asegúrate de que el formato de la fecha es el correcto
        dt_object = datetime.strptime(date, '%Y-%m-%d')  # Parse date as 'YYYY-MM-DD'
        mysql_date = dt_object.date().strftime('%Y-%m-%d')  # Format as 'YYYY-MM-DD'

        # Find the UserWorkshift object to delete
        user_wks_association = UserWorkshift.query.filter_by(user_id=user_id, wks_id=wks_id, date=date).first()
        print(user_wks_association)
        if user_wks_association:
            # If the association is found, delete it
            # Si el objeto no está asociado con la sesión actual, se usa merge
            user_wks_association = db_session.merge(user_wks_association)
            db_session.delete(user_wks_association)
            db_session.commit()
            return jsonify({"message": "Workshift removed from user successfully."}), 200
        else:
            return jsonify({"message": "No association found to delete."}), 404
    else:
        return jsonify({"message": "Workshift or User not found."}), 404



@blp.route('/add_wks_to_user_on_period', methods=['GET', 'POST', 'PATCH', 'PUT'])
def add_wks_to_user_on_period():
    """
    Adds a new workshift to the database
    :param name: name of the workshift to be inserted
    :return: created workshift
    """
    from database import Workshift, User, UserWorkshift
    from app import db_session
    #Get the data to be inserted
    data = request.json
    #print("DATOS        ")
    #print(data)
    wks_id = data.get('wksID')
    user_id = data.get('userID')
    start_date = data.get('start_date')
    end_date = data.get('end_date')
    wks = Workshift.get_workshift_by_id(wks_id)
    user = User.get_user_by_id(user_id)
    wks.user_id = user_id
    user_wks_association_dict = {}
    if(user and wks):
        dates = get_date_range(start_date, end_date)
        for date in dates:
            add_wks_to_user_2(wks_id, user_id, date)
    return jsonify(user_wks_association_dict)


def get_date_range(start_date_str, end_date_str):
    # Parse the input date strings into datetime objects
    start_date = datetime.fromisoformat(start_date_str.replace("Z", "+00:00"))
    end_date = datetime.fromisoformat(end_date_str.replace("Z", "+00:00"))

    # Ensure start_date is less than or equal to end_date
    if start_date > end_date:
        return {"error": "The start date must be before or equal to the end date."}, 400

    # Generate the list of dates
    date_list = []
    current_date = start_date

    while current_date <= end_date:
        date_list.append(current_date.date())  # Append the date part only
        current_date += timedelta(days=1)  # Move to the next day

    return date_list  # Return the list of dates


def add_wks_to_user_2(wks_id, user_id, date):
    """
    Adds a new workshift to the database
    :param name: name of the workshift to be inserted
    :return: created workshift
    """
    from database import Workshift, User, UserWorkshift
    from app import db_session
    #Get the data to be inserted
    wks = Workshift.get_workshift_by_id(wks_id)
    user = User.get_user_by_id(user_id)
    wks.user_id = user_id
    user_wks_association_dict = {}
    if(user and wks):
        user_wks_association_new = UserWorkshift()
        user_wks_association_new.user_id = user_id
        print(date)
        user_wks_association_new.wks_id = wks_id
        user_wks_association_new.date = date + timedelta(days=1)
        user_wks_association_dict = {
            'user_id': wks.name,
            'wks_id': wks_id,
            'date': str(date)
        }
        db_session.add(user_wks_association_new)
        db_session.commit()
