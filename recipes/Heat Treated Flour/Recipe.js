const recipeData = {"title":"Heat Treated Flour","version":"2.3.1","type":"Method","meal":["Method"],"style":[],"diet":["Vegetarian","Lactose Free","Vegan","Nut Free"],"hero":[],"keyword":[]}

//Version 2.3.1






h = new header(`Heat Treated Flour`,`Method`);
	h.add('Heat treating flour makes it safe to use in any recipe, including no-bake desserts! Learn how to bake raw flour with this easy method.');

i = new info('Cook Time', '5 min');

i = new serving('Yield', 2, 'Cups');

i = new info('Derivative','Shugary Sweets');

i = new ingredient();
	i.add(2, ' cups plain flour');

m = new method();
	m.add('Preheat the oven to 175&deg;C. Spread the flour on a baking sheet (with sides) and spread out in a thin layer.');
	m.add('Cook for 5 minutes, then let cool completely before using.');

n = new notes();
	n.add('This method can be used for bleached or unbleached plain flour.');
	n.add('You can heat treat the flour ahead of time and store in airtight container unti ready to use.');
	n.add('Once your flour is heat treated you can use it in any no-bake recipe that calls for flour!');

n = new nutrition();
	n.serve = '2 tbsp';
	n.energy.cals = 57;
	n.carbs.g = 12;
	n.protein.g = 2;
n.show();


