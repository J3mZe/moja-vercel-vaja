body {
  font-family: 'Segoe UI', Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.container {
  max-width: 500px;
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  text-align: center;
}

h1 {
  color: #333;
  margin-bottom: 10px;
}

#opis {
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 25px;
}

button {
  padding: 14px 28px;
  border: none;
  background: #000000;
  color: white;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s, background 0.2s;
}

button:hover {
  background: #222;
  transform: scale(1.05);
}

.clock-section {
  margin-top: 30px;
  border-top: 1px solid #eee;
  padding-top: 20px;
}

.clock-section p {
  margin: 0;
  color: #888;
  font-size: 0.9rem;
}

#clock {
  font-size: 1.5rem;
  font-weight: bold;
  color: #764ba2;
  margin-top: 5px;
}