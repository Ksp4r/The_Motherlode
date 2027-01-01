const recipeData = {"title":"Lemon Crumb Bars","version":"2.3.1","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":["Lemon"],"keyword":[]}

//Version 2.3.1






h = new header(`Lemon Crumb Bars`,`Dessert`);
	h.add('Lemon Crumb Bars are dessert bars filled with lemon filling and flavor in between two layers of an oatmeal crust.');

i = new info('Prep Time','30 min');

i = new info('Cook Time','25 min');

i = new info('Chill Time', '1 hr');

i = new serving('Yield', 12, 'Slices');

i = new info('Derivative','Amanda Rettke');

i = new ingredient('Oat Crust:');
	i.add(80, 'g quick-cooking oats');
	i.add(180, 'g plain flour');
	i.add(200, 'g light brown sugar');
	i.add(0.25, ' tsp bi-carb soda');
	i.add(0.25, ' tsp baking powder');
	i.add(170, 'g  unsalted butter','melted');

i = new ingredient('Lemon Filling:');
	i.add(395, 'g sweetened condensed milk');
	i.add(2, ' large egg yolks');
	i.add(0.5, ' cup lemon juice','~5 lemons');
	i.add(1, ' tsp lemon zest');
	i.add(0.125, ' tsp cooking salt');

m = new method();
	m.add('Preheat oven to 175&deg;C. Line a 22cm square pan with baking paper.');
	
m = new method('Make the Oat Crust:');
	m.add('In a large bowl, combine oats, flour, brown sugar, baking powder, and bi-carb soda. Pour melted butter over the mixture and mix together until crumbly. <note-ref>Be careful not to overmix so it will be crumbly for the top later.</note-ref>');
	m.add('Measure out half of the mixture and set it aside to reserve for topping.');
	m.add('Pour the remaining mixture into the lined baking dish. Press firmly to the bottom of the pan. Bake 12-15 minutes, or until a golden brown. Set aside to cool slightly while you make the lemon filling.');
	
m = new method('Make the Lemon Filling:');
	m.add('In a large bowl, add sweetened condensed milk, eggs, lemon juice, lemon zest, and salt. Mix until smooth and creamy.');

m = new method('Assemble & Bake:');
	m.add('Spread lemon mixture over the top of the baked crust.');
	m.add('Crumble the reserved oat mixture over the top.');
	m.add('Bake 20-25 minutes or until edges are golden brown.');
	m.add('Cool to room temperature and then refrigerate 1 hour before serving.');

n = new notes();
	n.add('');

n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 368;
n.show();


