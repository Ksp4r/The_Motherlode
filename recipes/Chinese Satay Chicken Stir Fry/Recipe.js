const recipeData = {"title":"Chinese Satay Chicken Stir Fry","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chinese Satay Chicken Stir Fry`,`Main`,`My homemade copycat of the Chinese takeout favourite - chicken satay stir fry! The coconut and peanut flavour is not as intense as Malaysian and Thai satay sauce, and the satay seasoning flavour is stronger. The chicken is tenderised the way Chinese restaurants do - perfect to make breast nice and juicy. This step is optional, but I think it’s worth it for a true Chinese restaurant experience! MARINATING TIME: 20 minutes for tenderising, 10 minutes for seasoning, both optional.`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '5 min');

i = new info('Derivative');
	i.add(4, 'Serves');

i = new ingredient('Stir Fry:');
	i.add(500, 'g chicken breast');
	i.add(1.5, ' tsp bicarb soda<note-ref>, optional');
	i.add(2, ' tbsp peanut oil<note-ref>, or other plain oil');
	i.add(2, ' onions<note-ref>, finely chopped');
	i.add(4, ' cloves garlic<note-ref>, minced');
	i.add('Shallots/scallions<note-ref>,optional, sliced');

i = new ingredient('Satay seasoning:');
	i.add(1, ' tsp coriander powder');
	i.add(1, ' tsp cumin powder');
	i.add(0.5, ' tsp tumeric powder');
	i.add(0.5, ' tsp chilli powder<note-ref>, note  1');
	i.add(3, ' tsp curry powder<note-ref>, note 2');
	i.add(1, ' tsp salt');
	i.add(0.5, ' tsp white pepper');

i = new ingredient('Satay Sauce:');
	i.add(3, ' tbsp smooth peanut butter');
	i.add(4, ' tsp brown sugar');
	i.add(2, ' tsp light soy sauce<note-ref>, note 3');
	i.add(4, ' tsp rice vinegar');
	i.add(4, ' tsp Sriracha<note-ref>, or other hot sauce');
	i.add(1, ' tsp lemongrass paste<note-ref>, note 4');
	i.add(2/3, ' cup coconut milk<note-ref>, full fat');
	i.add(0.5, ' cup water');

m = new method('Tenderise the Chicken:');
	m.add('Cut chicken in half length wise then slice thinly. Place in a bowl with bicarb soda, use fingers to coat. Set aside for 20 minutes.');
	m.add('Rinse well, pat dry with paper towel then place in a bowl.');

m = new method('Season the Chicken:');
	m.add('Mix together Seasoning.');
	m.add('Sprinkle 1 tsp of Seasoning over chicken. Mix to coat then set aside for 10 minutes.<note-ref> Setting aside is not critical and can be skipped.');

m = new method('Mix the Sauce:');
	m.add('Place all the sauce ingredients except water in a bowl. Add remaining Seasoning. Mix, then add water and mix.');

m = new method('Stir Fry:');
	m.add('Heat oil in wok or skillet over high heat. Add onion and garlic, stir fry for 1 minute.');
	m.add('Add chicken and stir fry for 2 minutes until just cooked through and a bit browned.');
	m.add('Lower heat slightly, then add Sauce. Stir fry until it reduce down and becomes thicker - 1 to 1 1/2 minutes.');
	m.add('Serve immediately with rice - or for a low carb, low cal option, try ' + lnk('Cauliflower Rice','Cauliflower Rice!') + ' Garnish with sliced shallots/scallions if desired.');

n = new notes();
	n.add('If you Can’t find pure ground chili, substitute with cayenne pepper.');
	n.add('Any curry powder is fine, I use Clive of India, Keens and packets of ground spice labelled simply as "Curry Powder".');
	n.add('All-purpose soy sauce can also be used. I don’t recommend dark soy sauce as the flavour is too intense.');
	n.add('I like using Lemongrass Paste instead of fresh lemongrass because it can be stirred straight into the sauce. Fresh lemongrass is tougher and needs to be very finely chopped and be sautéed then incorporated into the sauce. This is a quick recipe so I use paste instead because it’s easier! Here in Australia, I purchase lemongrass paste in tubes in the fresh produce section of supermarkets. Lemongrass in a jar will also work just fine.');
	n.add('it’s optional to tenderise chicken, called ' + lnk('Velveting Chicken','Velveting') + ', so it’s really soft like at Chinese restaurants.');

n = new nutrition();
	n.energy = '484cal';
	n.protein.v = '36.5g';
	n.fat.v = '31.1g';
	n.sfat.v = '13.1g';
	n.chol.v = '94mg';
	n.carbs.v = '15.6g';
	n.sugar.v = '7.8g';
	n.fibre.v = '3.7g';
	n.Fe.rdi = '13%';
	n.Na.v = '838mg';
	n.K.v = '646mg';
	n.Ca.rdi = '23%';
	n.vitA.rdi = '1%';
	n.vitC.rdi = '10%';
n.show();
	


