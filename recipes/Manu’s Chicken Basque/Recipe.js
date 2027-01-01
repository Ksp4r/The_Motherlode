const recipeData = {"title":"Manuâ€™s Chicken Basque","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Manu’s Chicken Basque`,`Main`);
	h.add('Basque Country, where this stew-stle dish originates, is a region spanning the border between France and Spain.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '1 hr');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Woolworths Fresh Ideas');

i = new ingredient('');
	i.add(2, ' tbsp plain flour');
	i.add(8, ' chicken drumsticks');
	i.add(2, ' tbsp olive oil');
	i.add(4, ' cloves garlic');
	i.add(100, 'g pancetta','sliced');
	i.add(1, ' red, yellow & green capsicum ','deseeded, finely sliced');
	i.add(2, ' fresh long green chillies','desseded, finely sliced');
	i.add(0.5, ' tsp cayenne pepper');
	i.add(3, ' tomatoes','chopped');
	i.add(2, ' sprigs thyme');
	i.add(1, ' bay leaf');
	i.add(100, 'ml dry white wine');

m = new method('');
	m.add('Coat the chicken in flour. Heat the oil in a large cast-iron casserole pot over a medium-high heat. Add the chicken and cook for 5 minutes, or until golden, then transfer to a plate.');
	m.add('Add the onion, garlic, pancetta, capsicum, chilli, cayenne pepper and tomato to the pot. Cook for 3-4 minutes or until soft. Add the thyme, bay leaf, wine and stock. Add the chicken and bring to a boil. Cover and cook, stirring occasionally, for 15 minutes. Remove the lid and cook for a further 30 minutes. Serve with mashed potatoes or rice.');


