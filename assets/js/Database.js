//Page Constants
const rlist = document.querySelector('#recipelist');
const taglist = ['tag-meal','tag-style','tag-diet','tag-hero','tag-keyword'];
const parlist = ['title','version','type'].concat(taglist);
//tauri API
const {getCurrentWindow} = window.__TAURI__.window;
const {readDir, exists, readTextFile, writeTextFile, readFile} = window.__TAURI__.fs;
const {WebviewWindow} = window.__TAURI__.webviewWindow;
const {open} = window.__TAURI__.dialog;

//IndexedDB Handlers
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

dbrequest((db, trans)=>{});

/*	On settings change by User, localStorage is updated and written to settings.json.
	The database is deleted and recreated from localStorage.filepath, then written to recipelist.json for fast loading
*/

function dbExport(set = {}){
	let settings = Object.assign(localStorage, set);
	writeTextFile(`${settings.filepath}/settings.json`, JSON.stringify(settings)).then(()=>{console.log(settings)});
}

async function dbUpdate(){
	const btn = event.target;
	btn.textContent = 'Updating...';
	await setFilePath();
	let data = await readDir(`${localStorage.filepath}/recipes`);
	let req = await indexedDB.deleteDatabase('datalist');
	let recipes = [];
	for (let r of data){
		let dir = `${localStorage.filepath}/recipes/${r.name}`;
		let file = await readTextFile(`${dir}/recipe.json`);
		let item = Object.assign({'title':r.name}, JSON.parse(file));
		let imagefile;
		if (await exists(`${dir}/img.webp`)){
			imagefile = await readFile(`${dir}/img.webp`);
			item['image'] = imagefile;
		}
		//let blob = new Blob([imagefile], {type:'image/webp'});
		//let imageURL = URL.createObjectURL(blob);
		dbrequest((db, trans)=>{
			let store = trans.objectStore('recipelist');
			store.put(item);
		}, 'readwrite');
	}
	dbReload();
	btn.textContent = 'Update Database';
}

