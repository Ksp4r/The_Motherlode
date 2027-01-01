const recipeData = {"title":"Express Taco Soup","version":"2.4.0","type":"Main","meal":["Main","Soup"],"style":["Mexican"],"diet":["Nut Free"],"hero":["Pork Carnitas"],"keyword":["Fast"]}

//Version 2.4.0






h = new header(`Express Taco Soup`,`Main`);
	h.add('Enchiladas in a bowl! A thick, chunky soup on the table in 15 minutes with amazing flavours. This recipe is part of my Pork Carnitas series so is made using Pork Carnitas but you can also make this with shredded chicken. By using pre cooked meat this is a super fast meal you can get on the table in 15 minutes!');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(1, ' tbsp olive oil');
	i.add(1, ' brown / white onion','diced');
	i.add(1, ' red capsicum','diced');
	i.add(400, 'g black beans','note 1');
	i.add(400, 'g sweet corn');
	i.add(2, ' cloves garlic','minced');
	i.add(2, ' tsp dried oregano');
	i.add(2, ' tsp cumin');
	i.add(1, ' tsp paprika');
	i.add(0.25, ' tsp chilli','optional');
	i.add(2, ' cups ' + lnk('Pork Carnitas'),'or shredded chicken');
	i.add(680, 'g  tomato passata','or crushed tomato, note 2');
	i.add(1000, 'ml chicken / vegetable broth');
	i.add('Salt and pepper');

i = new ingredient('Toppings: ','(optional)');
	i.add('Corn chips');
	i.add('Sour cream');
	i.add('Grated Cheese');
	i.add('Cilantro / coriander leaves');
	i.add('Avocado','diced');

m = new method();
	m.add('Heat the oil in a large saucepan over high heat.');
	m.add('Add the Pork Carnitas and cook for 1 minute until parts of it are browned, then remove from the saucepan. <note-ref>Do this step even if you are using shredded chicken or another meat.</note-ref>');
	m.add('Add garlic and onion, sauté for 2 minutes until onion becomes translucent, then add the capsicum and cook for 1 minute until softened.');
	
m = new method('For Cooking:');
	m.add('Return the pulled pork into the saucepan and add all other ingredients except salt and pepper. Stir to scrap the brown bits from the pulled pork off the bottom of the pan to mix in with the soup flavours.');
	
m = new method('For Freezing:');
	m.add('Return the pulled pork into the saucepan and add all other ingredients except salt, pepper and chicken broth. Add 1 cup of water, bring to simmer and stir, scraping the bottom of the pot to get the brown bits off.', 4);
	m.sub('Remove pot from heat and set aside to cool, then pour the contents into a container or ziplock bag and freeze.');
	m.sub('When ready to cook, defrost, then pour the contents into a saucepan and add the tomato passata and chicken broth.');

m = new method('Cook & Serve:');
	m.add('Bring to boil then turn down heat slightly and allow to simmer rapidly for 3 minutes so the flavours can come together. <note-ref>If you are using crushed tinned tomatoes instead of passata, let it simmer for a further 5 minutes to let the tomatoes breakdown a bit. If the soup gets too thick to your liking, just add a bit more water.</note-ref>');
	m.add('Do a taste test, then season with salt and pepper. <note-ref>It is important to season last because different stock brands have different levels of saltiness.</note-ref> Serve with toppings of choice.');
	
n = new notes();
	n.add('Passata is pureed tomatoes, a thick juice consistency, not a paste consistency. You can substitute the passata with 800g crushed tomatoes.');
	n.add('You can substitute black beans with red kidney beans')

n = new nutrition();
	n.serve = '724g (excl. toppings)';
	n.energy.cals = 398;
	n.fat.g = 8.8;
	n.sfat.g = 2;
	n.chol.mg = 22;
	n.Na.mg = 2167;
	n.K.mg = 868;
	n.carbs.g = 63.9;
	n.fibre.g = 11.2;
	n.sugar.g = 21.6;
	n.protein.g = 23.8;
	n.vitA.IU = 2450;
	n.vitC.mg = 83.3;
	n.Ca.mg = 140;
	n.Fe.mg = 6.8;
n.show();


