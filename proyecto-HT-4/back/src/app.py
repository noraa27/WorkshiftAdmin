from flask import Flask
from flask_restful import Api
from models import database
from flask_cors import CORS
from flask_mysqldb import MySQL
from database import db


from services import (
    user_service,
    health_service,
    team_service,
    workshift_service,
    holiday_service,
    holiday_request_service,
    change_wks_resquest_service
)

# create the app
app = Flask(__name__)
cors = CORS(app, resources={r"/*": {"origins": "*"}})
# configure the SQLite database, relative to the app instance folder
app.config['MYSQL_HOST'] = 'localhost'
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = 'password'
app.config['MYSQL_DB'] = 'database_name'
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql://root:admin@localhost/tfg'
mysql = MySQL(app)
#app.config["SQLALCHEMY_DATABASE_URI"] = "mysql+mysqldb://root:admin@host/db"

api = Api(app)
db.init_app(app)
# create the database
with app.app_context():
    # To delete all:  (uncomment the following line). WARNNING: You will lose ALL the data
    #db.drop_all()
    db.create_all()
    from sqlalchemy import create_engine
    engine = create_engine("sqlite://", echo=True)
    #engine = create_engine("mysql+mysqldb://u:p@host/db", pool_size=10, max_overflow=20)
    from sqlalchemy.orm import scoped_session, sessionmaker
    db_session = scoped_session(sessionmaker(autocommit=False, autoflush=False, bind=db.engine))

    #db.create_all()  # Create tables based on the models defined

    # Set up SQLAlchemy engine and session
    #engine = create_engine(app.config['SQLALCHEMY_DATABASE_URI'], echo=True)
    #db_session = scoped_session(sessionmaker(autocommit=False, autoflush=False, bind=engine))


# Register local service
app.register_blueprint(health_service.blp)
app.register_blueprint(user_service.blp)
app.register_blueprint(team_service.blp)
app.register_blueprint(workshift_service.blp)
app.register_blueprint(holiday_service.blp)
app.register_blueprint(holiday_request_service.blp)
app.register_blueprint(change_wks_resquest_service.blp)

if __name__ == "__main__":
    app.run(debug=True, host='localhost', port=5000)       # only in dev enviroment
    