const recipeData = {"title":"Creamy Garlic Chicken Breast","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Creamy Garlic Chicken Breast`,`Main`);
	h.add('Lightly floured boneless chicken breasts are pan fried in until golden and crispy before being added to a mouth-watering garlic cream sauce! Filled with caramelized flavour, you will LOVE how easy this is!');
	
i = new info('Prep Time', '15 min');
	
i = new info('Cook Time', '20 min');
	
i = new serving('Yield', 4, 'Serves');
	
i = new info('Derivative','Cafe Delites');
	
i = new ingredient('For the Chicken:');
	i.add(2, ' - 3 chicken breasts','boneless and skinless, halved horizontally');
	i.add(4, ' tbsp plain flour');
	i.add(4, ' tbsp parmesan','finely grated');
	i.add(2, ' tsp salt');
	i.add(1, ' tsp garlic powder');
	i.add(0.5, ' tsp black cracked pepper');
	i.add(2, ' + 2 tbsp olive oil','separated');
	i.add(1, ' + 1 tbsp butter','separated');
	
i = new ingredient('For the Sauce:');
	i.add(1, ' tbsp olive oil');
	i.add(1, ' small onion','finely chopped');
	i.add(1, ' head garlic','peeled, divided into 10 - 12 cloves');
	i.add(1.25, ' cups chicken broth');
	i.add(1.25, ' cups thickened cream','or half-and-half');
	i.add(0.5, ' cup parmesan','finely grated');
	i.add('Salt and pepper','to taste');
	
i = new ingredient('Garnish:');
	i.add(2, ' tbsp fresh parsley');
	i.add(1, ' pinch black cracked pepper');
	
m = new method('Cook the Chicken:');
	m.add('Season the chicken with salt, garlic powder and pepper. In a shallow bowl, combine the flour and parmesan cheese. Dredge chicken in the flour mixture; shake off excess.');
	m.add('Heat 2 tablespoons of oil and 1 tablespoon butter in a large skillet over medium-high heat. Swirl pan to coat evenly. ');
	m.add('Fry 2-3 chicken breasts until golden on each side, cooked through and no longer pink (about 4-5 minutes each side, depending on the thickness of your chicken). Transfer to a warm plate. Set aside.');
	m.add('Wipe pan over with a sheet of paper towel. Repeat with remaining oil, butter and chicken breasts. When cooked, transfer the chicken onto the same plate.');
	
m = new method('Make the Sauce:');
	m.add('Reduce heat to medium. Sauté the onion in the remaining oil/juices in the pan until softened.');
	m.add('Smash 6 whole cloves of garlic with the blunt edge of the back of a knife ');
	m.add('Add the remaining oil to the pan and heat through, mixing it through the onions. Sauté smashed garlic cloves and whole garlic cloves until fragrant, about 2-3 minutes. Add the broth to deglaze the pan. Scrape up any browned bits and let simmer and reduce to half, about 5 minutes.');
	m.add('Reduce heat to medium-low. Pour in the cream. Bring the sauce to a gentle simmer for about 2 - 3 minutes, combining all of the flavours together.');
	m.add('Mix in the parmesan cheese. Continue cooking gently for about 2 - 3 minutes until cheese melts, while stirring occasionally. Season with salt and pepper to your taste.');
	m.add('Add the chicken back into the pan and let simmer for a further 2 - 3 minutes to thicken the sauce to your liking. The chicken breast will soak up all of the delicious flavours.');
	m.add('Garnish with parsley and a little black cracked pepper. Serve over pasta, cauliflower mash, zucchini noodles, rice or mashed potatoes.');
	
n = new notes();
	n.add('User Comments:');
		n.sub('This is a great recipe and I will keep it in rotation. I made a few tweaks. I subbed coconut flour for white flour. I felt like there was too much sauce, so next time, I will halve the sauce and a quarter the onions. I’ll use it as a gravy topper instead. I like to keep the crispiness of the chicken.');
			n.sublist.setAttribute('class','quote');
	
n = new nutrition();
	n.energy = '458kcal';
	n.carbs.v = '11g';
	n.protein.v = '21g';
	n.fat.v = '36g';
	n.sfat.v = '13g';
	n.chol.v = '85mg';
	n.sodium = '1,205mg';
	n.K.v = '403mg';
	n.sugar.v = '1g';
	n.vitA.v = '710IU';
	n.vitC.v = '10.3mg';
	n.Ca.v = '285mg';
	n.Fe.v = '1mg';
n.show();
	


