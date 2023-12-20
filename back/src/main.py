
from flask import Flask
from flask_restful import Api
from flask_sqlalchemy import SQLAlchemy 


from services import (
    user_service,
    health_service
)

# def set_user_class(user_class):
#     # Define the logic for setting the user class
#     pass

# set_user_class(User)

app = Flask(__name__)
api = Api(app)           #it wraps the app in the api
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
# db = SQLAlchemy(app)     #creating the database
db = SQLAlchemy()     #creating the database
# db.init_app(app)

# Register local services
app.register_blueprint(health_service.blp)
app.register_blueprint(user_service.blp)


if __name__ == "__main__":
    app.run(debug=True)       # only in dev enviroment
