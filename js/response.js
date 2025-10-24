const API_KEY = "AIzaSyAlg-3dqBGJphXLEv39IT_GwO7XW6pgYxc";

const MODEL_NAME = "gemini-2.5-pro"; // use valid model
// switching between API models
export const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;
// second API model URL
export const API_URL_2 = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;


