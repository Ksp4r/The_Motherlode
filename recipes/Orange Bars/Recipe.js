const recipeData = {"title":"Orange Bars","version":"2.3.1","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Orange"],"keyword":[]}

//Version 2.3.1






h = new header(`Orange Bars`,`Dessert`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time','40 min');

i = new info('Chill Time','2 hrs');

i = new serving('Yield', 12, 'Bars');

i = new info('Derivative','Amanda Rettke');

i = new ingredient();
	i.add(226, 'g butter','cold');
	i.add(126, 'g icing sugar');
	i.add(252, 'g plain flour');

i = new ingredient();
	i.add(4, ' large eggs','room temperature');
	i.add(200, 'g sugar');
	i.add(32, 'g plain flour');
	i.add(160, 'ml orange juice');
	i.add(2, ' tsp orange zest','adjust to taste, up to 1 tbsp');
	i.add('icing sugar','for dusting');

m = new method('Prepare the crust');
	m.add('Preheat the oven to 175&deg;C. Line a 22.5 x 32.5cm pan with baking paper.');
	m.add('In a medium bowl, blend together the butter, flour and sugar with a pastry cutter, food processor or your hands. Press into the bottom the pan and bake for 15 minutes until the edges are just starting to brown.');

m = new method('Fill, Bake & Set:');
	m.add('Whisk the eggs in a large bowl and add the sugar, flour, orange juice and orange zest. Whisk well until no clumps remain.');
	m.add('Pour the mixture over the baked crust, then bake, uncovered, for a further 20 minutes.');
	m.add('Remove from the oven and let cool to room temperature. Place in the fridge for at least 2 hours, then dust with icing sugar before slicing and serving.');

n = new notes();
	n.eggs();
	n.add('If you are freezing the orange bars, cut them into individual size portions and wrap each bar with plastic wrap. To thaw, either place bars in the refrigerator the night before serving or leave them on the counter to come to room temperature.');

n = new nutrition();


