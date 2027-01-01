const recipeData = {"title":"Crispy Shredded Chicken Stir Fry","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Crispy Shredded Chicken Stir Fry`,`Main`);
	h.add('This is a super quick stir fry made using the chicken and braising liquid from my ' + lnk('Chinese Crispy Shredded Chicken','Chinese Crispy Shredded Chicken.') + '  It freezes extremely well so is fantastic to have on hand for fast midweek meals. I made this stir fry using Chinese Broccoli but you can use whatever vegetables you wish. Bean sprouts, carrots, other Chinese greens, broccoli and sliced onion would go particularly well in this dish.');

i = new info('Prep Time', '5 min');

 i = new info('Cook Time', '5 min');

 i = new serving('Yield', 4, 'Serves');

 i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(300, 'g dried rice stick noodles','note 1');
	i.add(4, ' tbsp vegetable/canola/peanut oil');
	i.add(4, ' cloves garlic','smashed, note 2');
	i.add(2, ' cups ' + lnk('Chinese Crispy Shredded Chicken','Crispy Shredded Chicken'));
	i.add(1, ' cup ' + lnk('Chinese Crispy Shredded Chicken','Crispy Shredded Chicken') + ' braising liquid','note 3');
	i.add(2, ' tbsp Sriracha sauce','optional, or any hot sauce or chilli paste');
	i.add(6, ' cups Chinese broccoli','tightly packed, leaves separated from stems, stems cut vertically into thin sticks');

m = new method('');
	m.add('Cook / soak rice stick noodles according to packet instructions. Drain and set aside.');
	m.add('Heat oil in wok or large fry pan over high heat.');
	m.add('Add garlic and stir fry for 30 seconds to flavour the oil. Remove and discard garlic.');
	m.add('Add the Chinese broccoli stems and Shredded Chicken and stir fry for 1&frac12; minutes.');
	m.add('Add the noodles, braising liquid and Sriracaha (if using) and stir fry, tossing the noodles rapidly to coat with the sauce for about 1 minute. The sugar in the braising liquid should make the noodles char a bit.');
	m.add('Add the Chinese broccoli leaves and toss to mix in with the noodles, then remove from heat. The Chinese broccoli leaves will continue to cook from the residual heat. Serve immediately.');

n = new notes();
	n.add('You can buy rice stick noodles at supermarkets nowadays and they are usually very cheap, the price (usually less) of pasta. They are available in the Asian section. Rice stick noodles are thick flat noodles, about the width of fettucine. Cook them according to the packet instructions. Some brands say you can just soak them in boiling water for 3 to 5 minutes. Some say boil them in water for a few minutes. Always undercook them slightly (like pasta - just cook them so they are al dente). Overcooked rice noodles are sticky and will break apart when you stir fry them.');
	n.add('Using smashed garlic cloves is a wonderful way to add garlic flavour to stir fries without the risk of having burnt bits of minced garlic throughout the stir fry. Just bang down on unpeeled cloves with the side of your knife to burst the garlic open (but still roughly stays as one piece). Then the skin will slip right off.');
	n.add('The chicken is slow cooked in a classic Chinese braising liquid. The braising liquid can be used for many things, including salad dressings, as a sauce to drizzle over the chicken, and also as a stir fry sauce which is how it is used in this recipe.');

n = new nutrition();
	n.energy.cals = 476;
	n.protein.g = 27.7;
	n.fat.g = 16.3;
	n.sfat.g = 2.6;
	n.chol.mg = 54;
	n.carbs.g = 56.5;
	n.sugar.g = 1.8;
	n.fibre.g = 0.9;
	n.Fe.rdi = '8%';
	n.Na.mg = 394;
	n.K.mg = 147;
	n.Ca.rdi = '5%';
	n.vitA.rdi = '285%';
	n.vitC.rdi = '137%';
n.show();



