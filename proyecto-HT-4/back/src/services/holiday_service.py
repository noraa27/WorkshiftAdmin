from flask import Blueprint, jsonify, request

api_url = '/api' + '/holiday'
api_name = 'Holiday'
api_description = 'Holiday service'

blp = Blueprint(
    name=api_name,
    url_prefix=api_url,
    import_name=__name__,
)

# Example: http://127.0.0.1:5000/api/holiday/new/'23-01-2012'/'25-01-2013'
@blp.route('/new', methods=['GET', 'POST'])
def insert_holiday():
    """
    Adds a new holiday to the database
    :param name: name of the holiday to be inserted
    :return: created holiday
    """
    from database import Holiday
    from app import db_session
    # Create a new holiday instance
    holiday = Holiday()
    # Get the data to be inserted
    holiday_data = request.json
    # Asign the data
    holiday.start_date = holiday_data.get('start_date')
    holiday.end_date = holiday_data.get('end_date')
    # Add the new holiday to the database
    db_session.add(holiday)
    db_session.commit()
    holiday_dict = {
        'id': holiday.id,
        'user_id': holiday.user_id,
        'start_date': holiday.start_date,
        'end_date': holiday.end_date
    }
    return jsonify(holiday_dict)

@blp.route('/<int:holiday_id>', methods=['GET'])
def get_holiday(holiday_id):
    """
    Returns the holiday whose id corresponds to the one introduced 
    """
    from database import Holiday
    holiday = Holiday.get_holiday_by_id(holiday_id)
    if holiday != None: 
        holiday_dict = {
            'id': holiday.id,
            'user_id': holiday.user_id,
            'start_date': holiday.start_date,
            'end_date': holiday.end_date
        }
    else:
        holiday_dict = {}
    return jsonify(holiday_dict)


@blp.route('/all', methods=['GET'])
def all_holidays():
    """
    Returns all the holidays added to the database
    :return: all holidays registered in the database 
    """
    from database import Holiday
    holidays = Holiday.query.all()
    holidaysDict = []
    if holidays != []:
        for holiday in holidays:
            holiday_dict = {
            'id': holiday.id,
            'user_id': holiday.user_id,
            'start_date': holiday.start_date,
            'end_date': holiday.end_date
            }
            holidaysDict.append(holiday_dict)
    return holidaysDict

@blp.route('user/<int:user_id>/all', methods=['GET'])
def all_holidays_by_user_id(user_id):
    """
    Returns all the holidays for a specific user
    :param user_id: the ID of the user
    :return: all holidays registered in the database for the user
    """
    from database import Holiday
    holidays = Holiday.query.filter_by(user_id=user_id).all()  # Filtra por user_id
    holidaysDict = []

    # Solo agregamos al diccionario si hay resultados
    for holiday in holidays:
        holiday_dict = {
            'id': holiday.id,
            'user_id': holiday.user_id,
            'start_date': holiday.start_date,
            'end_date': holiday.end_date
        }
        holidaysDict.append(holiday_dict)

    return jsonify(holidaysDict)  # Retorna un JSON de la lista de diccionarios


@blp.route('/<int:holiday_id>/update', methods=['GET', 'PATCH', 'PUT'])
def update_holiday(holiday_id):
    """
    Updates the team with the given id
    :param id: id of the team to be updated
    :return: updated team
    """
    from database import Holiday
    from app import db_session
    # Get the team that is goig to be updated
    holiday = Holiday.get_holiday_by_id(holiday_id)
    holiday_data = request.json
    if holiday != None:
        # Once we've got the team, we can proceed to the update
        holiday.start_date = holiday_data.get('start_date')
        holiday.end_date = holiday_data.get('end_date')
        # We save the changes
        db_session.commit()
        holiday_dict = {
            'id': holiday.id,
            'start_date': holiday.start_date,
            'end_date': holiday.end_date
        }
    else:
        holiday_dict = {}
    return jsonify(holiday_dict)


@blp.route('/<int:holiday_id>/remove', methods=['GET', 'DELETE'])
def delete_holiday(holiday_id):
    """
    Returns the deleted holiday indentified by the given id
    :param id: id of the holiday to be deleted
    :return: deleted holiday identified by the given id
    """
    from database import Holiday
    from app import db_session
    # Get the holiday that is goig to be deleted
    holiday = Holiday.get_holiday_by_id(holiday_id)
    if holiday != None:           
        holiday_dict = {
        'id': holiday.id,
        'start_date': holiday.start_date,
        'end_date': holiday.end_date,
        }
        # Delete the holiday
        db_session.delete(holiday)
        db_session.commit()
    else:
        holiday_dict={}

    return jsonify(holiday_dict)
