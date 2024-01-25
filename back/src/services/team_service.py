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
    stmt = select(Team).where(Team.id == team_id)
    res = db_session.execute(statement=stmt)
    aux = res.fetchall()
    if aux != []: 
        team = aux[0][0]
        team_dict = {
            'id': team.id,
            'name': team.name,
            'members': Team.members_to_dict(team)
        }
    else: 
        team_dict = {}
    return jsonify(team_dict)


@blp.route('/all', methods=['GET'])
def all_teams():
    """
    Returns all the teams added to the database
    :return: all teams registered in the database 
    """
    from database import Team
    teams = Team.query.all()
    teamsDict = []    
    if teams != []:
        for team in teams:
            team_dict = {
            'id': team.id,
            'name': team.name,
            'members': Team.members_to_dict(team)
            }
            teamsDict.append(team_dict)
    return jsonify(teamsDict)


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
    stmt = select(Team).where(Team.id == team_id)
    res = db_session.execute(statement=stmt)
    aux = res.fetchall()
    if aux != []:
        team = aux[0][0]
        # Once we've got the team, we can proceed to the update
        team_data = request.json
        team.name = team_data.get('name')
        # We save the changes
        db_session.commit()
        team_dict = {
            'id': team.id,
            'name': team.name,
            'members': Team.members_to_dict(team)
        }
    else:
        team_dict = {}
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
    stmt = select(Team).where(Team.id == team_id)
    res = db_session.execute(statement=stmt)
    res = res.fetchall()   # IMPORTANTE: Primero obtenemos la lista y luego se comprueba si está vacia o no
    if res != []: 
        team = res[0][0]             
        team_dict = {
        'id': team.id,
        'name': team.name,
        'members': Team.members_to_dict(team)
        }
        # Delete the team
        db_session.delete(team)
        db_session.commit()
    else:
        team_dict={}

    return jsonify(team_dict)
