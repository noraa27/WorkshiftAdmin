from marshmallow import fields, Schema


class UserSchema(Schema):
    """User schema"""
    id = fields.Integer(primary_key=True , required=True)
    name = fields.Str(required=True)
    last_name = fields.Str()
    password = fields.Str(required=True, unique=True)

