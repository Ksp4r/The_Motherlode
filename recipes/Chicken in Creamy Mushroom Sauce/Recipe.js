const recipeData = {"title":"Chicken in Creamy Mushroom Sauce","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Nut Free"],"hero":["Chicken Breast"],"keyword":["Fast"]}

//Version 2.3.1






h = new header(`Chicken in Creamy Mushroom Sauce`,`Main`);
	h.add('The creamy mushroom sauce here is a cut above the usual basic recipes, thanks to the additions of wine, parmesan and chicken stock. It turns this quick chicken dinner into a meal that’s both worthy and elegant enough to serve to company!');
	h.add('It’s an excellent sauce to serve with chicken breast, which is very lean and doesn’t actually have very much flavour. Also, the lightly-floured crust on the chicken makes it nice and crispy, giving the sauce something to cling on to. So don’t skip it!');
	
i = new info('Prep Time', '5 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(700, 'g chicken breast','note 1');
	i.add(0.5, ' tsp salt');
	i.add('Black pepper');
	i.add(35, 'g flour');
	i.add(15, 'g unsalted butter');
	i.add(2, ' tbsp chives','optional, finely sliced, to serve');

i = new ingredient();
	i.add(30, 'g unsalted butter');
	i.add(300, 'g button / Swiss brown mushrooms','sliced');
	i.add(2, ' cloves garlic','minced');
	i.add(65, 'ml dry white wine','note 2');
	i.add(125, 'ml chicken / vegetable stock','low sodium');
	i.add(250, 'ml thickened cream','note 3');
	i.add(50, 'g parmesan','freshly finely grated, note 4');

m = new method();
	m.add('Cut each breast in half horizontally to form 4 thin steaks in total.');
	m.add('Sprinkle each side with salt and pepper, then sprinkle with flour and use your fingers to spread it all over the surface.');
	m.add('Melt 15g butter in a large non-stick frying pan over medium high heat. Add chicken and cook each side for 2&frac12; minutes until golden brown and just cooked through. Remove from pan, cover and keep warm.');
	m.add('In the same frying pan, add remaining butter and increase heat to high. Add mushrooms and cook for 4 minutes, until starting to turn golden brown on the edges.');
	m.add('Then add garlic and a pinch of salt and pepper, and continue cooking for another minute until both garlic and mushrooms are golden.');
	m.add('Add white wine. <note-ref>it will bubble and be steamy!</note-ref> Cook for 30 seconds, scraping the bottom of the pan, until wine is mostly evaporated and the alcohol smell is gone.');
	m.add('Add chicken stock and cook vigorously for 1 minute so it mostly evaporates. Then add cream, lower heat to medium and simmer for 2 minutes until it reduces and thickens slightly.');
	m.add('Stir in parmesan, taste and add more salt and pepper if needed.');
	m.add('Return chicken to sauce for 30 seconds to warm through slightly. Garnish with chives and serve as-is in the pan, or serve a portion of chicken onto each plate, spoon sauce over and garnish with more chives.');

n = new notes();
	n.add('Breast is best because once sliced in half they make two flat steaks which cook through quickly and evenly with a nice crust. Thigh works too but either butterfly the thick end to make it more even in thickness, or pound out.');
		n.write('Select large chicken breasts, so that each side of breast is enough for two servings.');
	n.add('White wine adds more depth of flavour to the sauce and is used for deglazing the pan.');
		n.write('I use sauvignon blanc or pinot gris (because they’re my drinking wines!). Anything that’s not overly fruity and sweet (like some rieslings) or too woody (like some heavily oaked chardonnays) will be fine.');
	n.add('full-fat thickened cream will yield the best results. For a lower fat alternative, use evaporated milk (preferred) or low-fat cream.');
	n.add('You need to grate your own parmesan from a block to ensure that it melts into the creamy sauce. Store-bought, pre-grated in any form (sandy, or fine batons) just doesn’t melt properly in sauces. Sorry!');
	n.add('Sides for serving:');
		n.sub(lnk('Creamy Mashed Potato')+' rates highly on my list, or try the low carb version – ' + lnk('Creamy Mashed Cauliflower'));
		n.sub('Pasta, polenta, ' + lnk('Garlic White Bean Mash in a Flash') + ' or plain rice.');
		n.sub('Crusty ' + lnk('Artisan Bread') + ', or soft ' + lnk('Soft No Knead Dinner Rolls','Dinner Rolls') + ' for mopping up sauce.');
	n.add('Store the chicken in the sauce (it helps keep it moist) for up to 3 days in the fridge, then reheat gently using microwave (take care not to overcook the chicken). ');

n = new nutrition();
	n.energy.cals = 571;
	n.carbs.g = 12;
	n.protein.g = 42;
	n.chol.mg = 210;
	n.fat.g = 39;
	n.sfat.g = 22;
	n.Na.mg = 703;
	n.K.mg = 886;
	n.fibre.g = 1;
	n.sugar.g = 2;
	n.vitA.IU = 1364;
	n.vitC.mg = 5;
	n.Ca.mg = 197;
	n.Fe.mg = 1;
n.show();


