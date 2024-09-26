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
    wks = Workshift.get_workshift_by_id(wks_id)
    user = User.get_user_by_id(user_id)
    wks.user_id = user_id
    user_wks_association_dict = {}
    if(user and wks):
        user_wks_association_new = UserWorkshift()
        user_wks_association_new.user_id = user_id
        user_wks_association_new.wks_id = wks_id
        user_wks_association_new.date = date
        user_wks_association_dict = {
            'user_id': wks.name,
            'wks_id': wks_id,
            'date': str(date)
        }
        db_session.commit()

    return jsonify(user_wks_association_dict)


