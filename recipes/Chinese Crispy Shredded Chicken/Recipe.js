const recipeData = {"title":"Chinese Crispy Shredded Chicken","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chinese Crispy Shredded Chicken`,`Main`,`This is one of those Chinese dishes that tastes great even if you have to substitute one or two of the ingredients or get the quantities a bit wrong. I really encourage you to go to an Asian Grocery store to get Chinese cooking wine because it is so cheap! This shredded chicken is great served on rice, ` + lnk(`Crispy Shredded Chicken Stir Fry`,`with noodles,`) + ` in fried rice, stir fries or even on salads.`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '8 hrs');

i = new serving('Yield', 10, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(2000, 'g whole chicken<note-ref>, skin on');
	i.add(2.5, ' cups Shaoxing wine<note-ref>, note 1');
	i.add(0.75, ' cup brown sugar<note-ref>, sub white sugar');
	i.add(0.25, ' cup black vinegar<note-ref>, sub malt vinegar / white vinegar');
	i.add(1.25, ' cups light soy sauce<note-ref>, sub &frac34; cup all-purpose soy sauce + &frac12; cup water + 1 tsp salt');
	i.add(3, ' tbsp ginger<note-ref>, peel on, coarsley chopped');
	i.add(4, ' cloves garlic<note-ref>, crushed');
	i.add(3, ' tbsp vegetable/peanut/canola oil');

m = new method('Slow Cooker:');
	m.add('Place all ingredients except the oil in slow cooker and cook on low for 8 hours.');

m = new method('Stove Top:');
	m.add('Place all ingredients except the oil in a pot in which the chicken fits quite snugly but not tightly. Put lid on and bring to boil over high heat. Turn heat down to low and let it simmer for 1&frac12;-2 hours, until the meat is very tender and falling off the bone.<note-ref> You don’t want the sides of the chicken pressed up tightly against the wall of the pot.');

m = new method('Shredding and Crisping:');
	m.add('Remove chicken from braising liquid. Shred with your hands or 2 forks, including the skin. The meat should fall off very easily.');
	m.add('Heat 1 tbsp of oil over high heat in a large heavy based pan. Add some of the chicken, without crowding the pan, and drizzle over braising liquid.');
	m.add('Cook until the underside is browned and crispy, about 1&frac12; minutes, then remove from the pan. don’t flip the chicken.<note-ref> Note 3.');
	m.add('Repeat with the remaining chicken.');
	m.add('Serve with rice, on rice stick noodles or on a salad with the remaining braising liquid on the side. it’s also great in fried rice.');

n = new notes();
	n.add('Shaoxing wine is available in large supermarkets but I really recommend going to an Asian grocery store where you can pick up a 750 ml / 25 oz bottle for as little as $0.99! it’s also known as Chinese cooking wine, Shaohing, Shaoshing.');
	n.add('To crush garlic cloves, just bang down on the clove (skin on) with the side of a knife or meat mallet so it bursts open but is still largely one piece. The skin should slip straight off.');
	n.add('By only browning one side of the chicken, you get both the crunchy brown bits as well as retaining the incredible juiciness of the shredded chicken.');
	n.add('This freezes really well, before or after browning the chicken. Just divide into freezer bags, label then freeze. If you froze it before browning the chicken, then brown it after thawing.');

n = new nutrition();
	n.energy = '440cal';
	n.protein.v = '60.2g';
	n.fat.v = '10.3g';
	n.sfat.v = '2.5g';
	n.chol.v = '154mg';
	n.carbs.v = '15g';
	n.sugar.v = '11.2g';
	n.Fe.rdi = '15%';
	n.Na.v = '1,927mg';
	n.K.v = '489mg';
	n.Ca.rdi = '5%';
	n.vitA.rdi = '1%';
	n.vitC.rdi = '1%';
n.show();
	


