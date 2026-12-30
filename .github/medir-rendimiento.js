const { performance } = require('node:perf_hooks');
const { RegistroManual } = require('./asistencia');

const estudiantes = Array.from({ length: 10000 }, (_, i) => ({
    nombre: `Estudiante ${i + 1}`,
    matricula: `MAT${i + 1}`,
    estado: 'Presente'
}));

const inicio = performance.now();

const registro = new RegistroManual();
const resultado = registro.registrar(estudiantes);

const fin = performance.now();

console.log('Cantidad de estudiantes:', resultado.length);
console.log('Tiempo de ejecución:', (fin - inicio).toFixed(3), 'ms');
