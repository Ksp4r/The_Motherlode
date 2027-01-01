const recipeData = {"title":"Easy Cashew Chicken","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Easy Cashew Chicken`,`Main`);
	h.add('Our easy Keto Cashew Chicken recipe has quickly grown into one of the most popular recipes on our blog. This is the dish we always turn to when we’re in the mood for some Thai takeout! The beauty of this recipe is how complex it seems from its flavor profiles, and how simple it actually is to make at home. No special wok or obscure ingredients are required. Whether you love Asian dishes or have been hit with some major cravings, you have to try this easy-to-make cashew chicken keto dinner today.');
	
i = new info('Prep Time', '15 min');
	
i = new info('Cook Time', '10 min');
	
i = new serving('Yield', 6, 'Serves');
	
i = new info('Derivative','Keto Connect');
	
i = new ingredient('');
	i.add(6, ' chicken thighs','boneless and skinless');
	i.add(60, 'ml coconut oil');
	i.add(65, 'g cashews');
	i.add(1, ' medium green capsicum');
	i.add(1, ' tsp ground ginger');
	i.add(30, 'ml rice wine vinegar');
	i.add(45, 'ml liquid aminos','soy sauce alternative');
	i.add(1, ' tbsp chilli garlic sauce','Huy Fong brand');
	i.add(2, ' tbsp garlic','minced');
	i.add(2, ' tbsp sesame oil');
	i.add(2, ' tbsp sesame seeds');
	i.add(2, ' tbsp spring onion');
	i.add(0.5, ' medium white onion');
	i.add('Salt and pepper','to taste');
	
m = new method('');
	m.add('Heat a pan over low heat and toast the cashews for 8 minutes or until they start to lightly brown and become fragrant. Remove and set aside.');
	m.add('Dice chicken thighs into 1 inch chunks. Cut onion and capsicum into equally large chunks.');
	m.add('Increase heat to high and add coconut oil to pan. Once oil is up to temperature, add in the chicken thighs and allow them to cook through. <note-ref>About 5 minutes.</note-ref>');
	m.add('Once the chicken is fully cooked. Add in the capsicum, onions, garlic, chili garlic sauce , ginger, salt and pepper. Allow to cook on high for 2-3 minutes.');
	m.add('Add liquid aminos, rice wine vinegar, and cashews. Cook on high and allow the liquid to reduce down until it is a sticky consistency. <note-ref>There should not be excess liquid in the pan upon completing cooking.</note-ref>');
	m.add('Serve in a bowl, top with sesame seeds and drizzle with sesame oil. Enjoy!');
	
n = new nutrition();
	n.energy.cals = 333.3;
	n.fat.g = 24;
	n.carbs.g = 8;
	n.fibre.g = 1.3;
	n.protein.g = 22.6;
n.show();
	


