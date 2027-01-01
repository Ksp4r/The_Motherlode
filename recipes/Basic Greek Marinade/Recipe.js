const recipeData = {"title":"Basic Greek Marinade","version":"2.3.1","type":"Method","meal":["Method","Marinade"],"style":[],"diet":["Vegetarian","Vegan","Nut Free","Lactose Free"],"hero":["Lemon","Garlic"],"keyword":[]}

//Version 2.3.1






h = new header(`Basic Greek Marinade`,`Method`);
	h.add('Great for chicken, lamb and seafood.');

i = new info('Prep Time', '5 min');
  
i = new serving('Yield', 1000, 'g meat');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(0.5, ' cup extra virgin olive oil');
	i.add(0.25, ' cup fresh lemn juice');
	i.add(1, ' lemon','zested');
	i.add(2, ' cloves garlic');
	i.add(1, ' tbsp oregano leaves');
	i.add(2, ' tsp thyme leaves');

m = new method('Marinade Times:');
	m.list.setAttribute('style','list-style-type:none;');
	m.add('<strong>Chicken:</strong> 20 min - 12 hrs');
	m.add('<strong>Beef, Pork & Lamb:</strong> 3 hrs - 24 hrs');
	m.add('<strong>Seafood:</strong> 10 min - 20 min');


