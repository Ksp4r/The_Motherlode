const recipeData = {"title":"Oven Baked Ratatouille","version":"2.4.0","type":"Main","meal":["Main","Side"],"style":["French"],"diet":["Vegetarian"],"hero":[],"keyword":[]}

//Version 2.4.0






h = new header(`Oven Baked Ratatouille`);
	h.add(`If you're not a big fan of vegetables, this recipe from the south of france will change your mind.`);
	
i = new info('Style');

i = new info('Prep Time','40 min');

i = new info('Cook Time', '1 hr 5 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Taste Magazine');

i = new ingredient();
	i.add(`60ml olive oil`);
	i.add(`4 brown onions`,`thinly sliced`);
	i.add(`4 cloves garlic`,`thinly sliced`);
	i.add(2, ' tbsp fresh thyme leaves');
	i.add(3, ' large zucchini');
	i.add(3, ' Japanese eggplants');
	i.add(6, ' truss tomatoes');
	i.add(2, ' tbsp fresh rosemary','freshly chopped');
	i.add('Sea salt and black pepper');

m = new method();
	m.add(`Preheat the oven to 200&deg;C.`);
	m.add(`Place a frying pan over medium heat, add 1 tbsp of olive oil and sauté the onion for about 15 minutes, or until lightly golden, reducing the heat a little if the onion begins to catch. Add the garlic and 1 tbsp of thyme and cook for 2 minutes. Spread the onion mixture over the base of a large roasting tin.`);
	m.add(`Wash the vegetables and cut them widthways into 1cm thick slices. Tightly arrange the vegetables in a rows over the onion base, starting with the zucchini, followed by the eggplant then the tomato. Gently push the slices out so they sit in a diagonal pattern, exposing some of the flesh.`);
	m.add(`Drizzle with the remaining olive oil and sprinkle over the rosemary and remaining thyme. Season with salt and pepper and bake for 45 minutes, or until the vegetables are tender.`);


