import { useState } from 'react'
import './App.css'
import Calculadora from './components/Calculadora'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Calculadora/>
    </>
  )
}

export default App

// Función para cambiar de pestaña
function openTab(tabName) {
  const tabContents = document.getElementsByClassName("tab-content");
  const tabButtons = document.getElementsByClassName("tab-btn");

  for (let i = 0; i < tabContents.length; i++) {
    tabContents[i].classList.remove("active");
  }
  for (let i = 0; i < tabButtons.length; i++) {
    tabButtons[i].classList.remove("active");
  }

  document.getElementById(tabName).classList.add("active");
  event.currentTarget.classList.add("active");
}

// ===== Funciones para la Calculadora Básica =====
function calculateBasic(operation) {
  const n1 = parseFloat(document.getElementById('num1-basic').value);
  const n2 = parseFloat(document.getElementById('num2-basic').value);
  const n3 = parseFloat(document.getElementById('num3-basic').value);
  let result;

  switch (operation) {
    case 'sumar':
      result = n1 + n2;
      break;
    case 'restar':
      result = n1 - n2;
      break;
    case 'multiplicar':
      result = n1 * n2;
      break;
    case 'dividir':
      result = n2 !== 0 ? n1 / n2 : "Error: División por cero";
      break;
    case 'potenciar':
      result = Math.pow(n1, n2);
      break;
    case 'ascendente':
      result = [n1, n2, n3]
        .filter(val => !isNaN(val))
        .sort((a, b) => a - b)
        .join(', ');
      break;
    case 'descendente':
      result = [n1, n2, n3]
        .filter(val => !isNaN(val))
        .sort((a, b) => b - a)
        .join(', ');
      break;
    default:
      result = "Operación no válida";
  }

  document.getElementById('output').textContent = result;
}

function clearBasic() {
  document.getElementById('num1-basic').value = '';
  document.getElementById('num2-basic').value = '';
  document.getElementById('num3-basic').value = '';
  document.getElementById('output').textContent = '-';
}

// ===== Función para convertir Tiempo =====
function convertTime() {
  const value = parseFloat(document.getElementById('time-value').value);
  const from = document.getElementById('time-from').value;
  const to = document.getElementById('time-to').value;

  if (isNaN(value)) {
    document.getElementById('output').textContent = "Por favor ingresa un número válido";
    return;
  }

  let seconds;

  // Convertir todo a segundos
  switch (from) {
    case 'segundos':
      seconds = value;
      break;
    case 'minutos':
      seconds = value * 60;
      break;
    case 'horas':
      seconds = value * 3600;
      break;
    case 'dias':
      seconds = value * 86400;
      break;
  }

  // Convertir desde segundos a la unidad deseada
  let result;
  switch (to) {
    case 'segundos':
      result = seconds;
      break;
    case 'minutos':
      result = seconds / 60;
      break;
    case 'horas':
      result = seconds / 3600;
      break;
    case 'dias':
      result = seconds / 86400;
      break;
  }

  document.getElementById('output').textContent = `${value} ${from} = ${result.toFixed(4)} ${to}`;
}

function clearTime() {
  document.getElementById('time-value').value = '';
  document.getElementById('output').textContent = '-';
}

// ===== Función para convertir Peso =====
function convertWeight() {
  const value = parseFloat(document.getElementById('weight-value').value);
  const from = document.getElementById('weight-from').value;
  const to = document.getElementById('weight-to').value;

  if (isNaN(value)) {
    document.getElementById('output').textContent = "Por favor ingresa un número válido";
    return;
  }

  let kg;

  // Convertir todo a kilogramos
  switch (from) {
    case 'kg':
      kg = value;
      break;
    case 'g':
      kg = value / 1000;
      break;
    case 'lb':
      kg = value * 0.453592;
      break;
    case 'oz':
      kg = value * 0.0283495;
      break;
  }

  // Convertir desde kilogramos a la unidad deseada
  let result;
  switch (to) {
    case 'kg':
      result = kg;
      break;
    case 'g':
      result = kg * 1000;
      break;
    case 'lb':
      result = kg / 0.453592;
      break;
    case 'oz':
      result = kg / 0.0283495;
      break;
  }

  document.getElementById('output').textContent = `${value} ${from} = ${result.toFixed(4)} ${to}`;
}

function clearWeight() {
  document.getElementById('weight-value').value = '';
  document.getElementById('output').textContent = '-';
}

// ===== Función para convertir Temperatura =====
function convertTemperature() {
  const value = parseFloat(document.getElementById('temp-value').value);
  const from = document.getElementById('temp-from').value;
  const to = document.getElementById('temp-to').value;

  if (isNaN(value)) {
    document.getElementById('output').textContent = "Por favor ingresa un número válido";
    return;
  }

  let celsius;

  // Convertir todo a Celsius
  switch (from) {
    case 'celsius':
      celsius = value;
      break;
    case 'fahrenheit':
      celsius = (value - 32) * 5/9;
      break;
    case 'kelvin':
      celsius = value - 273.15;
      break;
  }

  // Convertir desde Celsius a la unidad deseada
  let result;
  switch (to) {
    case 'celsius':
      result = celsius;
      break;
    case 'fahrenheit':
      result = (celsius * 9/5) + 32;
      break;
    case 'kelvin':
      result = celsius + 273.15;
      break;
  }

  document.getElementById('output').textContent = `${value}° ${from} = ${result.toFixed(2)}° ${to}`;
}

function clearTemp() {
  document.getElementById('temp-value').value = '';
  document.getElementById('output').textContent = '-';
}

// ===== Función para convertir Moneda =====
function convertCurrency() {
  const value = parseFloat(document.getElementById('currency-value').value);
  const from = document.getElementById('currency-from').value;
  const to = document.getElementById('currency-to').value;

  if (isNaN(value)) {
    document.getElementById('output').textContent = "Por favor ingresa un número válido";
    return;
  }

  // Tasas de cambio fijas de ejemplo (1 USD = ...)
  const rates = {
    USD: 1,
    EUR: 0.92,
    MXN: 17.00,
    COP: 4000,
    PEN: 3.75
  };

  // Convertir a USD primero, luego a la moneda deseada
  const usdValue = value / rates[from];
  const result = usdValue * rates[to];

  document.getElementById('output').textContent = `${value} ${from} = ${result.toFixed(2)} ${to}`;
}

function clearCurrency() {
  document.getElementById('currency-value').value = '';
  document.getElementById('output').textContent = '-';
}