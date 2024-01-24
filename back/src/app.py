from flask import Blueprint, Flask
from flask_restful import Api
from database import User, db
from flask_cors import CORS, cross_origin

from services import (
    user_service,
    health_service,
    team_service,
    workshift_service,
    holiday_service
)

# create the app
app = Flask(__name__)
cors = CORS(app, resources={r"/*": {"origins": "*"}})
# configure the SQLite database, relative to the app instance folder
app.config["SQLALCHEMY_DATABASE_URI"] = "postgresql+psycopg2://nora:password@localhost/mydatabase"

api = Api(app)
db.init_app(app)
# create the database
with app.app_context():
    # To delete all:  (uncomment the following line). WARNNING: You will lose ALL the data
    # db.drop_all()
    db.create_all()
    from sqlalchemy import create_engine
    engine = create_engine("sqlite://", echo=True)
    from sqlalchemy.orm import scoped_session, sessionmaker
    db_session = scoped_session(sessionmaker(autocommit=False, autoflush=False, bind=db.engine))

# Register local service
app.register_blueprint(health_service.blp)
app.register_blueprint(user_service.blp)
app.register_blueprint(team_service.blp)
app.register_blueprint(workshift_service.blp)
app.register_blueprint(holiday_service.blp)


if __name__ == "__main__":
    app.run(debug=True, host='localhost', port=5000)       # only in dev enviroment
    