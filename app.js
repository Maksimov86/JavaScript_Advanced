'use strict';
/*

const bigNum1 = 350_500_000;
const bigNum2 = 350500000;
const payment = 20_10;

const options1 = {
	style: 'currency',
	currency: 'RUB',
	useGrouping: false
}
const options2 = {
	style: 'currency',
	currency: 'USD'
}
const options3 = {
	style: 'decimal'
}
const options4 = {
	style: 'percent'
}
const options5 = {
	style: 'unit',
	unit: 'celsius'
}
console.log(new Intl.NumberFormat('ru-Ru', options1).format(23000));
console.log(new Intl.NumberFormat('en-US', options2).format(23000));
console.log(new Intl.NumberFormat('ru-RU', options3).format(23000));
console.log(new Intl.NumberFormat('ru-RU', options4).format(0.1));
console.log(new Intl.NumberFormat('ru-RU', options5).format(25));

function convert(summ, originalCurrency, targetCurrency) {
	const availableCurrencies = [
		usd = {
			style: currency,
		}
	]
}

function convert(sum, initialCurrency, convertCurrency) {
	const allCurrencies = [
		{ name: 'USD', mult: 1 },
		{ name: 'RUB', mult: 1/80 },
		{ name: 'EUR', mult: 1.14 }
	];
	const initial = allCurrencies.find(c => c.name === initialCurrency);
	if (!initial) {
		return null;
	}
	const convert = allCurrencies.find(c => c.name === convertCurrency);
	if (!convert) {
		return null;
	}
	return new Intl
		.NumberFormat('ru-RU', { style: 'currency', currency: convert.name })
		.format(sum * initial.mult / convert.mult);
}
console.log(convert(2000, 'USD', 'RUB'))

const now = new Date();
console.log(now)

console.log(new Date('01-01-2022'))

console.log(new Date(2024, 10, 20))

const date1 = new Date(2024, 10, 15);
const date2 = new Date(2024, 11, 15);
console.log(Number(date1));
console.log(date2 - date1);

let now = new Date();
const user1 = {
	name: 'Vasia',
	birthday: '12/23/2022'
}
const user2 = {
	name: 'Vasia',
	birthday: '8/8/2022'
}

function isBirthday(user) {
	let now = new Date();
	let birthdayDate = new Date(user.birthday)
	if (now.getMonth() !== birthdayDate.getMonth()) {
		return false
	}
	if (now.getDate() !== birthdayDate.getDate()) {
		return false
	}
		return true
}
console.log(isBirthday(user1))
console.log(isBirthday(user2))
console.log(now.getMonth())

const date = new Date();

console.log(date);
console.log(new Intl.DateTimeFormat('ru-RU').format(date));
const options1 = {
	hour: 'numeric',
	minute: 'numeric'
}
console.log(new Intl.DateTimeFormat('ru-RU', options1).format(date));
const options2 = {
	hour: 'numeric',
	minute: 'numeric',
	month: 'long',
	weekday: 'short',
	year: '2-digit'
}
console.log(new Intl.DateTimeFormat('en-US', options2).format(date));
console.log(new Intl.DateTimeFormat('ru-RU', options2).format(date));


console.log(1);

const messages = ['Bash!', 'Boom!'];
const boomTimer = setTimeout((message1, message2) => {
	console.log(2);
	console.log(message1);
	console.log(message2);
}, 2000, ...messages);
//clearTimeout(boomTimer);
console.log(3);

const interval = setInterval(() => {
	console.log(new Date());
}, 1000);

const timer = setTimeout(() => {
	clearInterval(interval);
}, 5000);

console.log(interval);
console.log(timer);

function pizzaTimer(milisecond) {
	const end = new Date().getTime() + milisecond;
	const interval = setInterval(() => {
		console.log(
			new Intl.DateTimeFormat('ru-RU', {
				minute: 'numeric',
				second: 'numeric'
			}).format(end + 100 - new Date())
		);
	}, 1000);
	setTimeout(() => {
			clearInterval(interval);
			console.log('\u{1F355}!!!');
	}, milisecond);
};
pizzaTimer(5000);

let count = 0;

const intervalId = setInterval(function() {
  console.log(++count);
  if (count >= 5) {
    clearInterval(intervalId);
  }
}, 1000);

const Book = function(title, author) {
	this.author = author;
	this.title = title;
	this.isRead = false;
}
Book.prototype.read = function() {
	this.isRead = true;
}
Book.prototype.cover = 'Paper';
const lordOfTheRing = new Book('Lord of the ring', 'Tolkien');
lordOfTheRing.read()
console.log(lordOfTheRing);
console.log(lordOfTheRing.cover);
console.log(lordOfTheRing.hasOwnProperty('cover'));
console.log(lordOfTheRing.hasOwnProperty('author'));

console.log(lordOfTheRing.__proto__);
console.log(lordOfTheRing.__proto__ === Book.prototype);
console.log(Book.prototype.isPrototypeOf(lordOfTheRing));
console.log(Book.prototype.isPrototypeOf(Book));

Array.prototype.first = function() {
	
}

const a = [5]
a.first
*/
/* 
	Реализовать на функциях и прототипах корзину товаров с методами
		- Добавить товар
		- Увеличить число товаров
		- Уменьшить число товаров (удалить если их 0)

const product = { id: 1, name: 'Bread', count: 1 }
const product1 = { id: 2, name: 'Jam', count: 1 }

const Cart = function() {
	this.products = [];
}
Cart.prototype.addProduct = function(product) {
	if (this.products.find(product => product.id === product.id)) {
		return;
	}
	this.products.push(product)
}
Cart.prototype.increaseAmount = function(id) {
	this.products = this.products.map(product => {
		if (product.id == id) {
			product.count++;
			return product;
		}
		return product;
	})
}
Cart.prototype.decreaseAmount = function(id) {
	this.products = this.products.map(product => {
		if (product.id == id) {
			product.count--;
			return product;
		}
		return product;
	}).filter(product => product.count > 0);
}

const cart = new Cart()
cart.addProduct(product)
cart.increaseAmount(1)
cart.decreaseAmount(1)
cart.decreaseAmount(1)
const cart2 = new Cart()
cart2.addProduct(product1)
cart2.increaseAmount(2)
console.log(cart)
console.log(cart2)

const Book = function(title, author) {
	this.author = author;
	this.title = title;
	this.isRead = false;
}
Book.prototype.read = function() {
	this.isRead = true;
}

class BookClass {
	isRead = false;
	constructor(title, author) {
		this.author = author;
		this.title = title;
	}

	read() {
		this.isRead = true;
	}
}

const lordOfTheRing = new BookClass('lotr', 'Tolkien');
console.log(lordOfTheRing);
console.log(lordOfTheRing instanceof BookClass);
console.log(lordOfTheRing.__proto__);

const task = {
	title: 'Task1',
	dueTo: new Date('2023/01/01'),

	get isOverdue() {
		return this.dueTo < new Date()
	},

	set isOverdue(isOverdueTask) {
		if (!isOverdueTask) {
			this.dueTo = new Date()
		}
	}
}

console.log(task.isOverdue);
task.isOverdue = true;
console.log(task)

class Task {
	constructor(title, dueDate) {
		this.title = title,
		this.dueDate = dueDate
	}

	get isOverdue() {
		return this.dueTo < new Date();
	}

	set dueDate(date) {
		if (date < new Date()) {
			return;
		}
		this._dueDate = date;
	}
}

const newTask = new Task('Task2', new Date('2023/1/1'));
console.log(newTask.dueDate = new Date('2024/1/1'));
console.log(newTask);

class Test {
	static a = 1;
	static hello() {
		console.log('hello')
	}
	static {
		let b = 5;
		this.a = 5;
	}
}

Test.hello();
console.log(Test.a)

class Car {
	#vin;
	speed;

	constructor() {
		delete this.#vin
	}
	#changeVin() {
		console.log('changed')
	}
	test() {
		this.#changeVin();
	}

	static #field = 3;

	static {
		this.#field = 5;
	}
}

const car = new Car()

car.test()

class User {
	#login;
	#_password;

	constructor(login, password) {
		this.#login = login;
		this.#password = password;
	}

	set #password(pass) {
		this.#_password = pass.split('').reverse().join('');
	}

	get #password() {
		return this.#_password.split('').reverse().join('');
	}

	get login() {
		return this.#login;
	}

	checkPassword(pass) {
		return this.#password === pass;
	}

	changePassword(oldPass, newPass) {
		if (!this.checkPassword(oldPass)) {
			return false;
		}
		this.#password = newPass;
		return true;
	}
}

const user = new User('pasha', '4321')
console.log(user)
console.log(user.login)
console.log(user.checkPassword('4321'))
console.log(user.changePassword('4321', '1234'))
console.log(user)

const User = {
	init(email, password) {
		this.email = email;
		this.password = password;
	},
	log() {
		console.log('Log');
	}
};

const user = Object.create(User);
console.log(user);
user.log();
console.log(user.__proto__ == User);
//user.email = 'a@a.ru';
//user.password = '123';
user.init('a@a.ru', '123')
console.log(user);

const admin = Object.create(user);
console.log(admin);
*/
/* Абстракция VS Инкапсуляция
	- название
	- режисер
	- наш рейтинг
	- длительность
	- страна производства
	- актеры
	- трейлер
	...
*//*
class Film {
	#name;
	#author;
	rating;
	#length;

	constructor(name, author, length) {
		this.#name = name;
		this.#author = author;
		this.#length = length;
	}

	get name() {
		return this.#name;
	}

	get author() {
		return this.#author;
	}

	get length() {
		return this.#length;
	}
}

const film = new Film('Avatar', 'Cameron', 240);
console.log(film)
*//*
const Book = function(title, author) {
	this.title = title;
	this.author = author;
}

Book.prototype.buy = function() {
	console.log('Buy');
}

const AudioBook = function(title, author, lenMin) {
	Book.call(this, title, author);
	this.lenMin = lenMin;
}

AudioBook.prototype = Object.create(Book.prototype);
AudioBook.prototype.constructor = AudioBook; 
AudioBook.prototype.log = function() {
	console.log(`${this.title} - ${this.lenMin}`);
}

const book = new AudioBook('Lord Of The Rings', 'Tolkien', 20 * 60);
book.log();

book.buy()

class Book {
	constructor(title, author){
		this.title = title;
		this.author = author;
	}
	buy = function() {
		console.log('Buy');
	}
}

class AudioBook extends Book {
	constructor(title, author, lenMin) {
		super(title, author);
		this.lenMin = lenMin;
	}
	log() {
		console.log(`${this.title} - ${this.lenMin}`);
	}
}

const book = new AudioBook('Lord Of The Rings', 'Tolkien', 20 * 60);
book.log();
book.buy();

class Book {
	constructor(title, author){
		this.title = title;
		this.author = author;
	}

	info() {
		console.log(`${this.title} - ${this.author}`);
	}
}

const book1 = new Book('Lord Of The Rings', 'Tolkien')
book1.info();

class EBook extends Book {
	constructor(title, author, pages) {
		super(title, author);
		this.pages = pages;
	}

	info() {
		console.log(`${this.title} - ${this.author} - ${this.pages}`);
	}
}

const book2 = new EBook('Lord Of The Rings', 'Tolkien', 100);
book2.info();
*/
/*
	Разработать простую игру, в которой игрок, владеющий мечом, атакует орка.
*//*
class Enemy {
	health;
	constructor(health) {
		this.health = health;
	}

	receiveDamage(damage) {
		this.health = this.health - damage;
		console.log(this.health);
	}
}

class Sword {
	#damage;
	constructor(damage) {
		this.#damage = damage
	}

	strike(enemy) {
		enemy.receiveDamage(this.#damage)
	}
}

const enemy = new Enemy(10);
const sword = new Sword(2);
sword.strike(enemy)
sword.strike(enemy)

class Ork extends Enemy {
	random = Math.round(Math.random() * 10)
	constructor(health) {
		super(health)
	}

	receiveDamage(damage) {
		if (this.random <= 5) {
			this.health = this.health - damage;
			console.log(`Кубик: ${this.random}. Попал! ${this.health}`);
		} else {
			console.log(`Кубик: ${this.random}. Не попал! ${this.health}`);
		}
	}
}
const ork = new Ork(10);
sword.strike(ork)

class Wallet {
	balance = 0;

	add(sum) {
		this.balance += sum;
		return this;
	}

	remove(sum) {
		this.balance -= sum;
		return this;
	}
}

const wallet = new Wallet();
const res = wallet
	.add(100)
	.remove(10)
	.add(10)
console.log(res)

class Builder {
	house = {};

	addRoof() {
		this.house.roof = 'Roof';
		return this;
	}

	addFloor() {
		this.house.floor = 'Floor';
		return this;
	}

	execute() {
		return this.house;
	}
}

const res2 = new Builder()
	.addRoof()
	.addFloor()
	.execute();
console.log(res2);
*/
// Принцип единой ответственности
/*
class Character {
	#inventory = [];
	#health = 10;

	pickItem(item) {
		this.#inventory.push(item);
	}
	
	recieveDamage(damage) {
		this.#health -= damage;
	}
}

class DB {
	save(item) {
		localStorage.setItem('char', item);
	}

	load() {
		//...
	}
}

// Принцип открытости и закрытости

class Treasure {
	value = 0;
}

class Coin extends Treasure {
	value = 1;
}

class Crystal extends Treasure {
	value = 10;
}

class Brilliant extends Treasure {
	value = 20;
}

class Inventory {
	#score;
	pick(treasure) {
			this.#score += treasure.value;
	}
}

// Принцип подстановки Барбары Лисков

class User {
	#role = 'user';

	getRole() {
		return this.#role;
	}
}

class Admin {
	#role = ['user', 'admin'];

	getRole() {
		return this.#role.join(', ');
	}
}

function logRole(user) {
	console.log('Role: ' + user.getRole().toUpperCase())
}

logRole(new User)
logRole(new Admin)

// Принцип разделения интерфейса

class Weapon {
	cost;

	dealDamage() {
		
	}
}

class Rifle extends Weapon {
	strike() {
		// неэфективно
	}

	shoot() {
		// огонь 🔥
		this.dealDamage()
	}
}

class Sword extends Weapon {
	strike() {
		// 🔥
		this.dealDamage()
	}

	shoot() {
		// невозможно
	}
}

// Принцип инверсии зависимостей

class DB {
	save(items) {
		// Save
	}
}

class MongoDB extends DB {
	// ...
}

class ToDoList {
	items = [1, 2, 3]
	db = new DB();
	constructor(db) {
		
	}
	saveToDb() {
		this.db.save(this.items)
	}
}
	
function req(id) {
	const request = new XMLHttpRequest();
	request.open('GET', 'https://dummyjson.com/products/' + id);
	request.send();

	request.addEventListener('load', function() {
		const data = JSON.parse(this.responseText);
		console.log(data)
	});
}

req(1);
req(2);
req(3);
req(4);
req(5);
req(6);

console.log('end');

const request = new XMLHttpRequest();
request.open('GET', 'https://dummyjson.com/products/');
request.send();

request.addEventListener('load', function() {
	//const data = JSON.parse(this.responseText);
	//console.log(data.products[0].price);
	const { products } = JSON.parse(this.responseText);
	/*
	let sum = 0;
	for (let i = 0; i < data.products.length; i++) {
		sum += data.products[i].price;
	}
	console.log(sum / data.products.length);
	*//*
	const sum = products.reduce((acc, product) => acc += product.price, 0);
	console.log(sum / products.length);
});

const request = new XMLHttpRequest();
request.open('GET', 'https://dummyjson.com/products/');
request.send();

request.addEventListener('load', function() {
	const { products } = JSON.parse(this.responseText);
	console.log(products);

	const request = new XMLHttpRequest();
	request.open('GET', 'https://dummyjson.com/products/' + products[0].id);
	request.send();

	request.addEventListener('load', function() {
		const data = JSON.parse(this.responseText);
		console.log(data);

		const request = new XMLHttpRequest();
		request.open('GET', 'https://dummyjson.com/products/' + products[1].id);
		request.send();

		request.addEventListener('load', function() {
			const data = JSON.parse(this.responseText);
			console.log(data);
		});
	});
});

fetch('https://dummyjson.com/products/1')
	.then((response) => response.json())
	.then((data) => {
		console.log(data);
	});

fetch('https://dummyjson.com/products')
	.then(response => response.json())
	.then(({ products }) => {
		console.log(products);
		return fetch('https://dummyjson.com/products/' + products[0].id)
	})
	.then(response => response.json())
	.then(data => {
		console.log(data);
	});

fetch('https://dummyjsons.com/productss')
	.then(
		response => {
			console.log(response);
			return response.json()//,
		//error => console.log(error)
	})
	.then(({ products }) => {
		console.log(products);
		return fetch('https://dummyjson.com/products/' + products[0].id)
	}//,
	//error => console.log(error)
	)
	.then(response => response.json())
	.then(data => {
		console.log(data);
	})
	.catch(error => console.log(error));

fetch('https://dummyjsons.com/productss')
	.then(
		response => {
			console.log(response);
			return response.json()//,
		//error => console.log(error)
	})
	.then(({ products }) => {
		console.log(products);
		return fetch('https://dummyjson.com/products/' + products[0].id)
	}//,
	//error => console.log(error)
	)
	.then(response => response.json())
	.then(data => {
		console.log(data);
	})
	.catch(error => console.log(error))
	.finally(() => {
		console.log('Finally')
	});

function createSelect(array) {
	const el = document.querySelector('.filter')
	el.innerHTML = `<select> 
		${array.map(arrEl => `<option value=${arrEl}>${arrEl}</option>`)}
	</select>`
}

function getCategories() {
	fetch('https://dummyjson.com/products/categories')
	.then(response => response.json())
	.then(data => createSelect(data))
	.catch(error => console.error(`Ошибка: ${error}`));
}

getCategories()

fetch('https://dummyjson.com/products')
	.then(
		response => {
			if (!response.ok) {
				throw new Error(`Is error ${response.status}`)
			}
			return response.json()
	})
	.then(({ products }) => {
		console.log(products);
		return fetch('https://dummyjson.com/products/' + products[0].id)
	})
	.then(response => {
		if (!response.ok) {
			throw new Error(`Is error ${response.status}`)
		}
		response.json()
	})
	.then(data => {
		console.log(data);
	})
	.catch(error => {
		const el = document.querySelector('.filter')
		el.innerHTML = error.message
	});

function getData(url, errorMessage, method = 'GET') {
	return fetch(url, {
		method
	})
		.then(
			response => {
				if (!response.ok) {
				throw new Error(`${errorMessage} ${response.status}`)
			}
			return response.json()
			}
		)
}

getData('https://dummyjson.com/products', 'Can not get products')
	.then(({ products }) => {
		console.log(products);
		return getData('https://dummyjson.com/products/' + products[0].id, 'Can not get product')
	})
	.then(data => {
		console.log(data);
	})
	.catch(error => {
		const el = document.querySelector('.filter')
		el.innerHTML = error.message
	});
	
let promise = new Promise((resolve, reject) => {
  resolve('Resolved');
});

promise.then(value => {
  console.log(value);
  return 'Then Returned';
}).finally(() => {
  console.log('Finally Executed');
}).then(value => {
  console.log(value);
});

console.log(1);

setTimeout(() => { 
	console.log(2);
}, 0);
Promise.resolve(3).then((res) => console.log(res))

console.log(4);

const prom = new Promise((resolve, reject) => {
	if (new Date() < new Date('01/01/2026')) {
		reject(new Error('Error'));
	}
	resolve('Success');
});

prom
	.then(data => console.log(data))
	.catch(error => console.log(error))

function timeout(sec) {
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve();
		}, sec * 1000)
	})
}

timeout(1)
	.then(() => {
		console.log(1);
		return timeout(1);
	})
	.then(() => {
		console.log(1);
		return timeout(1);
	})
	.then(() => {
		console.log(1);
		return timeout(1);
	})
	.then(() => {
		console.log(1);
	})

function myFetch(url) {
	return new Promise((resolve, reject) => {
		const request = new XMLHttpRequest();
		request.open('GET', url);
		request.send();

		request.addEventListener('load', function() {
			if (this.status > 400) {
				reject(new Error(this.status));
			};
			resolve(this.responseText);
		})

		request.addEventListener('error', function() {
			reject(new Error(this.status));
		})

		request.addEventListener('timeout', function() {
			reject(new Error('Timeout'));
		})
	})
}

myFetch('https://dummyjson.com/productss')
	.then(data => console.log(data))
	.catch(err => console.error(err))

async function getProducts() {
	//fetch('https://dummyjson.com/products')
		//.then(response => response.json())
		//.then(data => console.log(data))
	try {
		const productsResponse = await fetch('https://dummyjson.com/products');
		if (!productsResponse.ok) {
			throw new Error(productsResponse.status)
		}
		const { products } = await productsResponse.json();
		console.log(products);

		const productResponse = await fetch('https://dummyjson.com/products/' + products[0].id);
		const product = await productResponse.json();
		console.log(product);
	} catch(e) {
		console.log(e);
	} finally {
		console.log('Finally')
	}
}

try {
	const a = 5;
	a = 4;
} catch(e) {
	console.error(e)
}

getProducts();
console.log('End')
*/
/*
	Получить геолокацию пользователя через
	navigator.geolocation.getCurrentPosition() (WEB API)
	и по координатам определить город, отправив запрос:
	https://api.bigdatacloud.net/data/reverse-geocode-client?
	latitude=00&longitude=00
*/
	//Мой вариант
	/*
function success(pos) {
	const crd = pos.coords;

	console.log('Your current position is:');
	console.log(`Latitude: ${crd.latitude}`);
	console.log(`Longitude: ${crd.longitude}`);

	function myRequest(url) {
		return new Promise((resolve, reject) => {
			const request = new XMLHttpRequest();
			request.open('GET', url);
			request.send();

			request.addEventListener('load', function() {
				if (this.status > 400) {
					reject(new Error(this.status));
				};
				resolve(this.responseText);
			})
		})
	}

	myRequest(`https://api.bigdatacloud.net/data/reverse-geocode-client?
		latitude=${crd.latitude}&longitude=${crd.longitude}`)
		.then(data => console.log(data))
}

navigator.geolocation.getCurrentPosition(success)
*/
	//Правильный вариант
