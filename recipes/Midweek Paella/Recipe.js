const recipeData = {"title":"Midweek Paella","version":"2.4.0","type":"Main","meal":["Main","Rice"],"style":["Spanish"],"diet":["Lactose Free","Gluten Free"],"hero":["Chicken Thigh"],"keyword":["All in One","Fast","Simple"]}

//Version 2.4.0






h = new header(`Midweek Paella`,`Main`);
	h.add('A fast and easy midweek version of Paella that’s full of flavour! I added spinach to make it a complete one pot meal but this is optional.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','20 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(1, ' tbsp olive oil');
	i.add(350, 'g chicken thigh fillet','cut into 8');
	i.add(180, 'g chorizo','quartered and sliced 5mm, note 1');
	i.add(1, ' small brown onion','diced');
	i.add(1, ' smal red capsicum','roughly diced');
	i.add(2, ' cups shredded spinach','optional, packed');
	i.add(2, ' cloves garlic','minced');
	i.add(400, 'g tomato','crushed');
	i.add(1.5, ' cups chicken broth');
	i.add(1/3, ' cup frozen peas');
	i.add(1, ' tsp paprika');
	i.add(1, ' cup spanish calasparra rice','note 2');
	i.add(1.5, ' tbsp parsley','finely chopped');
	i.add('Salt and pepper');

m = new method();
	m.add('Season the chicken with salt and pepper.');
	m.add('Heat olive oil in a pan over high heat. Add chicken and sear each side until golden brown, but not cooked through. <note-ref>It will finish cooking with the rice.</note-ref> Remove the chicken from the pan onto a plate and set aside.');
	m.add('Place garlic, onion and chorizo in a pan. <note-ref>The chorizo will release oil so you don’t need extra.</note-ref> Stir and cook for 1 minute until the chorizo starts to brown.');
	m.add('Add ths capsicum, stir and cook for 1 minute until chorizo is dark golden brown. Add rice and stir until coated with the oil.');
	m.add('Add chicken broth, tomato, spinach, half the peas and paprika. Stir gently to mix. Bring to a simmer and turn down heat to medium high so the broth remains at a gentle simmer.');
	m.add('Place the chicken into the pan, mostly submerged, ans cook, without stirring, for 10 minutes.');
	m.add('Scatter the remaining peas over the top and continue cooking for a futher 5 minutes until most of the liquid is absorbed and the rice is cooked but still slightly firm.');
	m.add('Remove from heat and let stand for 5 minutes. <note-ref>Any residual liquid will be absorbed while resting</note-ref>');
	m.add('Scatter with parsley and serve.');

n = new notes();
	n.add('The chorizo is a key part of the flavour base for this dish. If you do not have it, the best substitute is diced bacon. If you make this with bacon, you will need to make the following adjustments to the recipe:');
		n.sub('Add 1 tbsp olive oil before cooking the onion and garlic.');
		n.sub('Add &frac12; tsp paprika when you add the stock to the rice. Also adding a pinch of chilli powder is optional (because chorizo is mildly spicy).');
		n.sub('If you make this without chorizo or bacon, you will also need to add &frac12; tsp salt when you add the stock.');
	n.add('Spanish calasparra rice is a type of rice that is highly absorbent and is not starchy. If you do not have calasparra rice, the best substitutes (in order of preference) is;'); 
		n.sub('Normal medium grain rice');
		n.sub('long grain rice');
		n.sub('short grain rice');
		n.sub('Lastly, risotto rice.');
		n.write('If you are using medium, long grain or short grain rice, add an extra 1 tbsp of rice (because they are less absorbent). Note that the texture of the paella will be slightly different depending on what type of rice you use.');
	n.add('Different brands of rice can have different levels of absorbency. So it is good to keep a kettle of boiled water handy in case you need it. Do a taste test when the liquid has been absorbed and if the rice is still too hard, drizzle some hot water over the rice and let it continue cooking until the rice is al dente.');
	n.add('If you need this recipe to be gluten free, check the ingredients of the chicken broth, as some store bought varieties can contain gluten.');
	
n = new nutrition();
	n.serve = 349;
	n.energy.cals = 448;
	n.fat.g = 19.1;
	n.sfat.g = 5.9;
	n.chol.mg = 85;
	n.Na.mg = 785;
	n.K.mg = 629;
	n.carbs.g = 42;
	n.fibre.g = 3.8;
	n.sigar = 2.3;
	n.protein.g = 27.7;
	n.vitA.IU = 2550;
	n.vitC.mg = 42.1;
	n.Ca.mg = 60;
	n.Fe.mg = 4.9;
n.show();