function dbReload(){
	dbrequest((db, trans)=>{
		let getAll = trans.objectStore('recipelist').getAll();
		getAll.onsuccess = ()=>{
			writeTextFile(`${localStorage.filepath}/recipelist.json`,JSON.stringify(getAll.result));
			list.load();
		};
	});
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

async function setFilePath(){
	let dir = await open({directory:true, multiple:false});
	localStorage.filepath = dir;
}

//Html handling

document.querySelector('#dbUpdate').addEventListener('click', dbUpdate);

class List {
	constructor(){
		this.load();
		rlist.addEventListener('click', this.clickEvent);
	}
	load(){
		this.recipe = [];
		this.meal = [];
		this.style = [];
		this.diet = [];
		this.hero = [];
		this.keyword = [];
		let l = this;
		rlist.replaceChildren();
		dbrequest((db, trans)=>{
			const store = trans.objectStore('recipelist');
			const cursorReq = store.openCursor();
			cursorReq.onsuccess = function(event){
				const cursor = event.target.result;
				if (cursor){
					l.Add(cursor.value);
					cursor.continue();
				} else {
					relist();
				}
			};
			cursorReq.onerror = (event)=>{
				console.error('Error opening cursor:', event.target.error);
			};
		});
	}
	clickEvent(event){
		let child = event.target.closest('li');
		WindowHandler(child.getAttribute('title'));
	}
	Add(recipe){
		var r = document.createElement('li');
			for (let a of parlist){
				r.setAttribute(a, recipe[a]);
			}
			r.setAttribute('class','item');
			r.setAttribute('data-toggle','off');
		this.recipe.push(r);
		rlist.append(r);
		
		for(let a of taglist){
			let t = a.split('-')[1];
			let f = document.querySelector(`#${t}`);
			for(let i of recipe[a]){
				if(!f.querySelector(`[id="${i}"]`)){
					let l = document.createElement('li');
					l.setAttribute('class','check');
					l.setAttribute('id',i);
					l.setAttribute('tri-check',null);
					l.addEventListener('click', check);
					l.setAttribute('filter-toggle','on');
					l.setAttribute('data-toggle','on');
					var s = document.createElement('span');
					l.append(s);
					s.append(i);
					f.append(l);
					this[t].push(l);
				}
			}
		}
		
		var d = document.createElement('div');
			d.setAttribute('class','iBorder');
		r.append(d);
		
		var i = document.createElement('img');
			i.setAttribute('class','img');
			if (recipe['image']){
				let blob = new Blob([recipe['image']], {type:'image'});
				let imageURL = URL.createObjectURL(blob);
				i.src = imageURL;
			} else {
				i.src = `./img/${recipe.type}.svg`;
			}
		d.append(i);
		
		var h = document.createElement('div');
			h.setAttribute('class','header recipe ' + recipe.type);
			h.innerHTML = recipe.title;
		r.append(h);
	}
	filterfill(f, a, id){
		a.forEach(i => {
			var l = document.createElement('li');
				l.setAttribute('class','check');
				l.setAttribute('id',i);
				l.setAttribute('tri-check',null);
				l.setAttribute('onclick','check(this);');
				l.setAttribute('filter-toggle','on');
				l.setAttribute('data-toggle','on');
			var s = document.createElement('span');
			l.append(s);
			s.append(i);
			f.push(l);
			document.getElementById(id).append(l);
		});
	}
}

var list = new List();

function filtershow(id, v){
	let f = document.getElementById(id);
	switch (id) {
		case 'sidebar':
			if (v) {
				f.style.width = "var(--sidespace)";
				rlist.style.left = "var(--sidespace)";
			} else {
				f.style.width = "";
				rlist.style.left = "";
			}
			break;
		default:
			if (v) {
				f.setAttribute('data-toggle','on');
			} else {
				f.setAttribute('data-toggle','off');
			}
	}
}

document.querySelectorAll('[type="checkbox"]').forEach((c)=>{
	c.addEventListener('click', (event)=>{
		filtershow(event.target.getAttribute('handle'), event.target.checked);
	});
});

document.querySelector('#Tfilter').addEventListener('change', relist);

function check(){
	let c = event.target.closest('li');
	switch (c.getAttribute('tri-check')){
		case 'null':
			c.setAttribute('tri-check',true);
			break;
		case 'true':
			c.setAttribute('tri-check',false);
			break;
		case 'false':
			c.setAttribute('tri-check',null);
	}
	relist();
}

function triFilter(filt, att){
	var x = false;
	filt.filter(f => {
		return (f.getAttribute('tri-check') != 'null');
	}).forEach (f => {
		if ((att.indexOf(f.id) < 0) == (f.getAttribute('tri-check') == 'true')){
			x = true;
		}
	});
	return x;
}

function relist(){
	var n = 0;
	for (let f of list.meal.concat(list.style, list.diet, list.hero, list.keyword)){
		f.setAttribute('filter-toggle','off');
	}
	for(let r of list.recipe){
		var tit = r.getAttribute('title').toLowerCase();
		var Type = r.getAttribute('type');
		var tags = r.getAttribute('tags');
		r.setAttribute('data-toggle','on');
		for(let k of document.querySelector('#Tfilter').value.toLowerCase().split(" ")){
			if (tit.indexOf(k) == -1){
				r.setAttribute('data-toggle', 'off');
			}
		}
		
		switch (true){
			case triFilter(list.meal, r.getAttribute('tag-meal')):
			case triFilter(list.style, r.getAttribute('tag-style')):
			case triFilter(list.diet, r.getAttribute('tag-diet')):
			case triFilter(list.hero, r.getAttribute('tag-hero')):
			case triFilter(list.keyword, r.getAttribute('tag-keyword')):
				r.setAttribute('data-toggle','off');
			break;
			default:
			break;
		}
		
		//Filter by Recipe
		if (r.getAttribute('data-toggle') == 'on'){
			n += 1;
			list.meal.filter(f => {return (r.getAttribute('tag-meal').indexOf(f.id) > -1) && (f.getAttribute('filter-toggle') == 'off');}).forEach( f => {
				f.setAttribute('filter-toggle','on');
			});
			list.style.filter(f => {return (r.getAttribute('tag-style').indexOf(f.id) > -1) && (f.getAttribute('filter-toggle') == 'off');}).forEach( f => {
				f.setAttribute('filter-toggle','on');
			});
			list.diet.filter(f => {return (r.getAttribute('tag-diet').indexOf(f.id) > -1) && (f.getAttribute('filter-toggle') == 'off');}).forEach( f => {
				f.setAttribute('filter-toggle','on');
			});
			list.hero.filter(f => {return (r.getAttribute('tag-hero').indexOf(f.id) > -1) && (f.getAttribute('filter-toggle') == 'off');}).forEach( f => {
				f.setAttribute('filter-toggle','on');
			});
			list.keyword.filter(f => {return (r.getAttribute('tag-keyword').indexOf(f.id) > -1) && (f.getAttribute('filter-toggle') == 'off');}).forEach( f => {
				f.setAttribute('filter-toggle','on');
			});
		}
	}
	document.getElementById("rcount").innerHTML = 'Recipes: ' + n;
}

//Debug code
function tagFix(){
	dbrequest((db, trans)=>{
		const store = trans.objectStore('recipelist');
		const requestCursor = store.openCursor();
		requestCursor.onsuccess = (event)=>{
			const cursor = event.target.result;
			let newlist = [];
			
			if (cursor){
				let r = cursor.value;
				for (let f of ['tag-meal','tag-style','tag-diet','tag-hero','tag-keyword']){
					if (typeof(r[f]) == 'string'){
						r[f] = r[f].split(',');
					} else if (r[f].includes('')){
						for( let i = 0; i < r[f].length; i++){
							if (r[f][i] == '') r[f].splice(i);
						}
						r[f].splice(r[f].indexOf(''));
					}
				}
				store.put(r);
				cursor.continue();
			} else {
			}
		};
	}, 'readwrite');
}