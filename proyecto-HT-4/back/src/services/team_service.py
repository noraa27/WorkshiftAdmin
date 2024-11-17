from audioop import error
from datetime import datetime

from flask import Blueprint, jsonify, request

api_url = '/api' + '/team'
api_name = 'Team'
api_description = 'Team service'

blp = Blueprint(
    name=api_name,
    url_prefix=api_url,
    import_name=__name__,
)

@blp.route('/new', methods=['GET', 'POST'])
def insert_team():
    """
    Adds a new team to the database
    :return: created team
    """
    from database import Team, User, UserRole
    from app import db_session
    # Create a new team instance
    team = Team()
    # Get the data to be inserted
    team_data = request.json
    # Asign the data
    team.name = team_data.get('name')
    #(User.get_user_by_id(team_data.get('manager')))
    User.get_user_by_id(team_data.get('manager')).role = UserRole.MANAGER
    team.manager_id = (team_data.get('manager'))
    team.members = [User.get_user_by_id(team_data.get('manager'))]    # we initialize team users to empty
    # Add the new team to the database
    db_session.add(team)
    db_session.commit()
    team_dict = {
        'id': team.id,
        'name': team.name,
        'members': []
    }
    return jsonify(team_dict)


@blp.route('/<int:team_id>', methods=['GET'])
def get_team(team_id):
    """
    Returns all teams in the database
    """
    from database import Team
    team = Team.get_team_by_id(team_id)
    team_dict = {}
    if team:
        team_dict = {
            'id': team.id,
            'name': team.name,
            'members': Team.members_to_dict(team.id)
        }
    else: 
        print("Error: Team doesn't exist")
    return jsonify(team_dict)


@blp.route('/all', methods=['GET'])
def all_teams():
    """
    Returns all the teams added to the database
    :return: all teams registered in the database 
    """
    from database import Team, User
    teams = Team.query.all()
    all_team_managers()
    teams_list = []    
    if teams != []:
        for team in teams:
            team_dict = {
            'id': team.id,
            'name': team.name,
            'members': Team.members_to_dict(team.id),
            'manager': User.get_user_by_id(team.manager_id).name + " " +  User.get_user_by_id(team.manager_id).last_name
            }
            teams_list.append(team_dict)
    return jsonify(teams_list)


@blp.route('/<int:team_id>/update', methods=['GET', 'PATCH', 'PUT'])
def update_team(team_id):
    """
    Updates the team with the given id
    :param id: id of the team to be updated
    :return: updated team
    """
    from database import Team, User, UserRole
    from app import db_session
    # Get the team that is goig to be updated
    team = Team.get_team_by_id(team_id)
    old_manager = User.get_user_by_id(team.manager_id)
    print(request.json)
    all_managers = all_team_managers()
    count = 0
    for m in all_managers:
        if old_manager.id == m.id:
            count += 1
    #print(count)
    #print(old_manager)
    if count == 1:
        old_manager.role = UserRole.REGULAR_WORKER
        db_session.commit()
    #print(old_manager)
    team_dict = {}
    if team:
        # Once we've got the team, we can proceed to the update
        team_data = request.json
        team.name = team_data.get('name')
        team.manager_id = team_data.get('managerID')
        #print(team_data.get('managerID'))
        #print("user ")
        #print(User.get_user_by_id(team.manager_id))
        User.get_user_by_id(team.manager_id).role = UserRole.MANAGER
        # We save the changes
        db_session.commit()
        team_dict = {
            'id': team.id,
            'name': team.name,
            'members': Team.members_to_dict(team.id)
        }
    else:
        print("Error: Team doesn't exist")
    return jsonify(team_dict)


@blp.route('/<int:team_id>/remove', methods=['GET', 'DELETE'])
def delete_team(team_id):
    """
    Returns the deleted team indentified by the given id
    :param id: id of the team to be deleted
    :return: deleted team identified by the given id
    """
    from database import Team, UserRole
    from app import db_session
    # Get the team that is goig to be updated
    team = Team.get_team_by_id(team_id)
    team_dict = {}
    manager = None
    if team:
        manager = team.manager
        team_dict = {
        'id': team.id,
        'name': team.name,
        'members': Team.members_to_dict(team.id)
        }
        team.manager = None
        managers = all_team_managers()

        # Delete the team
        db_session.delete(team)
        db_session.commit()
    else:
        print("Error: Team doesn't exist")

    all_managers = all_team_managers()
    count = 0
    for m in all_managers:
        if manager.id == m.id:
            count += 1
    print(count)
    print(manager)
    if count == 1:
        manager.role = UserRole.REGULAR_WORKER
        db_session.commit()
    return jsonify(team_dict)


