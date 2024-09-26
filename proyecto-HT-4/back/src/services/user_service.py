from datetime import datetime, timedelta
from flask import Blueprint, jsonify, request, Response

api_url = '/api' + '/user'
api_name = 'User'
api_description = 'User service'

blp = Blueprint(
    name=api_name,
    url_prefix=api_url,
    import_name=__name__,
)

@blp.route('/new', methods=['POST', 'GET'])
def insert_user():
    """
    Add a new user to the application
    :return: inserts user
    """
    from database import User, AccountStatus, UserRole
    from app import db_session
    # Create a new user instance
    user = User()
    # Get the data to be inserted
    user_data = request.json
    # Asign the data
    user.name = user_data.get('name')
    user.last_name = user_data.get('lastName')
    user.username = user_data.get('username')
    user.mail = user_data.get('mail')
    user.password = user_data.get('password')
    user.dni = user_data.get('dni')
    user.date_of_birth = datetime.strptime(user_data.get('dateOfBirth'), "%Y-%m-%dT%H:%M:%S.%fZ")+timedelta(days=1),
    user.phone = user_data.get('phone')
    user.account_status = AccountStatus.ACTIVATED
    user.role = UserRole.REGULAR_WORKER
    #Get the team
    # = Team.get_team_by_id(id=1)
    #if team:
    #    user.teams.append(team)
    # Add the new user to the database
    db_session.add(user)
    db_session.commit()
    user_dict = {
        'id': user.id,
        'dni': user.dni,
        'name': user.name,
        'last_name': user.last_name,
        'username': user.username,
        'date_of_birth': str(user.date_of_birth),
        'mail': user.mail,
        'password': user.password,
        'phone': user.phone,
        #'teams': User.get_teams(user.id),
        'status': str(user.account_status),
        'role': str(user.role)
    }
    print(user_dict)
    return jsonify({'user': user_dict})


@blp.route('', methods=['GET', 'POST', 'PUT'])
def get_user_by_username():
    """
    Returns all users in the database
    """
    from database import User
    data = request.json
    name = data.get('username')
    user = User.get_user_by_username(name)
    if user != None:      
        user_dict = {
            'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'last_name': user.last_name,
            'username': user.username,
            'date_of_birth': str(user.date_of_birth)[:str(user.date_of_birth).find(' ')],
            'mail': user.mail,
            'phone': user.phone,
            'teams': User.get_teams(user.id),
            'password': user.password,
            'role': str(user.role),
            'status': str(user.account_status)
        }
    else: 
        user_dict = {}
    return jsonify(user_dict)


@blp.route('/<int:user_id>', methods=['GET'])
def get_user(user_id):
    """
    Returns all users in the database
    """
    from database import User
    user = User.get_user_by_id(user_id)
    if user != None:      
        user_dict = {
            'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'lastName': user.last_name,
            'username': user.username,
            'dateOfBirth': str(user.date_of_birth)[:str(user.date_of_birth).find(' ')],
            'mail': user.mail,
            'phone': user.phone,
            'teams': User.get_teams(user.id),
            'password': user.password
        }
    else: 
        user_dict = {}
    return jsonify(user_dict)


@blp.route('/<int:user_id>', methods=['GET'])
def get_user_ss(user_id):
    """
    Returns all users in the database
    """
    from database import User
    user = User.get_managed_users(user_id)
    if user != None:
        user_dict = {
            'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'lastName': user.last_name,
            'username': user.username,
            'dateOfBirth': str(user.date_of_birth)[:str(user.date_of_birth).find(' ')],
            'mail': user.mail,
            'phone': user.phone,
            'teams': User.get_teams(user.id),
            'password': user.password
        }
    else:
        user_dict = {}
    return jsonify(user_dict)


@blp.route('/all-activated', methods=['GET'])
def all_users_activated():
    """
    Returns all the users added to the database
    :return: all activated users
    """
    from database import User
    users = User.get_all_users_activated()
    usersDict = []
    if users != []:        
        for user in users:
            print(user)
            # x = datetime.strptime(str(user.date_of_birth)[:str(user.date_of_birth).find(' 00:00:00')],"%Y-%m-%d")
            date_string = (str(user.date_of_birth))
            try:
                # Try parsing with the expected format
                date_obj = datetime.strptime(date_string, "%Y-%m-%d %H:%M:%S")
            except ValueError:
                # If the above fails, it might be a different format, handle accordingly
                date_obj = datetime.strptime(date_string, "%a, %d %b %Y %H:%M:%S GMT")

        # Format date_of_birth as "dd.mm.yyyy"
            formatted_date = date_obj.strftime("%d-%m-%Y")
            #x = x.replace(hour=0, minute=0, second=0, microsecond=0)
            user_dict = {
            'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'last_name': user.last_name,
            'username': user.username, 
            'date_of_birth': formatted_date,
            'mail': user.mail,
            'phone': user.phone,
            'teams': User.get_teams(user.id),
            'account_status': str(user.account_status),
            'password': user.password,
            'role': str(user.role.value)
            }
            usersDict.append(user_dict)
    return jsonify(usersDict)


