const recipeData = {"title":"Classic Japanese Marinade","version":"3.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Classic Japanese Marinade`,`Method`,`Great for chicken, beef and seafood.`);

i = new info('Prep Time', '5 min');
	  
i = new serving('Yield', 1000, 'g meat');

i = new info('Derivative','RecipeTin Eats');

{let i = new ingredient('');
	i.add(0.25, ' cup soy sauce');
	i.add(0.75, ' cup mirin');

}

m = new method('Marinade Times:');
m = new method('Chicken:');
	m.list.setAttribute('style','list-style-type:none;');
	m.add('20 min - 12 hrs');

m = new method('Beef, Pork & Lamb:');
	m.list.setAttribute('style','list-style-type:none;');
	m.add('3 hrs - 24 hrs');

m = new method('Seafood:')
	m.list.setAttribute('style','list-style-type:none;');
	m.add('10 min - 20 min');
	


