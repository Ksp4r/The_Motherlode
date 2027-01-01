const recipeData = {"title":"Classic Steak Marinade","version":"1.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Classic Steak Marinade`,`Method`,`Great for beef, pork and chicken.`);

i = new info('Prep Time', '5 min');
	  
i = new serving('Yield', 1000, 'g meat');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(0.5, ' cup soy sauce');
	i.add(1/3, ' cup olive oil');
	i.add(0.25, ' cup Worcestershire sauce');
	i.add(2, ' tbsp brown sugar');
	i.add(4, ' cloves garlic<note-ref>, minced');
	i.add(2, ' tbsp balsamic vinegar');
	i.add('Black pepper');

m = new method('Marinade Times:');
m = new method('Chicken:');
	m.list.setAttribute('style','list-style-type:none;');
	m.add('20 min - 12 hrs');

m = new method('Beef, Pork & Lamb:');
	m.list.setAttribute('style','list-style-type:none;');
	m.add('3 hrs - 24 hrs');

m = new method('Seafood:');
	m.list.setAttribute('style','list-style-type:none;');
	m.add('10 min - 20 min');
	


