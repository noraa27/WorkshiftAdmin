from flask import Blueprint, Flask
from flask_restful import Api
from database import User, db

from services import (
    user_service,
    health_service
)


# create the app
app = Flask(__name__)
# configure the SQLite database, relative to the app instance folder
app.config["SQLALCHEMY_DATABASE_URI"] = "postgresql+psycopg2://nora:password@localhost/mydatabase"
db.init_app(app)
# create the database
with app.app_context():
    db.create_all()
    from sqlalchemy import create_engine
    engine = create_engine("sqlite://", echo=True)
    from sqlalchemy.orm import scoped_session, sessionmaker
    db_session = scoped_session(sessionmaker(autocommit=False, autoflush=False, bind=db.engine))

# Register local services
app.register_blueprint(health_service.blp)
app.register_blueprint(user_service.blp)
# user = User(id=2, name="name2", last_name="last_name", password="password")
# stmt = user.insert().values(id=1, name="name", last_name="last_name", password="password")
# with app.app_context():
#     db.session.add(user)
#     db.session.commit()
if __name__ == "__main__":
    app.run(debug=True)       # only in dev enviroment
    