const recipeData = {"title":"Pad See Ew","version":"2.4.0","type":"Main","meal":["Main","Noodles"],"style":["Thai"],"diet":[],"hero":["Chicken Thigh"],"keyword":["Fast"]}

//Version 2.4.0






h = new header(`Pad See Ew`,`Main`);
	h.add('Pad See Ew (which means Stir Fried Soy Sauce noodles) is one of the most popular Thai street foods. Traditionally made with Sen Yai which are wide, thin rice noodles which are not that easy to come by. So use dried rice noodles instead – I’ve eaten enough Pad See Ew at Thai restaurants to assure you that there is no compromise on flavour!');
	h.add('<strong>Key Tip For Success:</strong> Cook the chicken separately from the noodles. Home stoves are no match for the fierce heat of restaurant and street vendor burners. You have to cook separately to get caramelisation on the noodles which is key for authentic flavour. If you don’t, the noodles will just stew and your dish will lack flavour!');
	
i = new info('Prep Time','8 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(300, 'g dried Pad Thai noodles','or 450g fresh Sen Yai noodles, note 1');

i = new ingredient('Sauce:');
	i.add(3, ' tsp dark soy sauce','note 2');
	i.add(2.25, ' tbsp oyster sauce');
	i.add(1.5, ' tbsp light soy sauce','or all-purpose, note 2');
	i.add(3, ' tsp white vinegar');
	i.add(3, ' tsp sugar');

i = new ingredient('Stir Fry:');
	i.add(3, ' tbsp peanut / vegetable oil','separated');
	i.add(3, ' cloves garlic','very finely chopped');
	i.add(225, 'g chicken thigh','boneless and skinless, sliced, note 3');
	i.add(1.5, ' large egg');
	i.add(6, ' stems Chinese broccoli','note 4');

m = new method('Preparation:');
	m.add('Trim the ends of the Chinese broccoli, cut into 7.5cm pieces. Separate leaves from stems. Cut thick stems in half vertically so they’re no wider than 0.8cm thick.');
	m.add('Mix the sauce ingredients together until the sugar dissolves.');
	m.add('Prepare the noodles according to packet directions and drain. <note-ref>Time it so they’re cooked just before using – do not leave cooked rice noodles lying around, they break in the wok.</note-ref>');

m = new method('Cooking:');
	m.add('Heat 1&frac12; tbsp oil in a very large heavy based skillet or wok over high heat. Add the garlic and cook for 15 seconds, then add the chicken and cook until it mostly changes from pink to white.')
	m.add('Add the Chinese broccoli stems and cook until the chicken is almost cooked through. Add the broccoli leaves and cook until just wilted.');
	m.add('Push everything to one side, crack in the egg and scramble. Remove to a plate. <note-ref>Scrape the wok clean.</note-ref>');
	m.add('Heat the remaining oil in the wok over high heat until smoking. <note-ref>Heat is key!</note-ref> Add the noodles and sauce and fry, tossing as few times as possible to disperse the sauce, for 1  -1&frac12; minutes to make the edges of the noodles caramelise.');
	m.add('Quickly add the chicken and vegetables back in and toss to disperse. Serve immediately.');
	
n = new notes();
	n.add('Pad See Ew is traditionally made with Sen Yai fresh rice noodles which are wide, flat rice noodles. These are hard to handle and quite difficult to find, even at Asian grocery stores – you need to go to a Thai grocery store.');
		n.write('Easiest to use wide, dried rice stick noodles. I use Pad Thai noodles, the widest you can find at supermarkets.');
		n.write('Can be made with other noodles, fresh or dried, rice or egg noodles. However, I do not recommend using vermicelli as it is too thin for the strong flavours of the sauce.');
	n.soySauce();
	n.add('You can substitute the chicken with other proteins suitable for stir frying, even tofu or prawns.');
	n.add('If you can’t find Chinese broccoli (Gai Lan, Kai lan), you can substitute with other leafy Chinese vegetables such as pak choy or bok choy. Or use broccolini – cut them in half lengthwise.');
	
n = new nutrition();
	n.serve = 260;
	n.energy.cals = 510;
	n.carbs.g = 73.4;
	n.protein.g = 25.1;
	n.fat.g = 13.2;
	n.sfat.g = 2;
	n.chol.mg = 105;
	n.Na.mg = 406;
	n.K.mg = 169;
	n.fibre.g = 1.6;
	n.sugar.g = 2.9;
	n.vitA.IU = 9600;
	n.vitC.mg = 75.1;
	n.Ca.mg = 40;
	n.Fe.mg = 1.4;
n.show();


