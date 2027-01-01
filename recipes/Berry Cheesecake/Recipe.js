const recipeData = {"title":"Berry Cheesecake","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





base = 8;

h = new header(`Berry Cheesecake`,`Dessert`,`Cheesecake is an old-time favourite, but almost always a big â€˜no-no’ when you’re watching your nutritional intake. But thanks to this clever recipe, you can have your cheesecake and eat it too, while staying within the guidelines of your daily food allowance.`);

i = new info('Prep Time', '10 min');
i = new info('Cook Time', '35 min');
i = new serving('Yield', 8, 'Serves');
i = new info('Derivative', 'Total Wellbeing Diet');

i = new ingredient('');
	i.add('Olive oil Spray');
	i.add(400, 'g ricotta cheese<note-ref>, reduced-fat</note-ref>');
	i.add(1, ' tbsp plain flour');
	i.add(3, ' tbsp white sugar');
	i.add(2, ' large eggs');
	i.add('Lime zest');
	i.add(1, ' tsp vanilla essence');
	i.add(150, 'g mixed berries<note-ref>, drained well if frozen</note-ref>');
i = new ingredient('For Topping:');
	i.add('Mixed berries');
	i.add(1, ' tbsp icing sugar');


m = new method('');
	m.add('Preheat oven to 160&deg;C. Spray an 18cm springform tin with oil and line the base with baking paper.');
	m.add('Combine all the ingredients, except the berries, in a food processor and process until smooth. Spoon half the mixture into the prepared tin, then sprinkle the berries over the top and lightly swirl through. Finish with the remaining mixture and smooth the top.');
	m.add('Bake for 30-35 minutes or until just set. Turn the oven off and allow the cake to cool completely. Garnish with extra berries and lightly dust with icing sugar. Refrigerate until ready to serve.');

n = new nutrition();
	n.energy.cals = 132;
	n.protein.g = 7.1;
	n.fat.g = 6.2;	
	n.fat.satruated.g = 3.4;
	n.carbs.g = 11.2;
	n.sugar.g = 10.2;
	n.fibre.g = 0.8;
	n.Na.mg = 108;
n.show();
	


