'use strict';
//Sets
const flights = ['Russia', 'USA', 'London', 'London', 'USA', 1, false];

const setFlights = new Set(flights);

console.log(setFlights);
console.log(setFlights.size);
console.log(setFlights.has('Russia'));
setFlights.add('Paris');
console.log(setFlights);
setFlights.delete('Paris');
//setFlights.clear();
console.log(setFlights);

for (const flight of setFlights) {
	console.log(flight);
}

console.log([...setFlights]);

const setObj = new Set([{ a: 1 }, { b: 2 }, { b: 2 }]);
console.log(setObj);
console.log(new Set('abcd'));

//Основы работы с Map
const weatherMap = new Map();

weatherMap.set('London', '10');
weatherMap.set('Moscow', '7');

weatherMap
	.set('London', '10')
	.set('Moscow', '7');

console.log(weatherMap.get('Moscow'));
console.log(weatherMap.get('not found'));

console.log(weatherMap.has('Moscow'));
console.log(weatherMap.has('not found'));

console.log(weatherMap.delete('London'));

weatherMap.clear();

const arr = [1, 2, 3]

weatherMap
	.set(1, 5)
	.set(true, 'yes')
	.set(true, 'yes!')
	.set(false, 'no')
	//.set([1, 2, 3], 'array')
	.set(arr, 'array')
	.set({ a: 1 }, { b: 2 });

console.log(weatherMap);
console.log(weatherMap.size);

//console.log(weatherMap.get([1, 2, 3]));
console.log(weatherMap.get(arr));
console.log(weatherMap.get(true));
console.log(weatherMap.get({ a: 1 }));

//Быстрое создание Map
weatherMap = new Map([
	['London', '10'],
	['Moscow', '7']
]);

console.log(weatherMap);

const weatherObject = {
	london: 7,
	moscow: 10,
	paris: 14
};

console.log(Object.entries(weatherObject))
const weatherMap2 = new Map(Object.entries(weatherObject))
console.log(weatherMap2)

//Итерация по Map
weatherMap = new Map([
	['London', 10],
	['Moscow', 7],
	['Paris', 14]
]);

for (const [key, value] of weatherMap) {
	console.log(key);
	console.log(value);
}

console.log([...weatherMap]);
console.log([...weatherMap.keys()]);
console.log([...weatherMap.values()]);

//Упражнение - swap ключей и значений
weatherMap2 = new Map();
for (const [key, value] of weatherMap) {
	weatherMap2.set(value, key);
}
console.log(weatherMap2);

weatherMap = new Map([...weatherMap].map(el => el.reverse()));
console.log(weatherMap);

//WeakMap
let a = {a: 1};
let b = {b: 0};
const map = new WeakMap();
map.set(a, 'testA');
map.set(b, 'testB');
console.log(map);
console.log(map.get(a));
console.log(map.has(a));
console.log(map);

a = null
setTimeout(() => {
	console.log(map);
}, 1000)

let cache = new WeakMap();

function getValue(obj) {
	if (!cache.has(obj)) {
		const res = 1; // сложные вычесления
		cache.set(obj, res)
	}
	return cache.get(obj);
}

const res = getValue(b)
console.log(res)

const res2 = getValue(b)
console.log(res2)

//WeakSet
a = {a: 1};
b = {b: 1};
const set = new WeakSet([a, b]);
a = null
setTimeout(() => {
	console.log(set)
}, 1000)