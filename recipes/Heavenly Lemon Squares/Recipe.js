const recipeData = {"title":"Heavenly Lemon Squares","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Heavenly Lemon Squares`,`Dessert`,`To me this is the ultimate comfort food.  I don’t know why but I get that happy feeling every time I eat it.  I know my whole family feels the same way cause when I bake it, all 32 cut pieces are gone in a few hours.`);
	
i = new serving('Yield', 32, 'Pieces');
	
i = new info('Derivative','Heart of Mary');
	
i = new ingredient('For the Pastry:');
	i.add(250, 'g salted butter<note-ref>, cubed</note-ref>');
	i.add(0.5, ' cup icing sugar');
	i.add(2, ' cups plain flour');
	
i = new ingredient('For the Filling:');
	i.add(0.5, ' cup + 2 tbsp plain flour');
	i.add(1.25, ' tsp baking powder');
	i.add(0.5, ' tsp salt');
	i.add(5, ' large eggs');
	i.add(1.5, ' cup + 2 tbsp sugar');
	i.add(1/3, ' cup lemon juice<note-ref>, ~2 large lemons</note-ref>');
	i.add(1, ' tsp lemon extract');
	i.add(1, ' lemon','zested, optional for more tang');
	i.add('Icing sugar','for dusting');
	
m = new method('');
	m.add('Preheat oven to 180&deg;C. line a 22.5 x 32.5cm baking pan with baking paper. <note-ref>A rectangular springform pan will make it easy to remove the lemon squares.</note-ref>');
	m.add('In a medium bowl, mix together all the ingredients for the pastry until it forms a dough. <note-ref>You can use a mixer or a food processor to do this but I just use my fingers to squish it all together.</note-ref>  Gather dough into a ball.');
	m.add('Press the dough onto your baking pan. Spread it as evenly as possible. <note-ref>If you have a fondant smoother, cover the surface of the dough with baking paper then flatten with the smoother.</note-ref>');
	m.add('Chill in the fridge for about 15 minutes then bake in the oven for 25 minutes.  After the pastry is baked, take it out but leave the oven on.');
	m.add('While the pastry is baking, prepare your filling. <note-ref>You can start this process about 10 minutes after your pastry has started baking. This is just so your mixture will not sit for long before it goes into the oven.</note-ref> In a small bowl, whisk together the flour, baking powder and salt.');
	m.add('In a large mixing bowl, beat the eggs until foamy, starting from a low speed gradually increasing to high.');
	m.add('Slowly add in the sugar. Beat the mixture until it is very light yellow in colour and it has quadrupled in volume.');
	m.add('With mixer on lowest speed, add in the lemon juice, lemon extract and zest, if using.  Lastly, add in the flour. <note-ref>Mix only until everything is combined.</note-ref>');
	m.add('Pour the filling on top of the warm, baked pastry.  Place pan back in the oven, lower the temperature to 165&deg;C and bake for about 30-40 minutes or until the top springs back when lightly touched. Baked filling should be very light golden brown.');
	m.add('Move pan to a wire rack. Let cool completely before slicing into squares. Dust top generously with icing sugar. Enjoy!');
	