/*
function getMyCoordinates() {
	return new Promise((resolve, reject) => {
		navigator.geolocation.getCurrentPosition(
			({ coords }) => {
				resolve({ 
					latitude: coords.latitude, 
					longitude: coords.longitude 
				});
			},
			 (err) => {
				reject(err);
			 }
		);
	});
}


async function getMyCity() {
	try {
		const { latitude, longitude } = await getMyCoordinates();
		const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}`);
		if (!response.ok) {
			throw new Error(response.status)
		}
		const data = await response.json();
		console.log(data.city)
	} catch(e) {
		console.error(e)
	}
}

getMyCity();


class ProductRepository {
	async getProducts() {
		const response = await fetch('https://dummyjson.com/products');
		console.log(await response.json());
	}
}

const repo = new ProductRepository()
repo.getProducts()

const asyncArrow = async () => {
	try {
		const response = await fetch('https://dummyjson.com/products');
		const data = await response.json();
		return data;
	} catch(e) {
		console.error(e);
		throw e;
	}	
}
console.log('1');
asyncArrow()
	.then(data => {
		console.log(data)
	})
	.catch(e => console.error(e))
	.finally(() => console.log('2'));

(async () => {
	console.log(1);
	const res = await asyncArrow();
	console.log(res);
	console.log('2');
})();

async function getAllProducts() {
	const response = await fetch('https://dummyjson.com/products');
	return response.json();
}

async function getProduct(id) {
	const response = await fetch('https://dummyjson.com/products/' + id)
	return response.json();
}

async function getProductError(id) {
	const response = await fetch('https://dummyjson.com/products/' + id)
	return response.json();
}

async function main() {
	const { products } = await getAllProducts();
	const res = await Promise.all(products.map(product => getProduct(product.id)))
		//[
		// getProduct(1),
		// getProduct(2),
		// getProduct(3),
	//]
//);
	console.log(res)
	// for (const product of products) {
	// 	const res = await getProduct(product.id);
	// 	console.log(res);
	// }
}

main();

async function getProduct(id) {
	const response = await fetch('https://dummyjson.com/products/' + id)
	return response.json();
}

async function getProductError(id) {
	const response = await fetch('https://dummyjsons.com/products/' + id)
	return response.json();
}

async function main() {
	// const res1 = await Promise.all([
	// 	getProduct(1),
	// 	getProduct(2),
	// ]);
	// console.log(res1);
	// const res2 = await Promise.allSettled([
	// 	getProduct(1),
	// 	getProductError(2),
	// ]);
	// console.log(res2);
	const res3 = await Promise.race([
		getProductError(1),
		getProduct(2),
	]);
	console.log(res3);
}

main();

async function main() {
	const res = await fetch('https://dummyjson.com/auth/login', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			username: 'emilys',
			password: 'emilyspass',
		})
	});
	const data = await res.json();
	console.log(data);
}

main();
*/
/*
async function getAllProducts() {
	const response = await fetch('https://dummyjson.com/products')
	return response.json()
}

async function getProduct(id) {
	const response = await fetch('https://dummyjson.com/products/' + id)
	return response.json()
}

async function main() {
	const { products } = await getAllProducts()
	//const res = await Promise.all(products.map(product => getProduct(product.id)))
	//console.log(res)
	const res1 = await Promise.all([
		getProduct(3),
		getProduct(5),
	])
	console.log(res1)
	console.log(res1[0].title)
	console.log(res1[1].title)
}

main()
*/
// const wrapper = document.querySelector('.wrapper');

