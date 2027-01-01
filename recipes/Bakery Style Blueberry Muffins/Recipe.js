const recipeData = {"title":"Bakery Style Blueberry Muffins","version":"3.0.0","type":"Dessert","meal":["Dessert","Muffins"],"style":[],"diet":["Vegetarian"],"hero":["Blueberry","Cinnamon"],"keyword":[]}

//Version 3.0.0






h = new header(`Bakery Style Blueberry Muffins`,`Dessert`);
	h.add('The best blueberry muffins you’ll ever make! These incredible bakery style blueberry muffins with crumb topping are moist, perfectly sweet and bursting with juicy blueberries. You’ll never need another blueberry muffin recipe!');

i = new info('Prep Time','20 min');

i = new info('Cook Time','25 min');

i = new serving('Yield', 12, 'Muffins');

i = new info('Derivative','Monique Volz');

{let i = new ingredient('Topping:');
	i.add(0.5, ' cup all-purpose flour');
	i.add(0.5, ' tsp cinnamon');
	i.add(1/3, ' cup brown sugar<note-ref>, packed</note-ref>');
	i.add(3, ' tbsp butter<note-ref>, melted</note-ref>');
i = new ingredient('Dry Ingredients:');
	i.add(2, ' cups all-purpose flour');
	i.add(2, ' tsp baking powder');
	i.add(0.25, ' tsp salt');
i = new ingredient('Wet Ingredients:');
	i.add(0.5, ' cup butter');
	i.add(1, ' cup sugar');
	i.add(2, ' large eggs<note-ref>, room temperature</note-ref>');
	i.add(0.5, ' cup milk');
	i.add(0.5, ' tbsp vanilla extract');
	i.add(0.5, ' tsp almond extract');
i = new ingredient('Mix In:');
	i.add(2, ' cups blueberries');
	i.add(2, ' tbsp all-purpose flour');

}

m = new method('');
	m.add('Preheat the oven to 200&deg;C. Line a 12 cup muffin pan with liners and spray them with cooking spray.');
	m.add('Add &frac12; cup butter to a large saucepan and place over medium heat. The butter will begin to crackle, and then eventually foam. Make sure you whisk constantly during this process. After a couple of minutes, the butter will begin to brown and turn a nice golden amber color on the bottom of the saucepan. Continue to whisk and remove from heat as soon as the butter begins to brown and give off a nutty aroma. Immediately transfer the butter to a medium bowl to prevent burning, making sure you scrape all the brown butter bits from the bottom of the pan. Set aside to cool for 10 minutes or until cool enough to touch.');
	m.add('While the brown butter cools, make the topping: in a medium bowl, mix together the flour, cinnamon and brown sugar. Add in the melted butter and stir together with a fork until it begins to form into crumbles and resembles pea-sized clumps. You may need to use your hands/fingers to form into nice crumbles. Cover the bowl with plastic wrap and place in the fridge until ready to use.');
	m.add('In a large bowl, whisk together flour, baking powder and salt. Set aside.');
	m.add('In a separate large bowl, beat together the brown butter and sugar. Slowly add in eggs, one at a time. Next add in your milk, vanilla, and almond extract, mixing until the wet ingredients are smooth and well combined. Slowly add in dry ingredients, mixing with a wooden spoon until just combined. Do not overmix.<note-ref> It’s very important your eggs are at room temperature here, so be sure to run them under warm water for 1-2 minutes until no longer cold.</note-ref>');
	m.add('Add blueberries and 2 tbsp of flour to a medium bowl and stir to coat the blueberries with flour. This is so the blueberries do not fall to the bottom of the muffins when baking. Gently fold blueberries into the muffin batter.');
	m.add('Divide batter evenly between the prepared muffin pan. Sprinkle the topping on top. Bake for 23-28 minutes or until the tester comes out of the middle clean. Allow muffins to cool for 5 minutes in the pan before removing.');

n = new notes();
	n.add('If you use frozen berries, the batter may seize up a bit and seem cold, but don’t worry -- they will still bake up beautifully.');

n = new nutrition();
	n.energy.cals = 288;
	n.protein.g = 3.9;
	n.fat.g = 11.3;
	n.sfat.g = 6.7; 
	n.carbs.g = 45.8;
	n.sugar.g = 23.6;
	n.fibre.g = 1.6;
n.show();
	


