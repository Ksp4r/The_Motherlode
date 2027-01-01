const recipeData = {"title":"Chocolate Turtles","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Chocolate Turtles`,`Dessert`,`Making homemade chocolate turtles is so easy you’ll wonder why you haven’t done it before now! Skip the chocolate shop! Add these to cookie tins with your favorite fudge and plenty of holiday cookies.`);

i = new info('Prep Time', '15 min');

i = new info('Toasting Time', '8 min');

i = new serving('Yield', 18,  'Turtles');

i = new info('Derivative','Amanda Formaro');

i = new ingredient('');
	i.add(230, 'g pecans<note-ref>, toasted');
	i.add(340, 'g caramels<note-ref>, note 3');
	i.add(1, ' tbsp water');
	i.add(340, 'g semisweet chocolate<note-ref>, note 1');

m = new method('Toast the Pecans: <note-ref>(Toasting pecans brings out their flavor)</note-ref>');
	m.add('Toss pecans lightly in oil. You can lightly salt them too if you like!');

m = new method('Oven Method:');
	m.add('Preheat oven to 180&deg;C. Line a rimmed baking sheet with baking paper or silicone baking mat.');
	m.add('Place pecans on prepared baking sheet. Toast in the oven until fragrant, about 7 to 10 minutes. Pecans will be lightly browned.');

m = new method('Stove Method:');
	m.add('In a dry skillet over medium heat, toast the pecans until fragrant, tossing or stirring occasionally, about 2 to 5 minutes. Pecans will be lightly browned.');

m = new method('Make the Chocolate Turtles:');
	m.add('On a lined baking sheet create 18 small mounds of pecans, about 4-5 pecans in each mound.');
	m.add('Combine the caramels and the water in a microwave safe bowl. Microwave in 30 second intervals until melted. Stir until smooth.');
	m.add('Spoon 2 tsp of melted caramel over each mound of pecans. Allow to set for 2-3 minutes before topping with melted chocolate.');
	m.add('Place chocolate in a bowl and melt in the microwave in 30 second intervals. I prefer to melt at 70% power so as not to scotch the chocolate. When melted or almost melted, stir until smooth.');
	m.add('Spoon 2 tsp of melted chocolate over each caramel cluster. Allow chocolate to set completely.');

n = new notes();
	n.add('Instead of semi-sweet, you can use your favorite chocolate. Dark, milk, or even white chocolate will work. You can also use Candi-Quik or almond bark or those colorful candy melts.');
	n.add('If your chocolate gets a little thick, you can loosen it with a drop or two of coconut oil or vegetable oil.');
	n.add('While homemade caramel would be a fun thing to do, it will add a lot of time to this recipe. So we are using wrapped caramels instead.');

	n.label('Storage:');
	n.add('Store your turtles at room temperature in an airtight container. They can be stored this way for up to 2-3 weeks. If your house tends to be a little more on the warm side, store them in the refrigerator, just bring to room temperature before serving.');
	n.add('You can also freeze your homemade turtles. Layer between sheets of baking paper and store in airtight containers. Chocolate turtles can be frozen for up to 3 months.');

n = new nutrition();
	n.energy = '269cal';
	n.protein.v = '3g';
	n.fat.v = '18g';
	n.sfat.v = '5g';
	n.chol.v = '2mg';
	n.carbs.v = '26g';
	n.sugar.v = '20g';
	n.fibre.v = '3g';
	n.Fe.v = '2mg';
	n.Na.v = '48mg';
	n.K.v = '199mg';
	n.Ca.v = '47mg';
	n.vitA.v = '24IU';
	n.vitC.v = '1mg';
n.show();
	


