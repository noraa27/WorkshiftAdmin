import json
from flask import Blueprint, jsonify, request
from flask_jwt_extended import set_access_cookies, create_access_token
from flask_smorest import abort
from itsdangerous import SignatureExpired, BadSignature
from sqlalchemy import select

api_url = '/api' + '/holiday'
api_name = 'Holiday'
api_description = 'Holiday service'

blp = Blueprint(
    name=api_name,
    url_prefix=api_url,
    import_name=__name__,
)

# Example: http://127.0.0.1:5000/api/holiday/new/'23-01-2012'/'25-01-2013'
@blp.route('/new/<string:start_date>/<string:end_date>', methods=['GET', 'POST'])
def insert_holiday(start_date, end_date):
    """
    Adds a new holiday to the database
    :param name: name of the holiday to be inserted
    :return: created holiday
    """
    from database import Holiday
    from main import db_session
    # Create a new user instance
    holiday = Holiday(start_date=start_date, end_date=end_date)
    # Add the new user to the database
    db_session.add(holiday)
    db_session.commit()
    holiday_dict = {
        'id': holiday.id,
        'start_date': holiday.start_date,
        'end_date': holiday.end_date
    }
    return jsonify(holiday_dict)

@blp.route('/<int:holiday_id>', methods=['GET'])
def get_holiday(holiday_id):
    """
    Returns the holiday whose id corresponds to the one introduced 
    """
    from database import Holiday, db
    from main import db_session
    from sqlalchemy import select
    stmt = select(Holiday).where(Holiday.id == holiday_id)
    res = db_session.execute(statement=stmt)
    if res: 
        holiday = res.fetchall()[0][0]
        print(holiday)
    print (res)
    holiday_dict = {
        'id': holiday.id,
        'start_date': holiday.start_date,
        'end_date': holiday.end_date
    }
    return jsonify(holiday_dict)


@blp.route('/all', methods=['GET'])
def all_holidays():
    """
    Returns all the holidays added to the database
    :return: all holidays registered in the database 
    """
    from database import Holiday
    holidays = Holiday.query.all()
    print(holidays)
    holidaysDict = []
    for holiday in holidays:
        holiday_dict = {
        'id': holiday.id,
        'start_date': holiday.start_date,
        'end_date': holiday.end_date
        }
        holidaysDict.append(holiday_dict)
    return holidaysDict


@blp.route('/<int:holiday_id>/update/<string:start_date>/<string:end_date>', methods=['GET', 'PATCH', 'PUT'])
def update_holiday(holiday_id, start_date, end_date):
    """
    Uodates the team with the given id
    :param id: id of the team to be updated
    :param name: name of the user to be updated
    :return: updated team
    """
    from database import Holiday
    from main import db_session
    # Get the team that is goig to be updated
    stmt = select(Holiday).where(Holiday.id == holiday_id)
    res = db_session.execute(statement=stmt)
    if res:
        holiday = res.fetchall()[0][0]
    # Once we've got the team, we can proceed to the update
    holiday.start_date = start_date
    holiday.end_date = end_date
    # We save the changes
    db_session.commit()
    holiday_dict = {
        'id': holiday.id,
        'start_date': holiday.start_date,
        'end_date': holiday.end_date
    }
    return jsonify(holiday_dict)
