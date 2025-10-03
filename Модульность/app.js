'use strict';
// IIFE в модулях
/*
(function() {
	const a = 1;
	console.log(APP.calc.add(1, 3));
	console.log(APP.calc.sub(1, 3));
})();
*/
//Модули commonjs
/*
const { add, sub } = require('./calc.js');

console.log(add(1, 3));
console.log(sub(1, 3));
*/
//ES6 модули
/*
import { add, sub } from './calc.js'

console.log('s');

console.log(add(1, 3));
console.log(sub(1, 3));

setInterval(() => {
	console.log(add(1,3));
}, 1000);
*/
import { add, sub } from './calc.js';

console.log(add(1, 3));
console.log(sub(1, 3));