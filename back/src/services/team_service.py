from audioop import error
import json
from flask import Blueprint, jsonify, request
from flask_jwt_extended import set_access_cookies, create_access_token
from flask_smorest import abort
from itsdangerous import SignatureExpired, BadSignature
from sqlalchemy import select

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
    from database import Team
    from app import db_session
    # Create a new team instance
    team = Team()
    # Get the data to be inserted
    team_data = request.json
    # Asign the data
    team.name = team_data.get('name')
    team.members = []    # we initialize team users to empty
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
    from database import Team, db
    from app import db_session
    from sqlalchemy import select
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
    from database import Team
    teams = Team.query.all()
    teams_list = []    
    if teams != []:
        for team in teams:
            team_dict = {
            'id': team.id,
            'name': team.name,
            'members': Team.members_to_dict(team.id)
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
    from database import Team
    from app import db_session
    # Get the team that is goig to be updated
    team = Team.get_team_by_id(team_id)
    team_dict = {}
    if team:
        # Once we've got the team, we can proceed to the update
        team_data = request.json
        team.name = team_data.get('name')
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
    from database import Team
    from app import db_session
    # Get the team that is goig to be updated
    team = Team.get_team_by_id(team_id)
    team_dict = {}
    if team:             
        team_dict = {
        'id': team.id,
        'name': team.name,
        'members': Team.members_to_dict(team.id)
        }
        # Delete the team
        db_session.delete(team)
        db_session.commit()
    else:
        print("Error: Team doesn't exist")

    return jsonify(team_dict)


@blp.route('<int:team_id>/insert_member/<int:user_id>', methods=['GET', 'POST'])
def insert_member(team_id, user_id):
    """
    Adds a new member to the team
    :return: created team
    """
    from database import Team, User
    from app import db_session
    team_dict = {}
    # Get the team that is goig to be updated
    team = Team.get_team_by_id(team_id)
    if team:
        user = User.get_user_by_id(user_id)
        if user: 
            team.members.append(user)      
        else:
            print("Error: no existe el usuario")
        # Save the changes to the database
        db_session.commit()
        team_dict = {
            'id': team.id,
            'name': team.name,
            'members': Team.members_to_dict(team_id)
        }
    else:
        print("Error: no existe el equipo")
    return jsonify(team_dict)


@blp.route('<int:team_id>/delete_member/<int:user_id>', methods=['GET', 'POST'])
def delete_member(team_id, user_id):
    """
    Adds a new member to the team
    :return: created team
    """
    from database import Team, User
    from app import db_session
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

