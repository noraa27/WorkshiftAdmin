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

@blp.route('/new/<string:name>', methods=['GET', 'POST'])
def insert_team(name):
    """
    Adds a new team to the database
    :param name: name of the team to be inserted
    :return: created team
    """
    from database import Team
    from main import db_session
    # Create a new user instance
    team = Team(name=name)
    # Add the new user to the database
    db_session.add(team)
    db_session.commit()
    team_dict = {
        'id': team.id,
        'name': team.name,
    }
    return jsonify(team_dict)


@blp.route('/<int:team_id>', methods=['GET'])
def get_user(team_id):
    """
    Returns all users in the database
    """
    from database import Team, db
    from main import db_session
    from sqlalchemy import select
    stmt = select(Team).where(Team.id == str(team_id))
    res = db_session.execute(statement=stmt)
    if res: 
        team = res.fetchall()[0][0]
        print(team)
    print (res)
    team_dict = {
        'id': team.id,
        'name': team.name
    }
    return jsonify(team_dict)


@blp.route('/all', methods=['GET'])
def all_teams():
    """
    Returns all the teams added to the database
    :return: all teams registered in the database 
    """
    from database import Team
    teams = Team.query.all()
    print(teams)
    teamsDict = []
    for team in teams:
        team_dict = {
        'id': team.id,
        'name': team.name,
        }
        teamsDict.append(team_dict)
    return teamsDict


@blp.route('/<int:team_id>/update/<string:name>', methods=['GET', 'PATCH', 'PUT'])
def update_user(team_id, name):
    """
    Returns the user with the given id
    :param id: id of the team to be updated
    :param name: name of the user to be updated
    :return: updated team
    """
    from database import Team
    from main import db_session
    # Get the team that is goig to be updated
    stmt = select(Team).where(Team.id == str(team_id))
    res = db_session.execute(statement=stmt)
    if res:
        team = res.fetchall()[0][0]
    # Once we've got the team, we can proceed to the update
    team.name = name
    # We save the changes
    db_session.commit()
    team_dict = {
        'id': team.id,
        'name': team.name,
    }
    return jsonify(team_dict)
