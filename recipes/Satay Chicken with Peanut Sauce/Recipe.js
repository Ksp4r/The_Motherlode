const recipeData = {"title":"Satay Chicken with Peanut Sauce","version":"3.0.0","type":"Main","meal":["Main"],"style":["Indonesian"],"diet":[],"hero":["Chicken","Peanuts"],"keyword":["Fast"]}

//Version 3.0.0





base = 12

h = new header(`Satay Chicken with Peanut Sauce`);
	h.add(`Though Satay Chicken is better known as Thai or Malaysian food, it actually originated from Indonesia and the Indonesian version is by far the simplest. The Peanut Sauce is my own – refer to the notes for why I prefer this to the authentic version. It is thick so it is great for dolloping, rather than a thin dipping sauce. Satay Chicken is fabulous for outdoor BBQ’s, parties and for fast midweek meals! They also reheat really well in the microwave. They can be cooked on the outdoor grill, on the stove or under the grill/broiler.`);

new info('Style');

new info('Prep Time', '15 min');

new info('Cook Time','20 min');

new serving('Yield', base, 'Skewers');

new info('Derivative',`RecipeTin Eats`);

i = new ingredient('Chicken:');
	i.add(500, 'g chicken thigh fillets','skinless and boneless');
	i.add(2.5, ' tbsp kecap manis','note 1');
	i.add(1, ' tbsp unsalted butter','melted');
	i.add(12, ' small bamboo skewers');

i = new ingredient('Peanut Sauce:');
	i.add(1, ' tbsp cooking oil','peanut / canola / vegetable');
	i.add(2, ' cloves garlic','minced');
	i.add(1, ' small onion','diced, red / brown / white');
	i.add(3, ' birds eye chillis','sliced, sub with hot sauce');
	i.add(0.5, ' cup peanut butter');
	i.add(1, ' cup coconut milk','full fat recommended');
	i.add(2.5, ' tbsp kecap manis','note 1');
	i.add(0.5, ' tbsp soy sauce');
	i.add(0.5, ' tsp salt');
	i.add(0.25, ' cup roasted peanuts','unsalted, crushed');
	i.add(2, ' tbsp fresh lime juice');

i = new ingredient('Garnish:','(Optional)');
	i.add('Crushed peanuts');
	i.add('Lime wedges');
	i.add('Sliced shallots');

m = new method('Chicken:');
	m.add(`Cut the chicken into 1.5cm cubes. thread onto the skewers. <note-ref> 4 - 5 per skewer.</note-ref>`);
	m.add(`Combine the kecap manis and butter, then brush onto the chicken.`);
	m.add(`Cook the skewers on a hot BBQ, or on the stove in a large, non-stick frying pan. <note-ref>Add a splash of oil, and make sure the skewers fit in the pan. Grill / broiler will also work.</note-ref>`);
	m.add(`Serve, garnished with crushed peanuts, shallots, lime wedges and peanut sauce on the side.`);

m = new method('Peanut Sauce:');
	m.add(`Heat oil in a small saucepan over medium-high heat. Add the garlic, onion and chillis and cook for 3 minutes until the onion is translucent.`, 5);
	m.add(`Turn the heat down to medium and add the peanut butter, coconut milk, kecap manis, soy sauce and salt. Simmer for 10 minutes, whisking occasionally.`);
	m.add(`Use a handheld stick to puree so the onion and chilli blends throughout the sauce. <note-ref>This is key! See note 2.</note-ref> Stir through the crushed peanuts and lime juice and simmer for 2 minutes.`);
	m.add(`Allow to cool slightly before serving at room temperature. <note-ref> It will thicken.</note-ref>`);

n = new notes();
	n.add(`Kecap manis is a thick soy sauce that has the consistency of syrup. it can be found in the Asian or sauce section of supermarkets and is cheap. It tastes like sweet soy sauce with smokeyness, and it is a key ingredient in this recipe. It's the secret ingredient in 90% of Indonesian recipes.`);
	n.add(`If you puree in a blender, make sure the sauce cools before you blend it. otherwise it will literally explode when you start whillzing it and sauce will splatter everywhere.`);
	n.add(`This recipe makes more Peanut Sauce than you will need. It is hard to make a smaller batch. It goes great with steamed vegetables and rice, and lasts for at least a week in the fridge (it should last longer, but I think the flavour might fade). Freshen up leftover peanut sauce with a squeeze of fresh lime juice.`);

n = new nutrition();
	n.serve = '46g (+ 16g sauce)';
	