@blp.route('/all', methods=['GET'])
def all_users():
    """
    Returns all the users added to the database
    :return: all users activated and disabled
    """
    from database import User
    users = User.get_all_users()
    usersDict = []
    if users != []:
        for user in users:
            user_dict = {
            'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'last_name': user.last_name,
            'username': user.username, 
            'date_of_birth': str(user.date_of_birth)[:str(user.date_of_birth).find(' ')],
            'mail': user.mail,
            'phone': user.phone,
            'teams': User.get_teams(user.id),
            'account_status': str(user.account_status),
            'password': user.password
            }
            usersDict.append(user_dict)
    return jsonify(usersDict)


@blp.route('/<int:user_id>/update', methods=['GET', 'PATCH', 'PUT'])
def update_user(user_id):
    """
    Updates the user with the given id
    :return: updated user 
    """
    from database import User
    from app import db_session
    # Get the user that is goig to be updated
    user = User.get_user_by_id(user_id)
    if user != None:
        # Once we've got the user data, we can proceed to the update
        date_string = (str(user.date_of_birth).split()[0])
        print(date_string)
       # x = datetime.strptime(date_string, "%Y-%m-%dT%H:%M:%S.%fZ")
      #  x = x.replace(hour=0, minute=0, second=0, microsecond=0)
        user_data = request.json
        user.name = user_data.get('name')
        user.dni = user_data.get('dni')
        user.last_name = user_data.get('lastName')
        user.username = user_data.get('username')

        # Parse date_of_birth, trying multiple formats
        date_string = user_data.get('dateOfBirth')
        if date_string:
            try:
                # Try ISO 8601 format
                user.date_of_birth = datetime.strptime(date_string, "%Y-%m-%dT%H:%M:%S.%fZ")
                # Adding a day if necessary (remove or adjust as needed)
                user.date_of_birth = user.date_of_birth + timedelta(days=1)
            except ValueError:
                try:
                    # Try simple date format
                    user.date_of_birth = datetime.strptime(date_string, "%Y-%m-%d")
                except ValueError:
                    # Handle the error if formats are incorrect
                    return jsonify({'error': 'Invalid date format provided'}), 400



        user.mail = user_data.get('mail')
        user.password = user_data.get('password')
        user.phone = user_data.get('phone')
        # We save the changes
        db_session.commit()
        user_dict = {
            'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'last_name': user.last_name,
            'username': user.username,
            'date_of_birth': str(user.date_of_birth),
            'mail': user.mail,
            'phone': user.phone,
            'account_status': "ACTIVATED",
            'teams': User.get_teams(user.id)
        }
    else:
        user_dict = {}
    return jsonify(user_dict)

#  UPDATE
@blp.route('/<int:user_id>/remove', methods=['GET', 'DELETE'])
def delete_user(user_id):
    """
    Returns the deleted user indentified by the given id
    :param id: id of the user to be deleted
    :return: deleted user identified by the given id
    """
    from database import User
    from app import db_session
    # Get the user that is goig to be deleted
    user = User.get_user_by_id(user_id)
    if user != None:         
        user.account_status = 'DISABLED'
        user_dict = {
            'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'last_name': user.last_name,
            'date_of_birth': str(user.date_of_birth)[:str(user.date_of_birth).find(' ')],
            'mail': user.mail,
            'phone': user.phone,
            'account_status': 'DISABLED',
            'password': user.password
        }
        User.delete_user_from_teams(user_id)
        # Delete the user
        # db_session.delete(user)
        db_session.commit()
    else:
        user_dict={}

    return jsonify(user_dict)

@blp.route('username_availability', methods=['GET', 'POST'])
def check_if_username_available() -> bool:
    from database import User
    data = request.json
    if(User.check_if_username_available(data.get('username'))):
        print('------------true')
        return jsonify(True)
    else:
        print('-----------false')
        return jsonify(False)
    
@blp.route('dni_availability', methods=['GET', 'POST'])
def check_if_dni_available() -> bool:
    from database import User
    data = request.json
    if(User.check_if_dni_available(data.get('dni'))):
        print('------------true')
        return jsonify(True)
    else:
        print('-----------false')
        return jsonify(False)



@blp.route('/is_manager', methods=['POST', 'GET'])
def check_if_manager() -> Response:
    from database import User
    data = request.json
    username = request.json.get('username')
    user = User.get_user_by_username(username)
    if user:
        is_user_manager = is_manager(user.id)
        print(is_user_manager)
        return jsonify({"is_manager": is_user_manager})
    else:
        return jsonify({"error": "user_id not provided"}), 400




def is_manager(user_id):
    from database import User, UserRole
    user = User.get_user_by_id(user_id)
    return user.role == UserRole.MANAGER