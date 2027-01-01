const recipeData = {"title":"Roasted Vegetable Tray","version":"2.4.0","type":"Side","meal":["Side"],"style":[],"diet":["Vegetarian"],"hero":[],"keyword":["All in One"]}

//Version 2.4.0






h = new header("Roasted Vegetable Tray");
	h.add('I think roasted vegetables taste amazing. Oven baking brings out their natural sweetness and I love the crispy texture. With its abundance of flavour and colour, this tray is perfect as a light vegetarian meal or served as a side dish.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '50 min');

i = new serving('Yield', 10, 'Serves');

i = new info('Derivative','avogel.co.uk');

i = new ingredient();
	i.add(3, ' zuccini','thickly sliced');
	i.add(1, ' eggplant','cut into thick fingers');
	i.add(2, ' red capsicums','cut into chunks');
	i.add(5, ' shallots','quartered');
	i.add(1, ' large baking potato','peeled and cut into chunks');
	i.add(1, ' large sweet potato','peeled and cut into chunks');
	i.add(3, ' cloves garlic','crushed');
	i.add(1, ' tbsp coriander seeds');
	i.add(4, ' tbsp olive oil');
	i.add(1, ' tbsp mixed herbs');
	i.add(1, ' lemon','juiced');
	i.add(1, ' leek','shredded');
	i.add(10, ' cherry tomatoes');
	i.add(400, 'g chickpeas');
	i.add('Seasoning salt');

m = new method();
	m.add('Preheat the oven to 200&deg;C. Tip the Zuccini, eggplant, capsicum, shallots, potato, sweet potato, garlic and leek into a large roasting tin.');
	m.add('Scatter over the coriander seeds and herbs and drizzle the vegetables with the lemon juice and most of the oil.');
	m.add('Roast for 30 min, tossing the vegetables once or twice, until al dente.');
	m.add('Add the leek, tomatoes, chickpeas and remaining oil and roast for a further 20 min, or until brown around the edges.');
	m.add('Season with pepper and seasoning salt. Garnish with coriander.');


