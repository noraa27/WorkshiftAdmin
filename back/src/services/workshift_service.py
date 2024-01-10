import json
from flask import Blueprint, jsonify, request
from flask_jwt_extended import set_access_cookies, create_access_token
from flask_smorest import abort
from itsdangerous import SignatureExpired, BadSignature
from sqlalchemy import select

api_url = '/api' + '/workshift'
api_name = 'Workshift'
api_description = 'Workshift service'

blp = Blueprint(
    name=api_name,
    url_prefix=api_url,
    import_name=__name__,
)

@blp.route('/new/<string:name>', methods=['GET', 'POST'])
def insert_wks(name):
    """
    Adds a new workshift to the database
    :param name: name of the workshift to be inserted
    :return: created workshift
    """
    from database import Workshift
    from main import db_session
    # Create a new user instance
    wks = Workshift(name=name)
    # Add the new user to the database
    db_session.add(wks)
    db_session.commit()
    wks_dict = {
        'id': wks.id,
        'name': wks.name,
    }
    return jsonify(wks_dict)


@blp.route('/<int:wks_id>', methods=['GET'])
def get_wks(wks_id):
    """
    Returns the workshift whose id corresponds to the one introduced 
    """
    from database import Workshift, db
    from main import db_session
    from sqlalchemy import select
    stmt = select(Workshift).where(Workshift.id == wks_id)
    res = db_session.execute(statement=stmt)
    if res: 
        wks = res.fetchall()[0][0]
        print(wks)
    print (res)
    wks_dict = {
        'id': wks.id,
        'name': wks.name
    }
    return jsonify(wks_dict)


@blp.route('/all', methods=['GET'])
def all_workshifts():
    """
    Returns all the workshifts added to the database
    :return: all workshifts registered in the database 
    """
    from database import Workshift
    workshifts = Workshift.query.all()
    print(workshifts)
    wksDict = []
    for wks in workshifts:
        wks_dict = {
        'id': wks.id,
        'name': wks.name,
        }
        wksDict.append(wks_dict)
    return wksDict


@blp.route('/<int:wks_id>/update/<string:name>', methods=['GET', 'PATCH', 'PUT'])
def update_team(wks_id, name):
    """
    Uodates the team with the given id
    :param id: id of the team to be updated
    :param name: name of the user to be updated
    :return: updated team
    """
    from database import Workshift
    from main import db_session
    # Get the team that is goig to be updated
    stmt = select(Workshift).where(Workshift.id == wks_id)
    res = db_session.execute(statement=stmt)
    if res:
        wks = res.fetchall()[0][0]
    # Once we've got the team, we can proceed to the update
    wks.name = name
    # We save the changes
    db_session.commit()
    wks_dict = {
        'id': wks.id,
        'name': wks.name,
    }
    return jsonify(wks_dict)
