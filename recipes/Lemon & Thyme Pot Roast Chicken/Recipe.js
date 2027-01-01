const recipeData = {"title":"Lemon & Thyme Pot Roast Chicken","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Lactose Free","Gluten Free"],"hero":["Chicken Whole"],"keyword":[]}

//Version 2.3.1






h = new header(`Lemon & Thyme Pot Roast Chicken`,`Main`);

i = new info('Prep Time','30 min');

i = new info('Cook Time', '1 hr 30 min');

i = new info('Resting Time', '15 min');

i = new serving('Yield', 2, 'Serves');

i = new info('Derivative','Baccarat');
	i.add('Le Connoiseur');

i = new ingredient('');
	i.add(1, ' whole chicken','~1.5kg');
	i.add(1, ' onion','sliced');
	i.add(5, ' potatoes','halved');
	i.add(1, ' large lemon');
	i.add(1, ' bunch thyme');
	i.add(180, 'ml chicken stock');
	i.add(60, 'ml dry white wine');
	i.add(1, ' tbsp olive oil');
	i.add('Salt and pepper');

m = new method('');
	m.add('Preheat the oven to 200&deg;C. Take the chicken out of the fridge and let it come to room temperature for 30 minutes before cooking.');
	m.add('Pat the chicken dry with a paper towel. Drizzle with olive oil, then season with salt and pepper. Stuff the cavity with thyme sprigs and a whole lemon. <note-ref>that has been pierced all over with a knife.</note-ref>');
	m.add('Place the chicken on top of the onion and potatoes, breast side up. Add stock, wine and a few thyme sprigs. Roast for 1 hour with the lid on, then a further 20 - 30 minutes with the lid off until the chicken is golden. Once out of the oven, let the chicken rest for 10 - 15 minutes before carving.');
	m.add('If you prefer crispy potatoes, return the pot to the oven while the chicken is resting for 10-15 minutes so they can crisp up, and become golden.');


