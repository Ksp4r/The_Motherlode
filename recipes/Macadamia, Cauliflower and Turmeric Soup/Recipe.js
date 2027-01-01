const recipeData = {"title":"Macadamia, Cauliflower and Turmeric Soup","version":"2.4.0","type":"Main","meal":["Main","Soup"],"style":[],"diet":["Vegetarian"],"hero":["Cauliflower"],"keyword":["Fast","All in One","Simple"]}

//Version 2.4.0






h = new header(`Macadamia, Cauliflower and Turmeric Soup`);

new info('Cook Time','30 min');

new serving('Yield', 4, 'Serves');

new info('Derivative',`Good Chef Bad Chef`);

i = new ingredient();
	i.add(1, ' tbsp extra virgin olive oil');
	i.add(2, ' cloves garlic','crushed');
	i.add(1, ' leek','cut finely');
	i.add(1, ' head cauliflower','roughly chopped');
	i.add(0.25, ' tsp fresh turmeric','grated');
	i.add(2, ' kaffir lime leaves','shredded');
	i.add(0.5, ' cup macadamia nuts','soaked overnight & drained');
	i.add(1, ' - 2 cups vegetable stock','note 1');
	i.add(1, ' cup coconut milk');
	i.add('Sea salt');
	i.add('Pepper');
	i.add('Chives','chopped');

m = new method();
	m.add(`Heat olive oil in a deep based saucepan over medium heat. Add the garlic and leek and sauté for 2 - 3 minutes until lightly coloured.`);
	m.add(`Add the cauliflower and turmeric to the pan and sauté for 4 - 5 minutes until slightly brown.`);
	m.add(`Add the macadamia nuts, kaffir lime leaves and enough stock to just cover the cauliflower. Bring to a boil and cook until the cauliflower is tender.`);
	m.add(`Reduce the heat, add the coconut milk, remove from the heat and puree to liking. Season to taste.`);
	m.add(`Serve in bowls topped with extra crushed nuts, a drizzle of olive oil and chopped chives.`);

n = new notes();
	n.add(`Substitute the vegetable stock with 1 tbsp of miso paste in 1 cup of boiling water.`);