@blp.route('/insert_user', methods=['POST'])
def insert_user():
    """
    Asocia un usuario existente a un equipo existente. Verifica si los IDs proporcionados existen.
    """
    from database import User, Team, user_team_association  # Importar también la tabla de asociación
    from app import db_session
    from sqlalchemy.exc import IntegrityError
    import traceback

    try:
        # Obtener los datos de la solicitud (solo team_id y user_id)
        data = request.json
        user_id = data.get('userID')
        team_id = data.get('teamID')

        # Verificar que los valores necesarios estén presentes
        if not user_id or not team_id:
            return jsonify({'error': 'Se debe proporcionar tanto user_id como team_id.'}), 400  # 400 Bad Request

        # Buscar el usuario y el equipo en la base de datos
        user = User.query.get(user_id)
        team = Team.query.get(team_id)

        # Verificar si el usuario o el equipo no existen
        if not user:
            return jsonify({'error': 'El usuario con el ID proporcionado no existe.'}), 404  # 404 Not Found
        if not team:
            return jsonify({'error': 'El equipo con el ID proporcionado no existe.'}), 404  # 404 Not Found

        # Verificar si la asociación ya existe
        existing_association = user_team_association.query.filter_by(user_id=user_id, team_id=team_id).first()
        if existing_association:
            return jsonify({'message': 'El usuario ya está asociado a este equipo.'}), 200  # 200 OK

        # Crear la nueva asociación
        new_association = user_team_association(user_id=user_id, team_id=team_id)
        db_session.add(new_association)  # Añadir la asociación
        db_session.commit()  # Guardar cambios

        # Recargar el equipo y usuario para asegurarse de que las relaciones se actualizan
        team = Team.query.get(team_id)
        user = User.query.get(user_id)

        # Crear el diccionario del usuario para confirmar la creación
        user_dict = {
            'id': user.id,
            'dni': user.dni,
            'name': user.name,
            'last_name': user.last_name,
            'username': user.username,
            'date_of_birth': str(user.date_of_birth),
            'mail': user.mail,
            'phone': user.phone,
            'status': str(user.account_status),
            'role': str(user.role)
        }

        # Crear el diccionario del equipo con la lista de miembros
        team_dict = {
            'id': team.id,
            'name': team.name,
            'members': [{'id': m.id, 'name': m.name} for m in team.members]  # Lista de usuarios del equipo
        }

        return jsonify({'user': user_dict, 'team': team_dict, 'message': 'Usuario asociado al equipo exitosamente.'}), 200  # 200 OK

    except IntegrityError:
        db_session.rollback()
        return jsonify({
            'error': 'Ocurrió un error de integridad al intentar asociar al usuario con el equipo.'
        }), 500  # 500 Internal Server Error

    except Exception as e:
        db_session.rollback()
        traceback.print_exc()
        return jsonify({
            'error': f'Error inesperado: {str(e)}'
        }), 500  # 500 Internal Server Error


@blp.route('<int:team_id>/delete_member/<int:user_id>', methods=['GET', 'POST'])
def delete_member(team_id, user_id):
    """
    Adds a new member to the team
    :return: created team
    """
    from database import Team
    team_dict = {}
    # Get the team that is goig to be updated
    team = Team.get_team_by_id(team_id)
    if team:
        if Team.is_member(team_id, user_id):
            Team.delete_member(team_id, user_id)
        else:
            print("Error: el usuario no es miembro del equipo")
        team_dict = {
            'id': team.id,
            'name': team.name,
            'members': Team.members_to_dict(team_id)
        }
    else:
        error("Error: no existe el equipo")
    return jsonify(team_dict)


@blp.route('<int:team_id_1>/move_member/<int:user_id>/to/<int:team_id_2>', methods=['GET', 'POST'])
def move_member(team_id_1, user_id, team_id_2):
    """
    Adds a new member to the team
    :return: created team
    """
    from database import Team, User
    from app import db_session
    team_dict = {}
    # Get the team that is goig to be updated
    source_team = Team.get_team_by_id(team_id_1)
    destiny_team = Team.get_team_by_id(team_id_2)
    if source_team and destiny_team:
        if Team.is_member(team_id_1, user_id):
            user = User.get_user_by_id(user_id)
            source_team.members.remove(user)
            destiny_team.members.append(user)
            # Save the changes to the database
            db_session.commit()
        else:
            print("Error: el usuario no es miembro del equipo")
        team_dict = {
            'id': destiny_team.id,
            'name': destiny_team.name,
            'members': Team.members_to_dict(team_id_2)
        }
    else:
        error("Error: no existe el equipo")
    return jsonify(team_dict)


@blp.route('<int:id>/members', methods=['GET'])
def get_members(id):
    """
    Adds a new member to the team
    :return: created team
    """
    from database import Team   
    return Team.get_members(id)


@blp.route('<int:id>/members_not_inserted', methods=['GET'])
def get_members_not_inserted(id):
    """
    Adds a new member to the team
    :return: created team
    """
    from database import Team   
    return Team.get_members_not_inserted(id)

@blp.route('<int:id>/manager', methods=['GET'])
def manager(id):
    """
    Adds a new member to the team
    :return: created team
    """
    from database import Team
    return Team.get_team_by_id(id).manager_id

def all_team_managers():
    from database import Team, User
    teams = Team.query.all()
    managers = []
    teams_list = []
    if teams != []:
        for team in teams:
            managers.append(User.get_user_by_id(team.manager_id))
    #print(managers)
    return managers
