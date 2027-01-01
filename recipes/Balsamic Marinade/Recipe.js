const recipeData = {"title":"Balsamic Marinade","version":"2.3.1","type":"Method","meal":["Method","Marinade"],"style":[],"diet":["Gluten Free","Vegan","Vegetarian","Nut Free"],"hero":["Balsamic","Rosemary","Garlic"],"keyword":["Fast","Simple"]}

//Version 2.3.1






h = new header(`Balsamic Marinade`,`Method`);
	h.add('Great for chicken, beef, lamb and pork.');

i = new info('Prep Time', '5 min');
  
i = new serving('Yield', 1000, 'g meat');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(2, ' cloves garlic');
	i.add(0.5, ' cup olive oil');
	i.add(0.5, ' cup balsamic vinegar');
	i.add(2, ' tbsp brown sugar');
	i.add(1, ' tsp dried rosemary');
	i.add(1.5, ' tsp salt');
	i.add('Black pepper');

m = new method('Marinade Times:');
m = new method('Chicken:');
	m.add('20 min - 12 hrs');

m = new method('Beef, Pork & Lamb:');
	m.add('3 hrs - 24 hrs',1);

m = new method('Seafood:');
	m.add('10 min - 20 min',1);


