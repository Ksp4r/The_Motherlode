const recipeData = {"title":"Salted Caramel Mocha Fudge","version":"2.4.0","type":"Dessert","meal":["Dessert"],"style":["American"],"diet":["Vegetarian"],"hero":["Chocolate","Caramel"],"keyword":[]}

//Version 2.4.0






h = new header(`Salted Caramel Mocha Fudge`);
	h.add(`What would YOU do for a piece of Salted Caramel Mocha Fudge? One piece of this fudge, and you're going to keep wanting more! Easy recipe and perfect for holidays.`);

new info('Style');

new info('Prep Time', '15 min');

new info('Cook Time','4 minutes');

new info('Set Time','4 hrs');

new serving('Yield', 60, 'Serves');

new info('Derivative',`Shugary Sweets`);

i = new ingredient();
	i.add(4, ' cups sugar');
	i.add(1, ' cup milk');
	i.add(1, ' tsp vanilla extract');
	i.add(1, ' cup unsalted butter');
	i.add(1, ' tbsp espresso powder');
	i.add(25, ' marshmallows');
	i.add(326, 'g milk chocolate chips');
	i.add(340, 'g semisweet chocolate chips');
	i.add(57, 'g unsweetened chocolate');
	i.add(310, 'g caramel');
	i.add(2, ' tbsp heavy cream');
	i.add(1, ' tbsp kosher salt','or coarse sea salt');

m = new method();
	m.add(`In a large saucepan, combine the sugar, milk, vanilla, butter and espresso powder.`);
	m.add(`Bring to a boil over medium-high heat, stirring constantly. Once boiling, keep at a rolling boil for 2 munites, still stirring.`);
	m.add(`In a stand mixer with a whisk attachment, or with a hand mixer in a large bowl, combine the marshmallows and chocolate.`);
	m.add(`Pour in the hot mixture and blend until smooth, scraping down the sides of the bowl several times. While mixing, place the the caramel and heavy cream in a bowl and heat, stirring every 30 seconds, until melted and smooth. Set aside.`);
	m.add(`Line a 37 x 25 x 2.5cm baking sheet with baking paper and pour in the fudge mixture. Drizzle with hot caramel, using a knife to swirl it into the fudge.`);
	m.add(`Sprinkle immediately with salt. let set for 4 hours, or overnight.`);
	m.add(`cut into small bite sized pieces and enjoy.`);

n = new notes();
	n.add(`Fudge pieces will keep for up to 2 weeks, at room temperature or in the fridge.`);
	n.add(`Table salt is not reccomended as the fine granules will sink into the caramel and won't give quite as much or a salted flavour.`);

n = new nutrition();
	n.energy.cals = 184;
	n.carbs.g = 29;
	n.protein.g = 1;
	n.fat.g = 8;
	n.sfat.g = 5;
	n.chol.mg = 11;
	n.Na.mg = 135;
	n.fibre.g = 1;
	n.sugar.g = 26;
	n.show();


