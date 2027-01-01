const recipeData = {"title":"Avocado Humus","version":"3.0.0","type":"Condiment","meal":["Condiment","Dip"],"style":[],"diet":["Vegan","Vegetarian","Lactose Free"],"hero":["Avocado"],"keyword":[]}

//Version 3.0.0






new header(`Avocado Humus`,`Condiment`);

i = new info('Prep Time', '5 min');
  
i = new serving('Yield', 0.25, 'Cups');

i = new info('Derivative','RecipeTin Eats');

{let i = new ingredient('');
	i.add(1, ' avocado 300g whole','seeded and scooped');
	i.add(1, ' can (~420g) chickpeas','drained');
	i.add(3, ' tbsp tahini','Note 1');
	i.add(3, ' tbsp fresh lemon / lime juice');
	i.add(0.25, ' cup coriander / cilantro leaves','packed, Note 2');
	i.add(3, ' tbsp extra virgin olive oil');
	i.add(1, ' clove garlic');
	i.add('Salt and pepper');
	i.add(2, ' tbsp water','as required');

i = new ingredient('Garnish:');
	i.add('Extra virgin olive oil');
	i.add('coriander / cilantro leaves');
	i.add('Pine nuts','toasted');

}
m = new method('');
	m.add('Add ingredients to a foor processor and whizz until smooth, scraping down sides as required. <note-ref>Note 3</note-ref>');
	m.add('Adjust sour with lemon, salt and pepper and dip consistency with water. Whizz again.');
	m.add('Dollop onto plate. Use a spoon to make swirls on top. Drizzle over olive oil, sprinkle with pine nuts and garnish with coriander. Serve with chips, crackers or pita bread.');

n = new notes();
	n.add('To make it less hummus-like, substitute tahini for yoghurt. Take this further by skipping the chickpeas and adding a little more yoghurt.');
	n.add('To make it less guacamole-like, skip the coriander.');
	n.add('Start with just a pinch of salt because canned chickpeas vary in saltiness.');
	n.add('Try adding Jalapeno or cayenne for spicyness, and canned green chillies for a touch of smokiness.');
	n.add('Store in an airtight container, smooth the top and cover with a layer of water. Avocado is so dense, the water won’t get absorbed at all and the dip will stay beautifully green.');

n = new nutrition();
n.energy.cals = 145;
n.protein.g = 3.8;
n.fat.g = 10;
n.sfat.g = 1.4;
n.carbs.g = 11;
n.sugar.g = 1.4;
n.fibre,4.1;
n.Fe.v = '4.3% ';
n.Na.mg = 82;
n.K.mg = 202;
n.Ca.v = '2.6% ';
n.vitA.v = '1% ';
n.vitC.v = '4.6% ';
n.show();



