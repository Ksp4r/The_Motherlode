const recipeData = {"title":"Coquito","version":"2.3.1","type":"Drink","meal":["Drink","Alcoholic"],"style":[],"diet":["Vegetarian"],"hero":["Rum","Coconut"],"keyword":["Christmas","No cooker","Fast","Simple"]}

//Version 2.3.1






h = new header(`Coquito`,`Drink`);
	h.add('The traditional Christmas drink from Puerto Rico!');

i = new info('Prep Time', '10 min');
  
i = new serving('Yield', 10, 'Serves');

i = new info('Derivative','Lori Lange');

i = new ingredient('');
	i.add(390, 'g sweetened condensed milk');
	i.add(440, 'ml coconut cream');
	i.add(340, 'g evaporated milk');
	i.add(400, 'ml coconut milk');
	i.add(1, ' tbsp vanilla extract');
	i.add(1, ' tsp ground cinnamon');
	i.add(0.5, ' tsp ground nutmeg');
	i.add(0.25, ' tsp ground cloves');
	i.add(2, ' cups light rum');

m = new method('');
	m.add('Add all ingredients to a large blender and process until well mixed. Pour into a glass pitcher and if possible, chill for 2 hours before serving. ');
	m.add(' Serve chilled, over ice if desired, topped with a cinnamon stick or sprinkle of freshly-grated nutmeg. <note-ref> Drink will thicken as it chills. Stir before serving.');
	


