const recipeData = {"title":"Teriyaki Marinade","version":"2.3.1","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 2.3.1






h = new header(`Teriyaki Marinade`,`Method`);
	h.add('Great for chicken, beef or seafood.');

i = new info('Prep Time', '5 min');
  
i = new serving('Yield', 1000, 'g meat');

 i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(1/3, ' cup soy sauce');
	i.add(1/3, ' cup mirin');
	i.add(1/3, ' cup sake');
	i.add(2, ' tbsp sugar');

m = new method('Marinade Times:');
m = new method('Chicken:');
	m.add('20 min - 12 hrs');
		m.list.setAttribute('style','list-style-type:none;');

m = new method('Beef, Pork & Lamb:');
	m.add('3 hrs - 24 hrs');
		m.list.setAttribute('style','list-style-type:none;');

m = new method('Seafood:');
	m.add('10 min - 20 min');
		m.list.setAttribute('style','list-style-type:none;');

n = new notes();
	n.add('Bring to a boil & let cool before using.');


