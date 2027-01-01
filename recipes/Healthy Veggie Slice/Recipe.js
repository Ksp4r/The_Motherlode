const recipeData = {"title":"Healthy Veggie Slice","version":"2.4.0","type":"Main","meal":["Main"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Zucchini"],"keyword":["Simple","Fast"]}

//Version 2.4.0






h = new header(`Healthy Veggie Slice`);
	h.add(`Getting three serves of veg has never been simpler - or tastier. Our healthy veggie slice is packed with all the goodness of the vegetables, eggs and cheese. And it's a breeze to make.`);

i = new info('Derivative','Your Life Choices');

new info('Prep time','20 min');

new info('Cook time', '30 min');

i = new ingredient();
	i.add(2, ' medium carrots','grated');
	i.add(2, ' medium zucchini','grated');
	i.add(100, 'g baby spinach','chopped');
	i.add(1, ' red onion','finely sliced');
	i.add(1, ' cup freshly chopped herbs');
	i.add(1, ' cup cottage cheese');
	i.add(3, ' eggs');
	i.add(0.5, ' cup slef raising flour');
	i.add(1, ' &frac12; cups milk');

m = new method();
	m.add(`Sprinkle the vegetables with a pinch of salt and leave in the fridge for 15 minutes. Remove from the fridge and squeeze out the liquid.`);
	m.add(`Preheat the oven to 200&deg;C and lightly grease a pie dish.`);
	m.add(`Combine the flour, cheese and mixed vegetables.`);
	m.add(`Mix the milk and eggs and gradually add to the vegetables.`);
	m.add(`Pour into the pie dish and bake for 30 minutes. Serve with salad or crusty bread.`);


