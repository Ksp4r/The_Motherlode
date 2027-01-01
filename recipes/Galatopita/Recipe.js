const recipeData = {"title":"Galatopita","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Galatopita`,`Dessert`);
	h.add('Galatopita is the Greek word for milk pie. Basically, it is a custard pie with a phyllo crust. Not your basic, ordinary custard pie. This one has caramelized nuts at the bottom so you get a bite of crisp, cinnamony goodness, velvety custard, and buttery phyllo in every bite. This dessert is incredible!');
	
i = new serving('Yield', 8, 'Slices');
	
i = new info('Derivative','Dimitra’s Dishes');
	
i = new ingredient('');
	i.add(6, ' - 8 phyllo sheets','#4, room temperature');
	i.add(113, 'g unsalted butter','melted');
	
i = new ingredient('For the Nut Mixture:');
	i.add(1, ' cup ground walnuts');
	i.add(0.75, ' cup sugar');
	i.add(1, ' tsp cinnamon');
	
i = new ingredient('For the Topping:');
	i.add(1, ' egg');
	i.add(1, ' tbsp water');
	i.add(0.25, ' cup sugar');
	
i = new ingredient('For the Custard:');
	i.add(4, ' cups milk');
	i.add(95, 'g fine semolina');
	i.add(1, ' tbsp cornflour');
	i.add(2, ' eggs');
	i.add(1, ' egg yolk');
	i.add(240, 'g sugar');
	i.add(0.25, ' tsp salt');
	i.add(30, 'g butter');
	i.add(1, ' tsp vanilla extract');
	
m = new method('');
	m.add('Preheat the oven to 175&deg;C.');
	
m = new method('Make the Custard:');
	m.add('Pour the milk and half of the granulated sugar into a saucepan and cook over medium heat until scorching hot.');
	m.add('In the meantime, combine the eggs, yolk, cornflour, salt, remaining sugar, and the semolina in a large bowl. Whisk together until combined and pale.');
	m.add('Pour some of the hot milk into the egg mixture and whisk together. Add the mixture to the pan and continue to whisk while cooking over medium heat until thickened. <note-ref>As soon as it comes to a boil, it will be at the correct consistency.</note-ref> Immediately remove from the heat and add the butter and vanilla extract. Whisk together until smooth and set aside.');
	m.add('Combine the nut mixture ingredients together in a small bowl and mix.');
	
m = new method('Assemble the Pie:');
	m.add('Brush some melted butter on the bottom and sides of a 25cm round deep-dish pie pan.');
	m.add('Place one sheet of phyllo inside of the pan at the 3:00 position. Drizzle some butter over the phyllo and add a heaping tablespoon of the nut filling on top.');
	m.add('Continue layering the phyllo sheets with nuts in between each layer. The top layer should not have any nuts on top.');
	m.add('Pour the custard onto the top layer and brush the phyllo that is hanging outside of the pan with melted butter. Gather the phyllo and roll it to create a rustic crust. Brush the crust with the remaining butter.');
	m.add('Beat the topping ingredients together until smooth and pour it over the top of the custard.');
	m.add('Bake the pie on the center rack of the oven for 50 minutes or until the custard has set (it will still jiggle) and it is golden on top.');
	m.add('Allow the pie to cool down at room temperature for about an hour so that the slices hold together when served.');
	m.add('Serve with tea or coffee and enjoy it with good company.');
	
n = new notes();
	n.phyllo();
	n.add('The pie can be made a day ahead and stored in the refrigerator. It tastes delicious at room temperature or chilled.');
	


