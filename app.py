from flask import Flask, request, jsonify
from flask_cors import CORS

#luse python to create a simple rest api that has two endpoints, one to get a list of items and one to create a new item.

app = Flask(__name__)
CORS(app)

items = []

@app.route('/items', methods=['GET'])
def get_items():
    return jsonify({'items': items})

@app.route('/items', methods=['POST'])
def create_item():
    item = request.json
    items.append(item)
    return jsonify({'item': item})