const recipeData = {"title":"Beef Soba Noodles with Green Beans","version":"2.4.0","type":"Main","meal":["Main","Noodles"],"style":["Japanese"],"diet":[],"hero":["Beef Rump"],"keyword":["Fast","Simple"]}

//Version 2.4.0






h = new header(`Beef Soba Noodles with Green Beans`,`Main`);
	h.add('A fusion Japanese soba noodle dish with an amazing dressing that matches perfectly with the juicy steak slices and for slurping up the soba noodles. Fantastic quick meal for hot summer nights!');

i = new info('Style','Japanese');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Steak:');
	i.add(400, 'g rump / sirloin beef steak','excess fat trimmed, note 4');
	i.add(2, ' tsp vegetable oil');
	i.add(360, 'g soba','note 5');
	i.add(400, 'g green beans','trimmed');
	i.add(2, ' scallions / shallots','finely sliced');
	i.add(2, ' tbsp crispy Asian shallots','note 6');
	
i = new ingredient('Dressing:');
	i.add(3, ' tbsp light soy sauce','or all-purpose, note 1');
	i.add(5, ' tbsp peanut oil');
	i.add(6, ' tbsp rice vinegar','note 2');
	i.add(2, ' tbsp mirin','note 3');
	i.add(4, ' tsp brown sugar');
	i.add(4, ' tsp ginger','minced');
	i.add(2, ' cloves garlic','minced');

m = new method('');
	m.add('Take the steak out of the fridge 30 minutes prior to cooking (or 15 minutes if it’s a stinking hot summer day).');
	m.add('Combine dressing ingredients in a jar and shake.');
	m.add('Heat the oil in a skillet over high heat until smoking, then cook the steak to your liking. I like mine medium rare <note-ref>, perfect for absorbing the flavours of the delicious dressing,</note-ref> so I cook this rump steak for 2 minutes on the first side and 1 minute 45 seconds on the second side. ');
	m.add('Transfer to a plate and loosely cover with foil. Rest for 5 minutes, then slice into fairly thin slices against the grain.');
	m.add('Meanwhile, bring a pot of water to boil. Cook the soba according to packet instructions. For the last 1 minute of cooking, add the green beans.');
	m.add('Drain the noodles and beans and rinse under cold water to stop them from cooking further and to cool the noodles. Roughly separate beans from noodles.');
	m.add('To serve, divide the noodles between 2 bowls, top with the beans then the steak slices. Drizzle with the dressing (over the steak and noodles), then garnish with shallot slices and Crispy Asian Shallots.');

n = new notes();
	n.soySauce();
	n.add('Rice vinegar can be substituted with white wine vinegar (same amount) or normal white vinegar but reduce to 1&frac12; tbsp. ');
	n.add('Mirin is a sweetened Japanese rice wine which is now readily available throughout Australia even at supermarkets. If you cannot consume alcohol, this can be substituted with 1 tsp honey and 2 tsp white wine vinegar.');
	n.add('This can be made with any quick grilling cut of beef. I like making this with rump and sirloin.');
	n.add('In Australia, soba noodles come in 270g packets and come bundled in 90g bundles (1 serving).');
	n.add('Crispy Asian Shallots (deep fried salted slices of shallots) really are the perfect finish for this dish, they provide texture and flavour. They can be purchased from Asian grocery stores or the Asian section of most major supermarkets in Australia. They are addictive and I put them on many things - like into salads.');
	n.add('The majority of the calories in this recipe are from the soba noodles. 90g dried soba is quite a generous serving. ');

n = new nutrition();
	n.serve = 342;
	n.energy.cals = 702;
	n.protein.g = 45.9;
	n.fat.g = 28.1;	
	n.sfat.g = 3.6;
	n.carbs.g = 72;
	n.sugar.g = 6.8;
	n.fibre.g = 3.9;
	n.Fe.mg = 3.6;
	n.Na.mg = 1569;
	n.K.mg = 475;
	n.Ca.mg = 80;
	n.vitA.IU = 700;
	n.vitC.mg = 23.8;
n.show();
	


