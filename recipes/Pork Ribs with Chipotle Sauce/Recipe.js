const recipeData = {"title":"Pork Ribs with Chipotle Sauce","version":"2.4.0","type":"Main","meal":["Main"],"style":["American"],"diet":["Lactose Free","Nut Free"],"hero":["Pork Ribs"],"keyword":["Slow Cooker"]}

//Version 2.4.0






h = new header(`Pork Ribs with Chipotle Sauce`,`Main`);
	h.add('Pork ribs slow cooked in the oven until tender and falling off the bone, coated with a homemade Barbecue Sauce with a great balance of sweet, tang and heat. A one pan recipe! This is one of those recipes that is very forgiving with both cook time and substituting ingredients.');

i = new info('Prep Time', '15 min');

i = new info('Marinate Time','2 hrs');

i = new info('Cook Time', '1 hr 2 min');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(2500, 'g American style pork ribs','individual ribs separated');
	i.add(375, 'ml  stout / porter / dark ale','or dark beer');
	
i = new ingredient('Pork Rub:');
	i.add(1.5, ' tbsp sweet paprika');
	i.add(1, ' tbsp salt');
	i.add(1.5, ' tbsp garlic powder');
	i.add(0.5, ' tbsp black pepper');
	i.add(1, ' tbsp onion powder');
	i.add(0.5, ' tbsp cayenne pepper');
	i.add(0.5, ' tbsp dried thyme');
	i.add(0.5, ' tbsp dried oregano');

i = new ingredient('Chipotle Sauce:');
	i.add(400, 'g crushed tomato');
	i.add(100, 'g Chipotle in adobo sauce','note 1');
	i.add(1, ' large brown / white / yellow onion','diced');
	i.add(2, ' cloves garlic','minced');
	i.add(1, ' tbsp tomato paste');
	i.add(2, ' tbsp brown sugar');
	i.add(1/3, ' cup white wine vinegar','or 2 tbsp white vinegar + 1 tsp sugar');
	i.add(1/3, ' cup Worcestershire sauce');
	i.add(2, ' tbsp tabasco sauce','or other hot sauce, adjust to taste');
	i.add(0.5, ' tbsp salt');
	i.add('Black pepper');
	
i = new ingredient('To Serve:');
	i.add('Fresh coriander / cilantro leaves');
	i.add('Lime wedges');

m = new method('Prepare the Ribs:');
	m.add('Combine the Rub ingredients in a bowl.');
	m.add('Pat the ribs dry, then rub with the Rub. If time permits, refrigerate, covered, for at least 2 hours or overnight.');
	m.add('Take ribs out of the fridge and place in a large baking dish in a single layer. <note-ref>Squished is ok, they will shrink slightly.</note-ref>');
	m.add('Preheat the oven to 160&deg;C. Pour beer into the baking dish and cover with a lid. <note-ref>Use foil if you don’t have a lid.</note-ref> Place in the oven and cook for 1 hour, making the sauce in the meantime.');
	
m = new method('Sauce:');
	m.add('Blend or process the crushed tomato in a food processor with the Chipotle in Adobo Sauce, onion and garlic.');
	m.add('Stir through remaining ingredients and set aside until required.');	
	
m = new method('Cook & Serve:');
	m.add('Take the ribs out of the oven and remove lid. Pour the sauce over the ribs, then return to the oven uncovered.');
	m.add('Bake for 45 minutes - 1 hour 15 minutes, turning once or twice, until the ribs are cooked to your liking. <note-ref>The meat should be very tender and comes off the bone easily, and the sauce should be thick and "jam-like".</note-ref> If the pan starts looking dry, add a splash of water.');
	m.add('To finish the ribs off, grill / broil for 5 to 10 minutes to get a nice browned finish on top. <note-ref>This is an optional step.</note-ref>');
	m.add('Serve, garnished with fresh coriander / cilantro leaves and wedges of lime.');



n = new notes();
	n.add('Chipotle in Adobo sauce is dried chipotles in a spicy, dark red flavoured sauce. It comes in a can and leftovers can be stored in the fridge for around a month (or frozen). It is quite spicy but the slow cooking takes the edge off the heat which is why I like to use &frac12; a can. You can reduce the amount if you want. In Australia, you can find it at Harris Farms and Thomas Dux, or order it online.');
	
n = new nutrition();
	n.serve = 569;
	n.energy.cals = 723;
	n.fat.g = 46.6;
	n.sfat.g = 17.8;
	n.chol.mg = 203;
	n.Na.mg = 2672;
	n.K.mg = 2055;
	n.carbs.g = 26.5
	n.fibre.g = 6.3;
	n.sugar.g = 6.8;
	n.protein.g = 49.7;
	n.vitA.IU = 2700;
	n.vitC.mg = 19.8;
	n.Ca.mg = 90;
	n.Fe.mg = 3.6;
n.show();


