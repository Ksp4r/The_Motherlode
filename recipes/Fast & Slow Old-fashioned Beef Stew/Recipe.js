const recipeData = {"title":"Fast & Slow Old-fashioned Beef Stew","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Nut Free","Lactose Free"],"hero":["Beef Chuck"],"keyword":["Slow Cooker"]}

//Version 2.3.1






h = new header(`Fast & Slow Old-fashioned Beef Stew`,`Main`);

i = new info('Prep Time', '20 min');

i = new info('Cook Time', '1, ' hr 30 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Better Homes & Gardens');

i = new ingredient('');
	i.add(1000, 'g beef chuck roast','or beef stew meat, fat trimmed, cut into 2.5cm pieces');
	i.add(0.25, ' cup plain flour');
	i.add(0.5, ' tsp salt');
	i.add(0.25, ' tsp black pepper');
	i.add(3, ' tbsp vegetable oil');
	i.add(3, ' cups beef broth','reduced sodium');
	i.add(2, ' medium onions','cut into thin wedges');
	i.add(1, ' cup celerey','thinly sliced');
	i.add(2, ' tbsp Worcestershire sauce');
	i.add(1, ' tsp dried oregano / thyme','crushed');
	i.add(4, ' red potatoes','cubed 2.5cm');
	i.add(4, ' carrots','bias sliced 6mm');

i = new ingredient('Fast Cook:');
	i.add(3, ' cups vegetable juice');

i = new ingredient('Slow Cook:');
	i.add(2, ' cups vegetable juice');
	i.add(1, ' bay leaf');

m = new method('');
	m.add('In a large plastic bag combine flour, salt, and pepper. Add meat to bag; shake until evenly coated.');
	m.add('In a large pot or Dutch oven brown the meat in the oil over medium-high heat. <note-ref>In 2 batches.</note-ref>');
	
m = new method('Fast Cook:');
	m.add('Return all meat to pot. Stir in vegetable juice, broth, onions, celery, Worcestershire sauce, and oregano. Bring to a boil, then reduce heat. Simmer, covered, for 1 hour.');
	m.add('Stir potatoes and carrots into stew. Return to a boil, reduce heat and simmer, covered, for 30 - 40 minutes or until meat and vegetables are tender. Season to taste with salt and pepper and serve.');

m = new method('Slow Cook:');
	m.add('In a 4 - 6L slow cooker layer the browned meat, onions, celery, potatoes, and carrots. ');
	m.add('Combine vegetable juice, broth, Worcestershire sauce, oregano, marjoram, and bay leaf. Pour over meat and vegetables in slow cooker.');
	m.add('Cover and cook on low for 10 - 12 hours or on high for 5 - 6 hours or until meat and vegetables are tender.');

n = new notes();
	n.add('With the Slow Cooker method, the nutritional values change slightly:');
	n.sub('Energy: 404cal');
	n.sub('protein: 38g');
	n.sub('Carbohydrates: 31g');
	n.sub('Fibre: 4g');
	n.sub('Sugar: 8g');
	n.sub('Vitamin C: 12.6mg');
	n.sub('Sodium: 761mg');
	n.sub('Iron: 4.6mg');

n = new nutrition();
	n.energy.cals = 413;
	n.fat.g = 13;
	n.chol.mg = 98;
	n.Na.mg = 831;
	n.carbs.g = 33;
	n.sugar.g = 10;
	n.protein.g = 39;
	n.vitC.mg = 49.8;
	n.Ca.mg = 92;
	n.Fe.mg = 4.8;
	n.K.mg = 1443;
n.show();



