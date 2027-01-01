const recipeData = {"title":"Chinese Broccoli with Oyster Sauce","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Chinese Broccoli with Oyster Sauce`,`Side`,`Real Restaurant Style Chinese Broccoli with Oyster Sauce, a classic at Yum Cha (Dim Sum).  This sauce is the real deal, and it requires more than just oyster sauce to make it restaurant style! This sauce goes fabulously with any Chinese greens, like bok choy and pak choy.`);

i = new info('Prep Time', '3 min');

i = new info('Cook Time', '5 min');

i = new serving('Yield', 2, 'serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(1, ' bunch Chinese broccoli');
	i.add(1, ' tsp cornflour/cornstarch');
	i.add(6, ' tbsp water');
	i.add(1, ' tbsp oyster sauce');
	i.add(0.5, ' tsp dark soy sauce');
	i.add(1, ' tbsp Shaoxing wine<note-ref>, Note 1');
	i.add(0.5, ' tsp sesame oil');
	i.add(0.5, ' tbsp vegetable/peanut/canola oil');
	i.add(0.5, ' tsp sugar');
	i.add(1, ' clove garlic<note-ref>, finely grated');
	i.add(1, ' tsp ginger<note-ref>, finely grated');


m = new method('');
	m.add('Trim ends off Chinese Broccoli. If any stems are super thick, cut them in half.<note-ref> You want all stems approximately the same width');
	m.add('Steam Chinese Broccoli using whatever method you want - I microwave in a steamer on high for 4 minutes. The stem should be just cooked - not super soft and floppy.');
	m.add('Stack the Chinese broccoli together and cut into 10cm lengths, then stack neatly on top of each other.');
	m.add('Combine water and corn flour in small saucepan, mix to dissolve.');
	m.add('Then add remaining ingredients, turn stove onto medium and bring to boil. Boil for 30 seconds to allow to thicken, then remove from stove.');
	m.add('Drizzle over Chinese broccoli and serve. Best served warm.');

n = new notes();
	n.add('Chinese cooking wine can be substituted with Mirin, cooking sake or dry sherry. Non alcoholic sub - leave this out, then substitute chicken stock/broth for the water.');

n = new nutrition();
	n.energy = '91cal';
	n.protein.v = '4.5g';
	n.fat.v = '4.5g';
	n.sfat.v = '0.8g';
	n.carbs.v = '8.7g';
	n.sugar.v = '1.1g';
	n.Fe.v = '0.9mg';
	n.Na.v = '439mg';
	n.K.v = '22mg';
	n.Ca.v = '50mg';
	n.vitA.v = '19,000IU';
	n.vitC.v = '149.3mg';
n.show();
	


