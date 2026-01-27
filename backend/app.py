from flask import Flask, request, jsonify
import json

app = Flask(__name__)

# API route – returns JSON list
@app.route('/api')
def api():
    with open('data.json') as f:
        data = json.load(f)
    return jsonify(data)

# Handle form submission
@app.route('/submit', methods=['POST'])
def submit():
    item = {
        "itemName": request.json['itemName'],
        "itemDescription": request.json['itemDescription']
    }

    with open('data.json', 'r+') as f:
        data = json.load(f)
        data.append(item)
        f.seek(0)
        json.dump(data, f, indent=2)

    return {"message": "Data saved successfully"}

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
