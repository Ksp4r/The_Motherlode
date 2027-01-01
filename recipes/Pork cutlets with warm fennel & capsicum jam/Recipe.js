const recipeData = {"title":"Pork cutlets with warm fennel & capsicum jam","version":"2.4.0","type":"Main","meal":["Main"],"style":[],"diet":["Nut Free"],"hero":["Pork"],"keyword":["Fast","All in One"]}

//Version 2.4.0






h = new header(`Pork cutlets with warm fennel & capsicum jam`);

i = new info('Prep Time','20 min');

i = new info('Cook Time','40 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Taste Magazine');

i = new ingredient();
	i.add(4, ' pork cutlets','200g each');
	i.add('Sea salt & black pepper');
	i.add('Olive oil','for frying pan');
	i.add(2, ' cloves garlic','skin on, crushed');
	i.add(4, ' fresh thyme sprigs','optional, extra to garnish');
	i.add(60, 'g butter');

i = new ingredient('Fennel & capsicum jam:');
	i.add(60, 'ml extra virgin olive oil');
	i.add(1, ' small fennel bulb','outer layer removed, thinly sliced');
	i.add(1, ' brown onion','thinly sliced');
	i.add(1, ' red capsicum','seeds removed, thinly sliced');
	i.add(1, ' tbsp caster sugar');
	i.add(60, 'ml red wine vinegar');
	i.add(1, ' handful fresh sage leaves','shredded');

m = new method('For the Jam:');
	m.add(`Heat 2 tbsp of olive oil in a large frying pan over medium heat. When hot, add the fennel, onion and capsicum. Season with salt and pepper to taste and add the sugar, the sauté for 5 minutes, or until soft and golden.`);
	m.add(`Add the vinegar and let it bubble for 1 - 2 minutes. Reduce heat to low, add the remaining olive oil and cook for 20 - 25 minutes, or until the onion is well caramelised and jammy. Stir in the sage and cook for 30 seconds, then remove from heat. Transfer to a bowl and set aside to infuse. Wipe the pan clean, ready for the pork.`);
m = new method('Cook the cutlets:');
	m.add(`Using a sharp knife, make incisions into the fat of the cutlets, about 5mm deep and at 2cm intervals, makging sure you don't cut into the meat. Season the cutlets well on both sides.`);
	m.add(`Place the frying pan over high heat and, when hot, add a dash of olive oil. Add the cutlets, garlic and thyme and fry for 2 - 3 minutes, or until coloured. Turn and fry for a further 2 - 3 minutes on the other side, pushing the thyme under the pork and breaking up the garlic a little. Towards the end of the cook tim e, add the butter and baste the cutlets with it.`);
	m.add(`Transfer the cutlets to a plate and rest for 5 minutes, spooning over all the pan juices.`);
	m.add(`To serve, place spoonfuls of jam on warm serving plates. top each with a cutlet and finish with a drizzle of the resting juices. Garnish with extra thyme sprigs, if desired.`);


