const recipeData = {"title":"Mayonnaise","version":"2.3.1","type":"Condiment","meal":["Condiment","Sauce"],"style":[],"diet":["Keto","Vegetarian","Lactose Free","Gluten Free","Nut Free"],"hero":[],"keyword":[]}

//Version 2.3.1






h = new header(`Mayonnaise`,`Condiment`);

i = new info('Derivative','Deborah Murtagh');

i = new ingredient();
	i.add(1, ' pinch salt');
	i.add(1, ' clove garlic');
	i.add(2, ' egg yolks','or 1 whole egg');
	i.add(2, ' tbsp apple cider vinegar');
	i.add(1, ' tsp yacon');
	i.add(0.75, ' cup olive oil');
	i.add(0.5, ' cup flaxseed oil','or hemp oil');
	i.add(1, ' handful fresh garden herbs','optional, to taste');

m = new method();
	m.add('add the garlic, egg, salt and vinegar into a food processor or blender and blend until the garlic is blitzed.');
	m.add('Mix the oils together and slowly pour into the blender. <note-ref>As soon as all the oil has blended in, turn off the blender immediately.</note-ref>');
	m.add('Store in a glass jar in the fridge.');