// async function getFact() {
// 	const response = await fetch('https://catfact.ninja/fact');
// 	return response.json();

// }

// async function generate() {
// 	try {
// 		wrapper.innerHTML = '';
// 		const data = await Promise.all([
// 			getFact(),
// 			getFact(),
// 			getFact(),
// 		]);
// 		for (const el of data) {
// 			const element = document.createElement('div');
// 			element.innerHTML = `${el.fact}`;
// 			wrapper.appendChild(element);
// 		}
// 	} catch(e) {
// 		console.error(e)
// 	}
// }
/* DOM */
/*
console.log(document);
console.log(document.head);
console.log(document.body);

const el = document.querySelector('.wrapper');
console.log(el);

const el2 = document.querySelectorAll('meta');
console.log(el2);
const el3 = document.getElementsByClassName('wrapper');
console.log(el3);
const el4 = document.getElementsByTagName('meta');
console.log(el4);

const button = document.createElement('button');
button.innerHTML = 'тест'

const button2 = document.createElement('button');
button2.innerHTML = 'тест2'

const button3 = document.createElement('button');
button3.innerHTML = 'тест3'

const button4 = document.createElement('button');
button4.innerHTML = 'тест4'

el.append(button);
el.prepend(button2);
el.before(button3);
el.after(button4);

function generate() {
	el.remove()
}
	
function generate(event) {
	console.log(event.target.getBoundingClientRect());

	console.log(`X offset: ${window.pageXOffset}`);
	console.log(`Y offset: ${window.pageYOffset}`);
	console.log(`clientWidth: ${document.documentElement.clientWidth}`);
	console.log(`clientHeight: ${document.documentElement.clientHeight}`);

	const el = document.querySelector('.down');
	const rect = el.getBoundingClientRect()

	window.scrollTo({
		left: window.pageXOffset + rect.left,
		top: window.pageYOffset + rect.top,
		behavior: 'smooth'
	});
}

const button = document.querySelector('.button');
const inner = document.querySelector('.inner');
const wrapper = document.querySelector('.wrapper');

button.addEventListener('click', function (event) {
	console.log('button');
	console.log(event.target);
	console.log(event.currentTarget);
	this.style.backgroundColor = "purple";
});

inner.addEventListener('click', function (event) {
	console.log('inner');
	console.log(event.target);
	console.log(event.currentTarget);
	this.style.backgroundColor = "blue";
	//event.stopPropagation();
});

wrapper.addEventListener('click', function (event) {
	console.log('wrapper');
	console.log(event.target);
	console.log(event.currentTarget);
	this.style.backgroundColor = "green";
}, true);

wrapper.addEventListener('click', function (event) {
	console.log('wrapper');
	console.log(event.target);
	console.log(event.currentTarget);
	this.style.backgroundColor = "green";
});

const wrapper = document.querySelector('.wrapper');

for (let i = 0; i < 100; i++) {
	const el = document.createElement(`div`);
	el.innerHTML = `User id ${i}`;
	el.setAttribute('data-id', i)
	// el.addEventListener('click', () => {
	// 	console.log(`Deleted user ${i}`);
	// })
	wrapper.append(el);
}

wrapper.addEventListener('click', (e) => {
	const i = e.target.getAttribute(`data-id`);
	console.log(`Deleted user ${i}`);
})
	
const wrapper = document.querySelector('.wrapper');
console.log(wrapper);

const inner = document.querySelector('.inner');
const button = document.querySelector('.button');
console.log(inner);
console.log(inner.childNodes);
console.log(inner.children);

console.log(inner.parentElement);
console.log(inner.parentNode);

console.log(button.closest('.wrapper'))

console.log(button.previousElementSibling)
console.log(button.previousSibling)
console.log(button.nextElementSibling)
console.log(button.nextSibling)

console.log(button.parentElement.children)

document.addEventListener('DOMContentLoaded', function(e) {
	console.log('DOMContentLoaded');
	console.log(e);
})

window.addEventListener('load', function(e) {
	console.log('load');
	console.log(e);
})

window.addEventListener('beforeunload', function(e) {
	e.preventDefault();
	e.returnValue = '';
})
	// Упражнение
const wrapper = document.querySelector('.wrapper');

for (let i = 0; i < 100; i++) {
	const el = document.createElement('div');
	el.innerHTML = i;
	wrapper.append(el);
}

function search(event) {
	const inputValue = event.target.value;
	for (const el of [...wrapper.children]) {
		if (el.innerHTML.includes(inputValue)) {
			el.classList.add('yellow');
			continue;
		}
		el.classList.remove('yellow')
	}
}
*/
