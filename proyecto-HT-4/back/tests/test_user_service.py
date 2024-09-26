import pytest
from unittest.mock import patch, MagicMock
from flask import Flask
from datetime import datetime, timedelta

# Usa importación absoluta para evitar errores de ruta
from src.services.user_service import insert_user

@pytest.fixture
def app():
    app = Flask(__name__)
    app.config['TESTING'] = True
    return app

@pytest.fixture
def client(app):
    return app.test_client()

@patch('src.services.user_service.request')
@patch('src.services.user_service.db_session')
def test_insert_user(mock_db_session, mock_request, client, app):
    # Importaciones locales para evitar dependencias circulares en el test
    from database import User, Team, AccountStatus
    from app import db_session


    with app.app_context():
        mock_request.json = {
            'name': 'John',
            'lastName': 'Doe',
            'username': 'johndoe',
            'mail': 'john.doe@example.com',
            'password': 'password123',
            'dni': '123456789',
            'dateOfBirth': '1990-01-01T00:00:00.000Z',
            'phone': '555-555-5555'
        }

        mock_user_instance = MagicMock()
        User.return_value = mock_user_instance
        mock_user_instance.id = 1
        User.get_teams.return_value = ['Team 1']

        mock_team_instance = MagicMock()
        Team.get_team_by_id.return_value = mock_team_instance

        AccountStatus.ACTIVATED = 'ACTIVATED'

        response = insert_user()

        mock_user_instance.name = mock_request.json['name']
        mock_user_instance.last_name = mock_request.json['lastName']
        mock_user_instance.username = mock_request.json['username']
        mock_user_instance.mail = mock_request.json['mail']
        mock_user_instance.password = mock_request.json['password']
        mock_user_instance.dni = mock_request.json['dni']
        mock_user_instance.date_of_birth = datetime.strptime(
            mock_request.json['dateOfBirth'], "%Y-%m-%dT%H:%M:%S.%fZ") + timedelta(days=1)
        mock_user_instance.phone = mock_request.json['phone']
        mock_user_instance.account_status = AccountStatus.ACTIVATED

        mock_db_session.add.assert_called_once_with(mock_user_instance)
        mock_db_session.commit.assert_called_once()

        assert response.json == {
            'user': {
                'id': mock_user_instance.id,
                'dni': mock_user_instance.dni,
                'name': mock_user_instance.name,
                'last_name': mock_user_instance.last_name,
                'username': mock_user_instance.username,
                'date_of_birth': '1990-01-02',
                'mail': mock_user_instance.mail,
                'password': mock_user_instance.password,
                'phone': mock_user_instance.phone,
                'teams': ['Team 1'],
                'status': 'ACTIVATED'
            }
        }
        assert response.status_code == 200
