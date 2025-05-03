var tagMeal = [];
var tagStyle = [];
var tagDiet = [];
var tagHero = [];
var tagKeyword = [];
var base = 1;
var recipe = {};
const root = document.querySelector(':root');

//Tauri API
const {readDir, exists, readTextFile, writeTextFile} = window.__TAURI__.fs;
const {getCurrentWindow} = window.__TAURI__.window;
const {WebviewWindow} = window.__TAURI__.webviewWindow;

//indexedDB handler
function dbrequest(callback, read = 'readonly'){
	let req = indexedDB.open('datalist');
	req.onsuccess = function(event){
		const db = event.target.result;
		const trans = db.transaction(['recipelist'], read);
		callback(db, trans);
	}
	req.onupgradeneeded = (event)=>{
		const db = event.target.result;
		if (!db.objectStoreNames.contains('recipelist')){
			db.createObjectStore('recipelist', {keyPath:'title'});
		}
	}
	req.onerror = function(event){
		console.error('error during Database request:', event);
	}
}

//Tauri Handlers
async function WindowHandler(title){
	let label = title.replace(/ /g,'_')
		.replace(/,/g,'_')
		.replace(/&/g,'_n_')
		.replace(/'/g,'');
	let win = await WebviewWindow.getByLabel(label);
	if (win){
		win.setFocus();
	} else {
			let win = new WebviewWindow(label, {
				url:`Recipe.html`,
				title: title,
				width: 800,
				height: 600,
				resizable: true,
			});
			win.once('tauri://error', (e)=>{
				console.error("Oops! We broke a Window:", e);
			});
	}
}

//HTML Handlers
async function recipeData(){
	let title = await getCurrentWindow().title();
	
	let s = document.createElement('script');
	s.setAttribute('onload', 'Serve();');
	try {
		let script = await readTextFile(`${localStorage.filepath}/recipes/${title}/Recipe.js`);
		s.innerHTML = script;
		dbrequest((db, trans)=>{
			let store = trans.objectStore('recipelist').get(title);
			store.onsuccess = ()=>{
				recipe = store.result;
				document.body.append(s);
			};
		});
	} catch(error) {
		console.log(error);
		let db = document.createElement('img');
			db.setAttribute('src','./img/Deathbox.gif');
			db.setAttribute('height','100%');
		document.getElementById('ingredient-container').append(db);
		
		var dh = document.createElement('h1');
			dh.innerHTML = 'Oops! Recipe missing!<br><br>';
			dh.append('If all else fails... Make spaghetti');
		document.getElementById('ingredient-container').append(dh);
	}
}

class Frac extends HTMLElement{
	constructor(b){
		super();
		this.setAttribute('base', b);
	}
	connectedCallback(){
	}
}
class Wt extends HTMLElement{
	constructor(){
		super();
		this.setAttribute('base', b);
	}
	connectedCallback(){
	}
}
customElements.define('measure-imperial', Frac, {extends:'span'});
customElements.define('measure-metric', Wt, {extends:'span'});

class List {
	constructor(t){
		
	}
	label(t, n, h){ // Heading label
		var head = document.createElement('h3');
		head.innerHTML = t;
		if (n != null){
			var nr = document.createElement('note-ref');
			nr.innerHTML = n;
			head.append(nr);
		}
		this.list.append(head);
	}
	add(i){ // Create li
		this.active = document.createElement('li');
		if (i != null){
			this.active.setAttribute('value', i);
		}
		this.list.append(this.active);
	}
	write(t){ // Add paragraph to li
		var n = document.createElement('p');
		n.innerHTML = t;
		this.active.append(n);
	}
	sub(t){ // Create Sub-list in li
		if (this.sublist == null){
			this.sublist = document.createElement('ul');
			this.active.append(this.sublist);
		}
		this.inset = document.createElement('li');
		this.inset.innerHTML = t;
		this.sublist.append(this.inset);
	}
}
// Constructor Classes
class header {//Header contains title, summary and recipe image
	constructor(t, m, s){
		this.title = recipe.title;
		this.meal = recipe.type;
	
	//Set Favicon & Title
		let svg = `../../img/${this.meal}.svg`;
		document.title = t;
		let head = document.querySelector('head');
		let fav = document.createElement('link');
			fav.setAttribute('rel','shortcut icon');
			fav.setAttribute('href',svg);
		head.append(fav);
		let baseURL = document.createElement('base');
		baseURL.href = `#{localStorage.filepath}/recipes/${this.title}/`;
		head.append(baseURL);
		
	//Set Theme
		const bg = getComputedStyle(root).getPropertyValue('--' + this.meal + 'B');
		const tc = getComputedStyle(root).getPropertyValue('--' + this.meal + 'T');
		root.style.setProperty('--headerBG', bg);
		root.style.setProperty('--infoBG', bg + '85');
		root.style.setProperty('--text', tc);
		
	//Create Content
		this.summary = document.createElement('div');
		this.summary.setAttribute('class', 'summary');
		
		let b = document.createElement('header');
			b.setAttribute('class','recipeHeader');
		let h = document.createElement('h1');
			h.innerHTML = this.title;
		
		let i = document.createElement('img');
			i.setAttribute('class', 'recipeImage');
		if (recipe.image){
			let blob = new Blob([recipe.image], {type:'image/webp'});
			let imageURL = URL.createObjectURL(blob);
			i.src = imageURL;
		} else {
			i.src = svg;
		}
		
		i.onerror = function(){this.onerror = false; this.src = svg;};
		
		document.body.prepend(b);
		b.appendChild(this.summary);
		this.summary.appendChild(h);
		b.appendChild(i);
		
		if (s != null){
			this.add(s);
		}
	}
	add(s){//Add paragraph to summary
		var p = document.createElement('p');
		p.innerHTML = s;
		this.summary.append(p);
	}
}

class info {//Sections containing recipe info
	constructor(t, n){//Create Info Section
		switch(t){
			case 'Style':
				if(recipe['tag-style'][0]){
					this.container = document.getElementById('info-container');
					this.list = document.createElement('span');
					this.list.setAttribute('class', 'info');
					
					var a = document.createElement('strong');
					a.innerHTML = t;
					
					this.container.append(this.list);
					
					this.list.append(a);
					this.add(recipe['tag-style'][0]);
				}
			break;
			default:
				this.container = document.getElementById('info-container');
				
				this.list = document.createElement('span');
				this.list.setAttribute('class', 'info');
				
				var a = document.createElement('strong');
				a.innerHTML = t;
				
				this.container.append(this.list);
				
				this.list.append(a);
				if (n != null){
					this.add(n);
				}
		}
	}
	add(t){// Add line to info
		let v = document.createElement('div');
		v.innerHTML = t;
		this.list.append(v);
	}
}

class serving extends info{//adjusts serving yield of recipe
	constructor(t, b, n){
		super(t);
		let v = document.createElement('div');
		this.list.append(v);
		let i = document.createElement('input');
		i.setAttribute('type','number');
		i.setAttribute('onfocus','this.select()');
		i.setAttribute('name','scale');
		i.setAttribute('id','scale');
		i.setAttribute('class', 'serve-scale');
		i.setAttribute('onchange','Serve(this.value);');
		base = b;
		i.value = base;
		
		let s = document.createElement('label');
		s.setAttribute('for','scale');
		s.innerHTML = n;
		
		v.append(i, s);
	}
}

class ingredient extends List{ //Recipe Ingredient List in new column
	constructor(t, n){
		super(t);
		this.container = document.getElementById('ingredient-container');

		this.group = document.createElement('div');
		this.group.setAttribute('class', 'ingredient-group');
		this.container.append(this.group);
		
		if(t != null){
			var h = document.createElement('h4');
			h.innerHTML = t;
		
			if (n != null){
				var nr = document.createElement('note-ref');
				nr.innerHTML = n;
				h.append(nr);
			}
			this.group.append(h);
		}
		
		this.list = document.createElement('ul');
		this.list.setAttribute('class', 'ingredient-list');
		this.group.append(this.list);
	}
	add(a, b, c){ //Add list item, and note if Applicable
		let t = null, n = NaN, note = null;
		switch(typeof(a)){
			case 'number':
				n = a;
				t = b;
				note = c;
			break;
			default:
				t  = a;
				note = b;
		}
		super.add();
		var c = document.createElement('input');
		c.setAttribute('type','checkbox');
		this.active.append(c);
		if (!isNaN(n)){
			let p = document.createElement('span');
			p.setAttribute('base', n);
			switch(t.substring(0,2)){
				case 'g ':
				case 'ml':
				case 'mm':
					p = document.createElement('measure-metric');
					p.setAttribute('base', n);
				break;
				default:
					p = document.createElement('measure-imperial');
					p.setAttribute('base', n);
			}
			p.innerHTML = n;
			this.active.append(p);
		}
		var p = document.createElement('span');
		this.active.append(p);
		p.innerHTML = t;
		
		if (note != null){
			var nr = document.createElement('note-ref');
			nr.innerHTML = ', ' + note;
			this.active.append(nr);
		}
	}
}

class method extends List{ //Recipe Method List in new column
	constructor(t){
		super(t);
		this.container = document.getElementById('method-container');

		this.group = document.createElement('div');
		this.group.setAttribute('class', 'method-group');
		
		this.container.append(this.group);
		
		this.list = document.createElement('ol');
		this.list.setAttribute('class', 'method-list');
		
		this.group.append(this.list);
		if (t != null){
			this.label(t);
		}
	}
	add(t, i){ //Add method step (with checkbox)
		super.add(i);
		var m = this.active;
		
		if (i != null){
			m.setAttribute('style','counter-set: item ' + i);
		}		
		
		var c = document.createElement('input');
		c.setAttribute('type','checkbox');
		m.append(c);
		
		this.active = document.createElement('label');
		this.active.innerHTML = t;
		m.append(this.active);
	}
	sub(t, i){
		if (this.sublist == null){
			this.sublist = document.createElement('ol');
				this.sublist.setAttribute('class','method-list');
			this.active.parentElement.append(this.sublist);
		}
		
		var m = document.createElement('li');
		var c = document.createElement('input');
			c.setAttribute('type','checkbox');
		
		var l = document.createElement('label');
			l.innerHTML = t;
			
		this.sublist.append(m);
		m.append(c);
		m.append(l);
	}
}

class notes extends List { //Recipe Notes Section
	constructor(t){
		super('notes');
		this.container = document.createElement('div');
		this.container.setAttribute('class','notes-container');
		document.body.append(this.container);
		
		var h = document.createElement('h2');
		if (t != null) {
			h.innerHTML = t;
		} else {
			h.innerHTML = 'Notes:';
		}
		this.container.append(h);
		
		this.list = document.createElement('ol');
		this.container.append(this.list);
	}
	add(t, i){
		super.add(i);
		this.write(t);
		if (this.sublist != null){
			delete this.sublist;
		}
	}
	write(t){
		super.write(t);
		if (this.sublist != null){
			delete this.sublist;
		}
	}

	// Prebuilds
	phyllo() {
		this.add('Notes on Phyllo Pastry:');
			this.sub('Be sure to thaw the phyllo pastry in the fridge overnight. If thawed at room temperature, the pastry will collect moisture and become sticky and unusable. Be patient, if you try to separate the sheets while they are too cold, they will crack. Once removed from the fridge, allow 2 hours to reach room temperature.');
			this.sub('When handling pastry, keep your hands as dry as possible. When removed from the packaging the phyllo will dry out very quickly, so be sure to cover the unrolled sheets with a sheet of baking paper covered by a damp towel to keep it moist. Remove one sheet at a time as needed and cover the remainder.');
			this.sub('Cut phyllo sheets, if necessary, with a pair of scissors or a pizza cutter. If you tear a piece of phyllo by mistake, don’t worry. You can patch pieces together to use in a middle layer of the pastry and this will rarely, if ever, show in the final product.');
			this.sub('As soon as you use the quantity of phyllo dough you need, roll up any remaining sheets with the original protective paper and cover them carefully with waxed paper and plastic wrap to keep air out. The unused phyllo can be stored in the refrigerator for a week or so. Refreezing is also ok and it will last sealed in the freezer for about 3 months.');
			this.sub('Phyllo packets are oftened labelled #4, #7 or #10. These numbers indicate the thickness of the sheets, the smaller the number, the thinner the sheet. Thicker sheets are less delicate and easier to work with, but need more butter or olive oil as they are more prone to becoming hard and brittle as they bake. It is not absolutely essential to get the number suggested in the recipe, but be wary of the differences in the finished texture of the dish. Thicker sheets will bake crispier and more golden brown in colour, which can add an odd look and mouthfeel to some more delicate desserts.');
	}
	eggs() {
		this.add('The industry standard in Australia and the US for "Large Eggs" is 50 - 55g each. Each egg consist of:');
			this.sub('~10% shell (45 - 52g per egg excluding the shell)');
			this.sub('~26% yolk (13 - 14g per egg yolk)');
			this.sub('~63% white (32 - 35g per egg white)');
			this.write('If you are not using industry standard eggs, simply match their total weight to that required in the recipe. If you need to use a partial egg to make up the weight, simply crack and whisk the eggs together, then pour into a bowl to measure out what you need.');
	}
	prawns() {
		this.add('Notes on Prawns:');
			this.sub('Raw prawns hang straight by the trail, perfectly cooked prawns form a “C” and overcooked prawns will curl into a tight “O”. Overcooked prawns have a rubbery texture and are not nice – so don’t do it!');
	}
	soySauce() {
		this.add('Notes on Soy Sauce:');
			this.sub('<strong>Light Soy Sauce</strong> is saltier and lighter in colour than all-purpose soy sauce and will be labelled as "light soy sauce". It is available in most large supermarkets like Coles and Woolworths in Australia, and can often be substituted with all-purpose soy sauce.');
			this.sub('<strong>Dark Soy Sauce</strong> is much darker and has a more intense flavour than all-purpose soy sauce and will be labelled as "dark soy sauce". While this sauce can often be substituted with all-purpose, the dish will lack the dark colouring dark soy sauce usually brings. Light soy sauce is often a poor substitute in most dishes, due to the difference in flavour.');
	}
	shaoxing() {
		this.add('Shaoxing wine is a type of rice wine for cooking essential in much Chinese cooking. It’s a secret ingredient that makes recipes truly taste like what you get at Chinese restaurants. Chinese restaurants use it by the gallon in everything from stir fry sauces to soup broths, marinades and wontons!');
			this.write('The best substitutes for Shaoxing Wine / Chinese Cooking Wine are as follows, in descending order:');
				this.sub('<strong>Dry Sherry:</strong> That’s right, just every day cheap and cheerful dry sherry');
				this.sub('<strong>Mirin:</strong> A Japanese sweet cooking wine. If you use this, omit or reduce sugar called for in the recipe because Mirin is much sweeter than Chinese Cooking Wine. If there’s no sugar to omit, that’s fine, just know that the sauce will be a bit sweeter;');
				this.sub('<strong>Cooking Sake:</strong> Japanese Rice Wine – this is a bit lighter in flavour than Chinese cooking wine, but is an acceptable substitute');
	}
	syrup(){
		this.add('Syrups / Sauces:');
			this.sub(lnk('Buttermilk Syrup'));
			this.sub(lnk('Lemon Sauce'));
			this.sub(lnk('Caramel Sauce'));
			this.sub(lnk('Bourbon Caramel Sauce'));
	}
	frosting(){
		this.add('Frosting Options:');
			this.sub(lnk('Vanilla Buttercream Frosting'));
			this.sub(lnk('Chocolate Buttercream Frosting'));
			this.sub(lnk('Chocolate Ganache'));
			this.sub(lnk('Chocolate Mirror Glaze'));
			this.sub(lnk('Secret Frosting'));
	}
	cakePans(){
		this.add('Use the following as a guide for bake times and cake size in different sized pans:')
			this.sub('2 x 20cm pans - 30 minutes, 4cm layers');
			this.sub('3 x 20cm pans - 23 minutes, 2.5cm layers');
			this.sub('2 x 23cm pans - 27 minutes, 2.9cm layers');
			this.sub('2 x 15.25cm pans (Half Batch) - 25 minutes, 3.3cm layers');
			this.sub('23 x 33cm rectangular pan - 30 minutes, 3cm layer');
			this.write('All pans should be greased and lined with baking paper.');
	}
	bakingPowder(){
		this.add('If baking powder has been sitting in the cupboard for a while, it can go bad even before its expiry date. To check your powder:');
			this.sub('Place &frac12; tsp baking powder in a small bowl and pour over &frac14; cup boiling water.');
			this.sub('If the powder is good, it will bubble energetically as you pour. <note-ref>The bubbles will subside quickly once you finish pouring.</note-ref>');
			this.sub('If the powder doesn’t foam, it’s dead. Throw it away and get another.')
	}
}

class nutrition{ //Recip Nutrition Table
	
	constructor(){
		this.container = document.createElement('div');
		this.container.setAttribute('class', 'nutrition-container');
		this.energy = {
			get cals(){return 2000},
			set cals(v){this.v = `${v}cals`; this.rdi = `${Math.round(v / this.cals * 100)}%`},
			get kJ(){return 8368},
			set kJ(v){this.v = `${v}kJ`; this.rdi = `${Math.round(v / this.kJ * 100)}%`},
		};
		this.protein = {
			get g(){return 50},
			set g(v){this.v = `${v}g`; this.rdi = `${Math.round(v / this.g * 100)}%`},
			set mg(v){this.g = v / 1000},
		}
		this.fat = {
			get g(){return 65},
			set g(v){this.v = `${v}g`; this.rdi = `${Math.round(v / this.g * 100)}%`},
			set mg(v){this.g = v / 1000},
		};
		this.sfat = {
			get g(){return 20},
			set g(v){this.v = `${v}g`; this.rdi = `${Math.round(v / this.g * 100)}%`},
			set mg(v){this.g = v / 1000},
		}
		this.tfat = {
			set g(v){this.v = `${v}g`;},
			set mg(v){this.g = v / 1000},
		}
		this.chol = {
			get mg(){return 300},
			set g(v){this.mg = v * 1000},
			set mg(v){this.v = `${v}mg`; this.rdi = `${Math.round(v / this.mg * 100)}%`},
		};
		this.carbs = {
			get g(){return 290},
			set g(v){this.v = `${v}g`; this.rdi = `${Math.round(v / this.g * 100)}%`},
			set mg(v){this.g = v / 1000},
		}
		this.sugar = {
				get g(){return 120},
				set g(v){this.v = `${v}g`; this.rdi = `${Math.round(v / this.g * 100)}%`},
				set mg(v){this.g = v / 1000},
		}
		this.fibre = {
			get g(){return 25},
			set g(v){this.v = `${v}g`; this.rdi = `${Math.round(v / this.g * 100)}%`},
			set mg(v){this.g = v / 1000},
		}
		this.Na = {
			get mg(){return 2424},
			set g(v){this.mg = v * 1000},
			set mg(v){this.v = `${v}mg`; this.rdi = `${Math.round(v / this.mg * 100)}%`}
		}
		this.Fe = {
			get mg(){return 18},
			set g(v){this.mg = v * 1000},
			set mg(v){this.v = `${v}mg`; this.rdi = `${Math.round(v / this.mg * 100)}%`},
		}
		this.Ca = {
			get mg(){return 1000},
			set g(v){this.mg = v * 1000},
			set mg(v){this.v = `${v}mg`; this.rdi = `${Math.round(v / this.mg * 100)}%`},
		}
		this.K = {
			get mg(){return 3640},
			set g(v){this.mg = v * 1000},
			set mg(v){this.v = `${v}mg`; this.rdi = `${Math.round(v / this.mg * 100)}%`},
		}
		this.Mg = {
			get mg(){return 400},
			set g(v){this.mg = v * 1000},
			set mg(v){this.v = `${v}mg`; this.rdi = `${Math.round(v / this.mg * 100)}%`},
		}
		this.Mn = {
			get mg(){return 5.5},
			set mg(v){this.v = `${v}mg`; this.rdi = `${Math.round(v / this.mg * 100)}%`},
		}
		this.P = {
			get mg(){return 1000},
			set g(v){this.mg = v * 1000},
			set mg(v){this.v = `${v}mg`; this.rdi = `${Math.round(v / this.mg * 100)}%`},
		}
		this.vitA = {
			get IU(){return 3000},
			set IU(v){this.v = `${v}IU`; this.rdi = `${Math.round(v / this.IU * 100)}%`},
			set mg(v){this.ug = v * 1000},
			set ug(v){this.IU = Math.round(v / 0.3 * 100) / 100},
		}
		this.vitB6 = {
			get mg(){return 1.5},
			set mg(v){this.v = `${v}mg`; this.rdi = `${Math.round(v / this.mg * 100)}%`},
		}
		this.vitB12 = {
			get ug(){return 2.4},
			set ug(v){this.v = `${v}μg`; this.rdi = `${Math.round(v / this.ug * 100)}%`}
		}
		this.vitC = {
			get mg(){return 85},
			set mg(v){this.v = `${v}mg`; this.rdi = `${Math.round(v / this.mg * 100)}%`},
			set g(v){this.mg = v * 1000},
		}
		this.vitD = {
			get ug(){return 10},
			set ug(v){this.v = `${v}μg`; this.rdi = `${Math.round(v / this.ug * 100)}%`},
		}
		this.vitE = {
			get mg(){return 10},
			set mg(v){this.v = `${v}mg`; this.rdi = `${Math.round(v / this.mg * 100)}%`},
		}
		this.vitK = {
			get ug(){return 70},
			set ug(v){this.v = `${v}μg`; this.rdi = `${Math.round(v / this.ug * 100)}%`},
		}
	}
	show() { //Add table to page
		document.documentElement.style.setProperty("--nut",1);
		document.body.append(this.container);
		
		var b = document.createElement('h2');
		b.innerHTML = 'Nutrition:';
		this.container.append(b);

		this.table = document.createElement('table');
		this.table.setAttribute('class', 'nutrition-table');
		this.table.setAttribute('frame','void');
		this.table.setAttribute('rules','rows');
		
		this.container.append(this.table);
		
		this.head = this.table.createTHead();
		var r = this.head.insertRow(-1);
		var c = r.insertCell(-1);
			c.setAttribute('colspan',2);
		if (this.serve != null){ //Serving Size
			c.innerHTML = 'Serving:';
		}
		c = r.insertCell(-1);
		if (this.serve != null){
			if (isNaN(this.serve)){
				c.innerHTML = this.serve;
			} else {
				c.innerHTML = this.serve + 'g';
			}
		} else {
			c.innerHTML = 'Per Serve:'
		}
		c = r.insertCell(-1);
		c.innerHTML = 'RDI:';
		
		this.tbody = this.table.createTBody();
		this.tbody.setAttribute('border','var(--second) 1px solid');
		this.tbody.setAttribute('frame','hsides');
		this.tbody.setAttribute('rules','rows');
		
		this.fill('Energy:', this.energy, 2); //Energy
		this.fill('Protein:', this.protein, 2); //Protein
		
		switch('string'){ //Fat Total
			case typeof(this.fat.v):
			case typeof(this.fat.rdi):
				this.fill('Fat:', this.fat, 2);
			break;
			case typeof(this.sfat.v):
			case typeof(this.tfat.v):
			case typeof(this.sfat.rdi):
			case typeof(this.tfat.rdi):
				this.fill('Fat:', '', 2);
			break;
		}
		this.fill('Saturated:', this.sfat, 1); //Fat Saturated
		this.fill('Trans:', this.tfat, 1);
		this.fill('Cholesterol:', this.chol, 2);

		switch ('string') { //Carbohydrates
			case typeof(this.carbs.v):
			case typeof(this.carbs):
				this.fill('Carbohydrates:', this.carbs, 2);
			break;
			case typeof(this.sugar):
			case typeof(this.sugar.v):
			case typeof(this.fibre):
			case typeof(this.fibre.v):
				this.fill('Carbohydrates:', '', 2);
			break;
		}
		this.fill('Sugar:', this.sugar, 1);
		this.fill('Fibre:', this.fibre, 1);
		
		this.fill('Sodium:', this.Na, 2);
		
		var r = this.tbody.rows[this.tbody.rows.length - 1];
		r.setAttribute('style','border-bottom: 3px solid;');
		
		this.fill('Iron:', this.Fe, 2);
		this.fill('Calcium:', this.Ca, 2);
		this.fill('Potassium:', this.K, 2);
		this.fill('Magnesium:', this.Mg, 2);
		this.fill('Manganese:', this.Mn, 2);
		this.fill('Phosphorus:', this.P, 2);
		
		this.fill('Vitamin A:', this.vitA, 2);
		this.fill(`Vitamin B<sub>6</sub>:`, this.vitB6, 2);
		this.fill('Vitamin B<sub>12</sub>:', this.vitB12, 2);
		this.fill('Vitamin C:', this.vitC, 2);
		this.fill('Vitamin D:', this.vitD, 2);
		this.fill('Vitamin E:', this.vitD, 2);
		this.fill('Vitamin K:', this.vitK, 2);
		
		this.tfoot = this.table.createTFoot();
		var r = this.tfoot.insertRow(-1);
		var c = r.insertCell(-1);
		c.setAttribute('colspan',4);
		c.innerHTML = 'RDI based on a daily intake of<br> 2000 calories';
	}
	fill(label, values, span){
		switch(typeof(values)){
			case 'object':
				let arr = [];
				if (Array.isArray(values)){
					arr = values;
				} else { arr = [values.v, values.rdi]}
				if (arr.filter(i=>typeof(i) == 'string').length > 0){
					let r = this.tbody.insertRow(-1), c = r.insertCell(-1);
					c.innerHTML = label;
					if (span == 1){r.insertCell(0)} else {c.setAttribute('colspan',span)}
					for (var v of arr){
						let c = r.insertCell(-1); 
						if (typeof(v) == 'string'){c.innerHTML = v;}
					}
				}
			break;
			case 'number':
			case 'string':
				let r = this.tbody.insertRow(-1);
				let c = r.insertCell(-1); c.innerHTML = label;
				if (span == 1){r.insertCell(0)} else {c.setAttribute('colspan', span)}
				c = r.insertCell(-1); c.innerHTML = values;
				r.insertCell(-1);
			break;
		}
	}
}

//Functions
function measure(b, m = 'metric', d = 0){
	switch (m[0]){
		case "i":
			return `<measure-imperial base=${b}></measure-imperial>`;
		default:
			return `<measure-metric base=${b}></measure-metric>`;
	}
}

function Serve(s = base){
	for (i of document.getElementsByTagName('measure-metric')){
		let f = s / base * i.getAttribute('base');
		i.innerHTML = Math.round(f).toLocaleString('en-AU');
	}
	for (i of document.getElementsByTagName('measure-imperial')){
		let f = s / base * i.getAttribute('base');
		i.innerHTML = fracture(f);
	}
}

function frac(n, d){
	return `<sup>${n}</sup>/<sub>${d}</sub>`;
}

function fracture(n){
	let num = 0, den = 0, err = 1e-4;
	if ((n % 1) == 0){return n} //return input if whole
	let trunc = Math.floor(n), dec = n - trunc; //separate whole from decimal
	common = function(){
		for (div of [2, 4, 8, 3, 6, 5, 10, 7]){ // skip for common fractions
			for (i = 1; i < div; i++){
				let f = dec / (i/div);
				if (f >= 1-err && f <= 1+err){
					num = i;
					den = div;
					return true;
				}
			}
		}
		return false;
	}
	if (common()){
	} else {
		den = Math.pow(10, dec.toFixed(2).length - 2);
		num = dec * den;
		let gcd = function(a, b){
			if (b < 1e-7){ return a;}
			return gcd(b, Math.floor(a % b));
		}
		let div = gcd(num, den);
		num /= div;
		den /= div;
	}
	if (trunc > 0){
		return `${trunc}${frac(Math.floor(num),Math.floor(den))}`;
	} else {
		return `${frac(Math.floor(num),Math.floor(den))}`;
	}
}

function lnk(h, t){ //Link with href
	if (t != null){
		return `<a class='pageHop' onclick='WindowHandler("${h}");'>${t}</a>`;
	} else {
		return `<a class='pageHop' onclick='WindowHandler("${h}");'>${h}</a>`;
	}
}

function helper(s, t, h) {
	var d = document.createElement('div');
	if (h != null){
		d.setAttribute('style','height:' + h + ';');
	} else {
		d.setAttribute('style','height:180px;');
	}
	switch(t) {
		case 'image':
			var i = document.createElement('img');
				i.setAttribute('src',s);
				i.setAttribute('style','height:100%;');
			break;
		default:
			var i = document.createElement('iframe');
				i.setAttribute('src',s);
				i.setAttribute('frameborder',0);
				i.setAttribute('style','height:100%;');
	}
	d.append(i);
	return d;
}

recipeData();
