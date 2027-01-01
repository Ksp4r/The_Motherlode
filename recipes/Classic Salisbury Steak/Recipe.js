const recipeData = {"title":"Classic Salisbury Steak","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Classic Salisbury Steak`,`Main`,`Salisbury Steak is a classic dinner that just got better! Flavorful and tender beef patties covered in a comforting mushroom gravy.`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 8, 'Serves');

i = new info('Derivative','Lauren’s Latest');

i = new ingredient('Steak:');
	i.add(910, 'g ground beef<note-ref>, the leaner the better</note-ref>');
	i.add(160, 'g onion<note-ref>, finely chopped</note-ref>');
	i.add(2, ' large eggs');
	i.add(54, 'g garlic and herb breadcrumbs');
	i.add(1, ' tbsp Worcestershire sauce');
	i.add(61, 'g whole milk');
	i.add('Salt and pepper<note-ref>, to taste</note-ref>');
	i.add(1.5, ' tbsp + 1&frac12; tbsp olive oil<note-ref>, divided, + 1 tbsp as needed</note-ref>');

i = new ingredient('Gravy:');
	i.add(230, 'g mushrooms<note-ref>, sliced</note-ref>');
	i.add(4, ' tbsp butter');
	i.add(4, ' tbsp plain flour');
	i.add(300, 'g beef consommé');
	i.add(480, 'g beef broth');
	i.add(1, ' tbsp Worcestershire sauce');
	i.add(1, ' tsp Dijon mustard');
	i.add('Salt and pepper');

m = new method('');
	m.add('In a large bowl, measure and combine the ground beef with the onion, eggs, bread crumbs, Worcestershire, milk, salt and pepper. Divide mixture into 8 even portions and form into oval patties.');
	m.add('In a large, deep skillet, heat 1&frac12; tbsp olive oil over medium heat. Brown four patties evenly, about 4-5 minutes each side and remove. Add remaining olive oil and repeat browning the next four patties. Remove from pan and set aside.');
	m.add('In remaining pan juices, cook mushrooms until tender, about 3 minutes. Remove from pan. <note-ref>If there isn’t enough grease left, add in another tablespoon of olive oil.</note-ref>');
	m.add('For the gravy, melt butter in same hot pan. Sprinkle in flour and whisk to create a paste. Cook one minute. Whisk in beef consommé and beef broth and bring to boil to thicken. Reduce heat to simmer and stir in Worcestershire sauce and dijon mustard. Taste and add salt and pepper as needed.');
	m.add('Add in mushrooms and cooked steaks. Coat in gravy, cover and cook on low until salisbury steaks are cooked completely through, 15 minutes or so. Serve hot with any desired side dishes.');

n = new notes();
	n.add('For a thicker gravy, use 1 cup of beef broth. For a thinner gravy, add in more beef broth until desired consistency is reached.');
	n.add('The thickness of your steaks will determine how long it will take to cook them through. Try to aim for no more than 1 inch thick.');

n = new nutrition()l
	n.energy = '477kcal';
	n.protein.v = '25g';
	n.fat.v = '36g';
	n.sfat.v = '14g';
	n.chol.v = '143mg';
	n.carbs.v = '13g';
	n.sugar.v = '3g';
	n.fibre.v = '1g';
	n.Fe.v = '4mg';
	n.Na.v = '595mg';
	n.K.v = '605mg';
	n.Ca.v = '67mg';
	n.vitA.v = '269IU';
	n.vitC.v = '3mg';
n.show();
	


