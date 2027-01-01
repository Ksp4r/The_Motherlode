const recipeData = {"title":"Sticky & Hot Marinade","version":"3.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





new header(`Sticky & Hot Marinade`,`Method`,`Great for chicken or pork. Can also be used as glaze!`);

i = new info('Prep Time', '5 min');
  
i = new serving('Yield', 1500, 'g meat');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
	i.add(0.25, ' cup dijon mustard');
	i.add(0.25, ' cup hot sauce');
	i.add(1, ' cup ketchup');
	i.add(0.25, ' cup soy sauce');
	i.add(1, ' tbsp brown sugar');
	i.add(2, ' tbsp lemon<note-ref>, or any vinegar');
	i.add(2, ' cloves garlic<note-ref>, minced');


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


