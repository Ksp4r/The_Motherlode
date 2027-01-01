const rlist = document.querySelector('#recipelist');

for (let i of document.querySelectorAll('input:checked')){
	i.checked = false;
}

const list = {
	recipe:[],
	meal:{},
	style:{},
	diet:{},
	hero:{},
	keyword:{},
}

for (let recipe of window.recipes){
	var r = document.createElement('li');
		r.setAttribute('title',recipe.title);
		r.setAttribute('version',recipe.version);
		r.setAttribute('class','item');
		r.setAttribute('type',recipe.type);
		r.setAttribute('tag-meal',recipe.meal);
		r.setAttribute('tag-style',recipe.style);
		r.setAttribute('tag-diet',recipe.diet);
		r.setAttribute('tag-hero',recipe.hero);
		r.setAttribute('tag-keyword',recipe.keyword);
		r.setAttribute('data-toggle','off');
		r.setAttribute('onclick',"openSub(this)");
	list.recipe.push(r);
	rlist.append(r);
	
	var d = document.createElement('div');
		d.setAttribute('class','iBorder');
	r.append(d);
	
	var i = document.createElement('img');
		i.setAttribute('class','img');
		i.setAttribute('src',`recipes/${recipe.title}/img.webp`);
		i.setAttribute('onerror',`this.onerror=null; this.src = "./img/${recipe.type}.svg";`);
	d.append(i);
	
	var h = document.createElement('div');
		h.setAttribute('class','header recipe ' + recipe.type);
		h.innerHTML = recipe.title;
	r.append(h);
	
	for (let filter of ['meal','style','diet','hero','keyword']){
		for (let f of recipe[filter]){
			if (!list[filter][f]){
				let l = document.createElement('li');
					l.setAttribute('class','check');
					l.setAttribute('id', f);
					l.setAttribute('tri-check',null);
					l.setAttribute('onclick','check(this);');
					l.setAttribute('filter-toggle','on');
					l.setAttribute('data-toggle','on');
				let s = document.createElement('span');
					l.append(s);
					s.append(f);
					list[filter][f] = l;
					document.getElementById(filter).append(l);
			}
		}
	}
}

window.addEventListener('message', (event)=>{
	let {title, action} = event.data;
	if (action === 'check'){
		const isOpen = Windows[title] && !Windows[title].closed;
		event.source.postMessage({action:'check', title, isOpen}, '*');
	}
	
	if (action === 'new'){
		const newWin = findUnassignedWindow();
		if (newWin){
			newWin.location.href = `Recipe.html?recipe=${encodeURIComponent(title)}`;
			Windows[title] = newWin;
		} else if (Windows[title] && !Windows[title].closed){
			Windows[title].focus();
		}
	}
});

const Windows = {};

function openSub(target){
	let {title} = target;
	if (Windows[title] && !Windows[title].closed){
		Windows[title].focus();
		return;
	} else {
		Windows[title] = window.open(`Recipe.html?recipe=${encodeURIComponent(title)}`);
	}
}

function filtershow(id, v){
	f = document.getElementById(id);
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

function check(c){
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
	for (f of [...Object.values(list.meal),...Object.values(list.style),
				...Object.values(list.diet), ...Object.values(list.hero), 
				...Object.values(list.keyword)]
		){
		f.setAttribute('filter-toggle','off');
	}
	for(r of list.recipe){
		var tit = r.getAttribute('title').toLowerCase();
		var Type = r.getAttribute('type');
		var tags = r.getAttribute('tags');
		r.setAttribute('data-toggle','on');
		for(k of document.getElementById('Tfilter').value.toLowerCase().split(" ")){
			if (tit.indexOf(k) == -1){
				r.setAttribute('data-toggle', 'off');
			}
		}
		
		switch (true){
			case triFilter(Object.values(list.meal), r.getAttribute('tag-meal')):
			case triFilter( Object.values(list.style), r.getAttribute('tag-style')):
			case triFilter(Object.values(list.diet), r.getAttribute('tag-diet')):
			case triFilter(Object.values(list.hero), r.getAttribute('tag-hero')):
			case triFilter(Object.values(list.keyword), r.getAttribute('tag-keyword')):
				r.setAttribute('data-toggle','off');
			break;
			default:
			break;
		}
		
		//Filter by Recipe
		if (r.getAttribute('data-toggle') == 'on'){
			n += 1;
			Object.values(list.meal).filter(f => {return (r.getAttribute('tag-meal').indexOf(f.id) > -1) && (f.getAttribute('filter-toggle') == 'off');}).forEach( f => {
				f.setAttribute('filter-toggle','on');
			});
			Object.values(list.style).filter(f => {return (r.getAttribute('tag-style').indexOf(f.id) > -1) && (f.getAttribute('filter-toggle') == 'off');}).forEach( f => {
				f.setAttribute('filter-toggle','on');
			});
			Object.values(list.diet).filter(f => {return (r.getAttribute('tag-diet').indexOf(f.id) > -1) && (f.getAttribute('filter-toggle') == 'off');}).forEach( f => {
				f.setAttribute('filter-toggle','on');
			});
			Object.values(list.hero).filter(f => {return (r.getAttribute('tag-hero').indexOf(f.id) > -1) && (f.getAttribute('filter-toggle') == 'off');}).forEach( f => {
				f.setAttribute('filter-toggle','on');
			});
			Object.values(list.keyword).filter(f => {return (r.getAttribute('tag-keyword').indexOf(f.id) > -1) && (f.getAttribute('filter-toggle') == 'off');}).forEach( f => {
				f.setAttribute('filter-toggle','on');
			});
		}
	}
	document.getElementById("rcount").innerHTML = 'Recipes: ' + n;
}
