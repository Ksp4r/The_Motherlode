const recipeData = {"title":"Classic Pumpkin Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Classic Pumpkin Soup`,`Main`,`Just a touch of cream adds a hint of luxury to this super easy pumpkin soup! If you don’t have cream, use milk or add a knob of butter. Make this with any type of pumpkin.`);

i = new info('Prep Time', '5 min');
i = new info('Cook Time', '10 min');
i = new serving('Yield', 4, 'Serves');
i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(1200, 'g pumpkin<note-ref>, unpeeled weight, note 1</note-ref>');
	i.add(1, ' white, brown or yellow onion<note-ref>, sliced</note-ref>');
	i.add(2, ' cloves garlic<note-ref>, peeled whole</note-ref>');
	i.add(750, 'ml vegetable or chicken broth/stock<note-ref>, low sodium</note-ref>');
	i.add(250, 'ml water');
	i.add('Salt and pepper');
	i.add(185, 'ml cream<note-ref>, to finish, note 2</note-ref>');

m = new method('');
	m.add('Cut the pumpkin into 3cm slices. Cut the skin off and scrape seeds out. Cut into 4cm chunks.');
	m.add('Place the pumpkin, onion, garlic, broth and water in a pot - liquid won’t quite cover all the pumpkin. Bring to a boil, uncovered, then reduce heat and let simmer rapidly until pumpkin is tender (check with butter knife) - about 10 minutes.');
	m.add('Remove from heat and use a stick blender to blend until smooth.<note-ref> Note 3.</note-ref>');
	m.add('Season to taste with salt and pepper, stir through cream. <note-ref> Never boil soup after adding cream, cream will split.</note-ref>');
	m.add('Ladle soup into bowls, drizzle over a bit of cream, sprinkle with pepper and parsley if desired. Serve with crusty bread!');

n = new notes();
	n.add('1.2kg pumpkin before peeling and removing seeds. Approximate is fine. To make this with canned pumpkin puree, you will need 2 cans. Add it in place of the fresh pumpkin and follow recipe as is.');
	n.add('Cream will add a layer of richness to the mouthfeel. But it is truly still delicious even made without - I often make it with just milk. To add a rich finish, I sometimes stir through a bit of butter instead!');
	n.add('You can use a blender BUT you must make sure that the soup is cooled slightly before blending it, otherwise you will find out the hard way that hot soup + blender = soup explosion (literally, the lid will blow off the blender when you start blending it).');
	n.label('Flavour Variations:');
	n.add('<strong>Curried Punpkin Soup: </strong>Stir in a touch of curry powder once you blitz it, add little by little.<br/><br/><strong>Thai Red Curry:</strong> start by sautéing 2 tbsp red curry paste in &frac12; tbsp oil over medium heat. Cook for 2 minutes until really fragrant, then proceed with recipe. <note-ref>Add liquids and pumpkin etc.</note-ref> Then instead of using cream, use coconut cream. Garnish with coriander/cilantro. SO GOOD!<br/><br/><strong>Ginger:</strong> Sauté 1 tbsp finely chopped ginger in &frac12; tbsp oil or butter, then proceed with recipe.<br/><br/><strong>Lightly spiced:</strong> Stir in &frac12; tsp each cumin, coriander and smoked paprika. <br/><br/><strong>Tumeric:</strong> 1&frac12; tsp each ground turmeric, coriander and &frac14; tsp cayenne pepper.');

n = new nutrition();
	n.serve = '561g';
	n.energy = '189cal';
	n.protein.v = '3g';
	n.fat.v = '11g';
	n.sfat.v = '6g';
	n.chol.v = '40mg';
	n.carbs.v = '22g';
	n.sugar.v = '9g';
	n.fibre.v = '1g';
	n.Fe.v = '2.1mg';
	n.Na.v = '723mg';
	n.K.v = '912mg';
	n.Ca.v = '81mg';
	n.vitA.v = '22,095IU';
	n.vitC.v = '25mg';
n.show();
	


