const recipeData = {"title":"Baked Custard","version":"2.3.1","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Nut Free","Gluten Free"],"hero":["Vanilla","Cinnamon"],"keyword":[]}

//Version 2.3.1






new header(`Baked Custard`,`Dessert`);

i = new info('Cook Time', '50 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Everyday Gourmet');

i = new ingredient('');
	i.add(1.5, ' cup milk');
	i.add(1.5, ' cup thickened cream');
	i.add(1, ' tsp vanilla bean paste');
	i.add(3, ' whole eggs and 1 yolk');
	i.add(1/3, ' cup caster sugar ','+ extra 2 tbsp');
	i.add('Cinnamon powder','for dusting');
	i.add(0.5, ' lemon','juiced and zested');
	i.add(1, ' punnet of blackberries or blackberry jam',' to serve');

m = new method('');
	m.add('Preheat the oven to 170&deg;C.');
	m.add('Place milk, cream and vanilla into a pot and heat until just about to boil. Remove and infuse for 10 minutes.');
	m.add('In a large bowl whisk together the eggs and sugar until just combined. Don’t over whisk so it’s too foamy as it will affect the presentation of the custard crust once it bakes.');
	m.add('Whisk in the milk and cream mixture into the eggs.');
	m.add('Pour the custard mixture into a 1L capacity baking dish of your choice and sprinkle over cinnamon. Carefully transfer to another baking dish to form a bain marie. Transfer to the oven and then fill the exterior tray half way up with water. It’s much easier to do at the oven to avoid spills.');
	m.add('Bake for 35-40 minutes or until the custard is just set with a slight giggle in the centre.');
	m.add('Serve warm with a dollop of jam or combine the fresh blackberries with sugar and lemon zest and juice and macerate for 5 minutes before serving with the custard.');


