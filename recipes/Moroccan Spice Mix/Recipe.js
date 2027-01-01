const recipeData = {"title":"Moroccan Spice Mix","version":"2.3.1","type":"Condiment","meal":["Condiment","Spice"],"style":[],"diet":["Nut Free","Vegetarian","Vegan","Lactose Free","Gluten Free"],"hero":[],"keyword":[]}

//Version 2.3.1






h = new header(`Moroccan Spice Mix`,`Condiment`);

i = new info('Derivative','Deborah Murtagh');

i = new ingredient('Ground Spices:');
	i.add(2, ' tsp ginger');
	i.add(2, ' tsp mace');
	i.add(2, ' tsp cardamom');
	i.add(1, ' tsp cinnamon');
	i.add(1, ' tsp allspice');
	i.add(1, ' tsp coriander');
	i.add(1, ' tsp nutmeg');
	i.add(1, ' tsp tumeric');
	i.add(0.5, ' tsp black pepper');
	i.add(0.5, ' tsp white pepper');
	i.add(0.5, ' tsp cayenne pepper');
	i.add(0.5, ' tsp anise seeds');
	i.add(0.5, ' tsp cloves');	

m = new method();
	m.add('Mix together and store in an airtight container.');


