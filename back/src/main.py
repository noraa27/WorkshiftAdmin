from flask import Flask
from flask_restful import Api
from database import db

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

# Register local services
app.register_blueprint(health_service.blp)
app.register_blueprint(user_service.blp)


if __name__ == "__main__":
    app.run(debug=True)       # only in dev enviroment
