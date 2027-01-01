const recipeData = {"title":"One Bowl Chocolate Cake","version":"2.3.1","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Cocoa"],"keyword":["All in One","Simple"]}

//Version 2.3.1






h = new header(`One Bowl Chocolate Cake`,`Dessert`);
	h.add('It doesn’t get much better than this ultra moist and rich chocolate cake! This is my go-to chocolate cake recipe for birthdays, dinner parties or just to enjoy. This cake only needs one bowl and no electric mixer.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '1 hr');

i = new serving('Yield', 8, 'Slices');

i = new info('Derivative','Baking Envy');

i = new ingredient();
	i.add(250, 'ml milk');
	i.add(20, 'ml white vinegar','note 1');
	i.add(190, 'ml canola oil','note 2');
	i.add(2, ' large eggs');
	i.add(220, 'g brown sugar');
	i.add(120, 'g caster sugar','note 3');
	i.add(150, 'g plain flour');
	i.add(75, 'g cocoa powder');
	i.add(16, 'g baking powder');
	i.add(3, 'g salt');
	i.add(125, 'ml boiling coffee','or water, note 4');

m = new method();
	m.add('Preheat the oven to 180&deg;C. Grease and line a 20 cm circular cake tin with baking paper.');
	m.add('In a large mixing bowl, whisk together milk and vinegar. Allow to sit for 5 minutes until thickened. Whisk in oil, eggs, brown sugar and caster sugar.');
	m.add('Sift over flour, cocoa powder, baking powder and salt. Whisk together until well combined. Whisk in boiling coffee (or water).');
	m.add('Pour into prepared tin and place in the lower half of the oven. Bake for 55 - 60 minutes or until well risen and a skewer inserted in the center of the cake comes out clean. <note-ref>Don’t open the oven until at least the 45 minute mark (see note 5). The top may crack slightly but it will sink back down once the cake cools.</note-ref> Allow to cool in the tin for 20 minutes before transferring to a wire rack to cool completely.');

n = new notes();
	n.add('The vinegar reacts with the milk to create a homemade buttermilk substitute. You can use any type of vinegar (apple cider, brown, malt etc.) or the same amount of lemon juice. You can also substitute both the milk and vinegar with 250ml of ' + lnk('Buttermilk') + '.');
	n.add('You can use any flavourless cooking oil or vegetable oil. I don’t recommend using strongly flavoured oils like olive oil as these can give the cake an odd flavour.');
	n.add('You can substitute caster sugar with white sugar. The cake may have a crispier crust if you do.');
	n.add('The coffee just emphasises the chocolate flavour. I use 1 tsp of Moccona instant coffee and combine it with half a cup of boiling water.');
	n.add('If you open the oven door too early, the cake may sink in the middle. Make sure to wait until at least the 45 minute mark before opening the oven door. Try to avoid moving the cake around too much before it has finished cooking. If worst comes to worst, you can cover any sunken parts with frosting!');
	n.add('You can keep the cake stored in an airtight container at room temperature for up to 3 days.');
	
n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 443;
	n.fat.g = 24;
	n.sfat.g = 2.9;
	n.chol.mg = 46.3;
	n.Na.mg = 501.2;
	n.carbs.g = 58.3;
	n.fibre.g = 3.4;
	n.sugar.g = 41.1;
	n.protein.g = 5.8;
n.show();


