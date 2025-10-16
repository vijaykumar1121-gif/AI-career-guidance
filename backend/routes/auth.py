from flask import Blueprint, request, jsonify, current_app
from models.user import get_users_collection
from services.utils import hash_password, check_password

auth_bp = Blueprint('auth', __name__)

@auth_bp.route("/register", methods=["POST"])
def register():
    users = get_users_collection()
    data = request.get_json()
    if users.find_one({'email': data['email']}):
        return jsonify({'error': 'Email already exists'}), 409
    hashed = hash_password(data['password'])
    user = {
        'name': data['name'],
        'email': data['email'],
        'password_hash': hashed,
        'education': data.get('education', ''),
        'interests': data.get('interests', ''),
        'role': 'user'
    }
    result = users.insert_one(user)
    return jsonify({'success': True, 'email': data['email'], 'role': 'user'}), 201

@auth_bp.route("/login", methods=["POST"])
def login():
    users = get_users_collection()
    data = request.get_json()
    user = users.find_one({'email': data['email']})
    if not user or not check_password(data['password'], user['password_hash']):
        return jsonify({'error': 'Invalid credentials'}), 401
    
    # Return user info instead of token
    return jsonify({
        'success': True,
        'email': user['email'],
        'role': user['role']
    }), 200

@auth_bp.route("/change-password", methods=["POST"])
def change_password():
    users = get_users_collection()
    data = request.get_json()
    email = data.get("email")
    new_password = data.get("newPassword")
    if not email or not new_password or len(new_password) < 6:
        return jsonify({"error": "Invalid input"}), 400

    hashed = hash_password(new_password)
    result = users.update_one({"email": email}, {"$set": {"password_hash": hashed}})
    if result.matched_count == 0:
        return jsonify({"error": "User not found"}), 404

    return jsonify({"success": True}), 200
