const recipeData = {"title":"Luscious Lemon Bars","version":"2.3.1","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Lemon"],"keyword":[]}

//Version 2.3.1






h = new header(`Luscious Lemon Bars`,`Dessert`);
	h.add('You need just 5 ingredients to make the perfect meyer lemon bars. It’s the perfect balance between sour and sweet.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '50 min');

i = new serving('Yield', 9, 'Bars');

i = new info('Derivative','The Stay at Home Chef');

i = new ingredient('Shortbread Crust:');
	i.add(100, 'g sugar');
	i.add(227, 'g salted butter','sliced');
	i.add(250, 'g flour');

i = new ingredient('Lemon Layer:');
	i.add(300, 'g sugar');
	i.add(32, 'g flour');
	i.add(4, ' large eggs');
	i.add(1, ' cup lemon juice');
	i.add('icing sugar','for dusting');
	
m = new method();
	m.add('preheat the oven to 175&deg;C. line a 23 x 23cm baking pan with baking paper.');

m = new method('Prepare & Bake the crust:');
	m.add('In a medium sized mixing bowl, use a pastry cutter to combine the butter, sugar and flour, or use a food processor. Press the dough into the bottom of the pan and bake for 15 minutes.');

m = new method('Add the Lemon Layer:');
	m.add('5 minutes befor the crust is done baking, mix together the sugar and flour. whisk in the eggs and lemon juice.');
	m.add('Gently pour the lemon mixture over the baked crust, return it to the oven and bake for 40 - 50 minutes until the lemon layer is set.');
	m.add('Let cool completely before dusting the tops with icing sugar.');

n = new notes();
	n.add('User Comments:');
		n.sub('Made these to take to a party. What a hit! They were delicious! I did add some lemon zest though. Made them extra tart. Yum!!');
		n.sub('I used a 20cm pan and we found the bars delicious but the shortbread a little too thick. 23cm next time.');
			n.sublist.setAttribute('class','quote');

n = new nutrition();
	n.energy.cals = 248;
	n.carbs.g = 53;
	n.protein.g = 4;
	n.chol.mg = 54;
	n.Na.mg = 33;
	n.K.mg = 45;
	n.sugar.g = 34;
	n.vitA.IU = 80;
	n.vitC.mg = 16;
	n.Ca.mg = 16;
	n.Fe.mg = 1.4;
n.show();


