from flask import Flask, render_template, request, jsonify
import sqlite3

app = Flask(__name__)

def conectar():
    return sqlite3.connect('banco.db')

@app.route('/')
def favoritos():
    conn = conectar()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM favoritos")
    dados = cursor.fetchall()
    conn.close()
    return render_template('favoritos.html', favoritos=dados)

@app.route('/remover/<int:id>', methods=['DELETE'])
def remover(id):
    conn = conectar()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM favoritos WHERE id = ?", (id,))
    conn.commit()
    conn.close()
    return '', 204
