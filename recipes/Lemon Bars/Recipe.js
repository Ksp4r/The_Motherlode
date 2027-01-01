const recipeData = {"title":"Lemon Bars","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Lemon Bars`,`Dessert`);
	h.add('This perfect Lemon Bars Recipe has two important things; the perfect amount of lemon and a rich buttery crust. I add a bit more lemon juice than most, but it’s what sets my lemon bar recipe apart!');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','40 min');

i = new serving('Yield', 12, 'Bars');

i = new info('Derivative','Amanda Rettke');

i = new ingredient('Crust:');
	i.add(226, 'g unsalted butter','softened, room temperature');
	i.add(100, 'g sugar');
	i.add(256, 'g plain flour');

i = new ingredient('Filling:');
	i.add(4, ' large eggs','room temperature');
	i.add(300, 'g sugar');
	i.add(32, 'g plain flour');
	i.add(160, 'ml lemon juice');

m = new method('Make the Crust');
	m.add('Preheat the oven to 175&deg;C. ');
	m.add('In a medium bowl, blend together the butter, flour and sugar. Press into the bottom of a 22.5 x 32.5cm pan lined with baking paper.');
	m.add('Bake for 15-20 minutes, or until firm and golden.');

m = new method('Make the Filling:');
	m.add('Whisk together the sugar and flour. Crack the eggs into a separate bowl, then whisk them into the sugar and flour mixture. Add the lemon juice, then pour over the baked crust.');
	m.add('Bake uncovered for an additional 20 minutes.');
	m.add('Allow bars to cool in the fridge for at least 2 hours then dust with icing sugar. Cut into squares and serve.');

n = new notes();
	n.add('While these bars can be kept out at room temperature for several hours, they should be refrigerated if you can’t finish off the pan the same day you make it. I usually place a piece of plastic wrap directly on top of the bars and then cover it with foil. Lemon bars can be stored for 2-3 days in the refrigerator.');
	n.add('If you are freezing the lemon bars I like to cut them into individual size portions and then wrap each bar with plastic wrap. Date and stack neatly in your freezer. To thaw, either place bars in the refrigerator the night before using or leave them on the counter to come to room temperature.');

n = new nutrition();
	n.serve = 12;
	n.energy.cals = 238;
n.show();


