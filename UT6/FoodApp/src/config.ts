// IP de tu PC en la red Wi-Fi (ipconfig / ipconfig getifaddr en0), NO usar localhost.
// Con ngrok: 'https://1234abcd.ngrok.io'
// Emulador Android Studio: 'http://10.0.2.2:3000'
export const API_URL = 'http://192.168.1.42:3000';

// El header de ngrok no molesta si usás IP local
export const HEADERS = {
  'Content-Type': 'application/json',
  'ngrok-skip-browser-warning': 'true',
};

export const AZUL = 'rgb(91, 91, 215)';
