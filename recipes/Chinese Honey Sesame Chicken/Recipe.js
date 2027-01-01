const recipeData = {"title":"Chinese Honey Sesame Chicken","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chinese Honey Sesame Chicken`,`Main`,`Crispy oven baked chicken chicken with a sesame crust tossed in a sticky sauce. Really easy and absolutely irresistible! If you Can’t find sesame paste or tahini, substitute with peanut butter. Seriously!`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '20 min');

i = new serving('Yield', 3, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Chicken:');
	i.add(500, 'g chicken thigh<note-ref>, cut into 1.2cm slices, note 1');
	i.add(0.5, ' tsp salt');
	i.add(2, ' tsp sesame paste / tahini<note-ref>, note 2');
	i.add(2, ' tsp soy sauce');
	i.add(1.5, ' tbsp sesame seeds<note-ref>, toasted');
	i.add(0.5, ' cup plain flour');
	i.add('oil spray');
	i.add(1.5, ' tbsp cornstarch + 2 tbsp water<note-ref>, mixed');

i = new ingredient('To Cook:');
	i.add(2, ' tbsp vegetable/peanut/canola oil');
	i.add(2, ' cloves garlic<note-ref>, minced');

i = new ingredient('Sauce:');
	i.add(1, ' tbsp Shaoxing wine<note-ref>, sub dry sherry or chicken stock/broth');
	i.add(0.75, ' cup chicken stock/broth');
	i.add(1, ' tsp rice wine vinegar or Chinese black vinegar<note-ref>, sub white vinegar');
	i.add(3.5, ' tbsp honey');
	i.add(1.5, ' tbsp all-purpose soy sauce<note-ref>, note 3');
	i.add(2, ' tsp sesame oil');

i = new ingredient('To Garnish:');
	i.add(1, ' scallion/shallot stem<note-ref>, sliced');
	i.add(0.5, ' tbsp sesame seeds<note-ref>, toasted');

m = new method('');
	m.add('Preheat oven to 200&deg;C with shelf placed on the highest level. Spray baking tray with oil.');
	m.add('Mix sesame paste and soy sauce in a bowl (to loosen it up, easier to coat chicken). Add chicken, salt and sesame seeds.');
	m.add('Place flour in a separate bowl and coat chicken in flour, shaking off excess. Place chicken on baking tray.');
	m.add('Bake for 12 minutes. Remove from oven.');
	m.add('Flick broiler/grill as high as it will go with shelf about 15cm from the heat source.');
	m.add('Turn chicken. Broiler/grill for 5 minutes until golden and quite crispy (Note 4), then remove.');
	m.add('Meanwhile, mix together Sauce in one bowl and Cornstarch in another.');
	m.add('Heat oil in a wok or skillet (I used a skillet) over medium heat. Add garlic and cook for 30 seconds until fragrant but not browned.');
	m.add('Add Sauce and bring to bubble. Add Cornstarch and cook for 30 seconds until it thickens into a thick syrup.');
	m.add('Remove the Sauce immediately from the stove and pour over the chicken.');
	m.add('Toss chicken in Sauce then sprinkle over Sesame Seeds and Shallots/Scallions to serve. Serve with rice.');

n = new notes();
	n.add('The chicken is sliced rather than diced so that way they are larger pieces that dry out during the cooking period. I use chicken thighs because they are juicier than breast. It can be made with breast but the flesh will be slightly drier.');
	n.add('Sesame paste is a Chinese ingredient that can be found at Asian grocery stores. I honestly cannot tell the difference between it and Tahini (the sesame paste used for hummus). PEANUT BUTTER is also an adequate substitute. I promise! It adds a bit of nutty flavour and acts as the same binding agent.');
	n.add('Please do not use LIGHT or DARK soy sauce. Use an all purpose ordinary soy sauce. I use Kikkoman. You will know it is an all purpose one because it won’t have "light", "dark" or "sweet" soy sauce on the label. Light soy sauce is too salty for this dish and the flavour of dark soy sauce is too intense.');
	n.add('Fact is, baking chicken will not be as crispy as deep frying. But it’s far healthier and it is still crispy! If you want to go all out, use the same coating but deep fry the chicken in oil. For extra extra crunch, fry it twice.');

n = new nutrition();
	n.energy = '425cal';
	n.protein.v = '40.1g';
	n.fat.v = '17.2g';
	n.sfat.v = '3.8g';
	n.chol.v = '111mg';
	n.carbs.v = '26.3g';
	n.sugar.v = '13.5g';
	n.fibre.v = '1g';
	n.Fe.rdi = '17%';
	n.Na.v = '1,043mg';
	n.K.v = '420mg';
	n.Ca.rdi = '6%';
	n.vitA.rdi = '1%';
	n.vitC.rdi = '1%';
n.show();
	


