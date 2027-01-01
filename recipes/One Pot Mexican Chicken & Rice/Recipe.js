const recipeData = {"title":"One Pot Mexican Chicken & Rice","version":"2.4.0","type":"Main","meal":["Main","Rice"],"style":["Mexican"],"diet":["Nut Free","Lactose Free","Gluten Free"],"hero":["Chicken Thigh","Rice"],"keyword":["All in One"]}

//Version 2.4.0






h = new header(`One Pot Mexican Chicken & Rice`,`Main`);
	h.add('Chicken seared with Fajita flavours then baked with seasoned Mexican red rice. This is a flavour explosion in one pot! People love that it’s finished in the oven. No need to worry about a scorched base!');
	h.add('Makes more rice than you’ll need because it is difficult to make less using this method of cooking. Nobody complains, cause it’s so good!');
	
i = new info('Prep Time', '15 min');

i = new info('Cook Time', '50 min');

i = new serving('Yield', 5, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Mexican Spice Mix:');
	i.add(2, ' tsp garlic powder','or 2 cloves garlic, minced');
	i.add(2, ' tsp paprika');
	i.add(2, ' tsp cumin powder');
	i.add(1.75, ' tsp salt');
	i.add(0.5, ' tsp cayenne pepper','optional, note 1');
	i.add('Black Pepper');

i = new ingredient('Chicken:');
	i.add(5, ' chicken thighs','bone in and skin on, note 2');
	i.add(1, ' + 1 tbsp olive oil','separated');
	i.add(1, ' tbsp lime juice');

i = new ingredient('Rice:');
	i.add(1, ' small onion','peeled and diced');
	i.add(1, ' clove garlic','minced');
	i.add(1, ' red capsicum','diced or sliced');
	i.add(200, 'g long grain rice','uncooked, note 3');
	i.add(250, 'ml chicken stock','low sodium, or vegetable stock');
	i.add(200, 'g tomato passata','note 4');
	i.add(120, 'g frozen corn kernels','or drained canned kernels');
	i.add(400, 'g black beans',' drained and rinsed, or kidney beans');

i = new ingredient('Garnish:');
	i.add(1, ' lime','extra to serve');
	i.add('Coriander / cilantro');
	i.add('Sliced Jalapeño peppers','optional');

m = new method();
	m.add('Preheat the oven to 180&deg;C. Mix the Mexican Spice ingredients in a small bowl.');
	m.add('Place 1&frac12; tbsp of the Mexican Spice Mix in a large bowl. <note-ref>reserve the rest for rice.</note-ref> Add 1 tbsp olive oil and lime juice. Mix to form a paste then add the chicken and toss to coat.');
	m.add('For best results, marinate chicken for 1 hour, or even overnight, if you have the time. Otherwise, it’s fine to proceed with the recipe.');
	m.add('Using a large deep skillet, <note-ref>preferably with a lid, see note 5,</note-ref> heat the remaining olive oil over medium high heat. Sear the skin side of the chicken for 4 minutes until light golden, then sear the flesh side for 1&frac12; minutes. <note-ref>Chicken will still be raw inside.</note-ref> Remove onto a plate.');
	m.add('If you’ve got a lot of burnt spices on the base, scrape off and discard some of it. Then in the same skillet, still over medium high heat, add the onion, garlic and capsicum. Sauté for 3 minutes until the onion softens.');
	m.add('Add the rice and stir. Add chicken stock, tomato passata, corn, beans and remaining Mexican Spice Mix. Stir to combine and bring to a simmer.');
	m.add('Cover the skillet with a lid or foil and bake for 25 minutes.');
	m.add('Remove cover and bake for a further 15 minutes until only small puddles of liquid remain on the surface of the rice.');
	m.add('Remove from the oven and allow to rest, uncovered, for 10 minutes. <note-ref>Any remaining liquid will evaporate in this step.</note-ref>');
	m.add('Squeeze the juice of 1 lime over the chicken and rice. Remove chicken or push to the side then fluff the rice. Serve, garnished with coriander / cilantro, extra lime wedges and sliced jalapeños. <note-ref>Sour cream also goes well with this, or a dollop of ' + lnk('Guacamole') + ' or ' + lnk('Avocado Sauce','Avocado Sauce!') + '</note-ref>');

n = new notes();
	n.add('This recipe isn’t very spicy, but feel free to reduce or omit the cayenne pepper as desired.');
	n.add('Bone-in skin-on chicken works best because the meat is juicier and I love the crispy skin. This also works really well with drumsticks.');
		n.write('For boneless, skinless chicken thighs:');
			n.sub('Sear chicken per recipe so it’s mostly cooked through, then just put it on top of the rice at the point you remove the lid. The last 15 minutes in the oven is all that’s needed to finish cooking it through. ');
		n.write('Breast will also work using the same directions as for boneless thighs, but the flesh is not quite as juicy.');
	n.add('You can substitute the long grain rice with basmati or medium grain rice. Short grain rice, risotto rice and paella rice are not suited to this recipe (the rice will end up mushy).');
	n.add('Tomato passata can be substituted for canned crushed tomatoes, but the rice colour will not be as red.');
	n.add('I use my 30cm shallow casserole pan (2.5L) which has a lid and is the ideal shape for stove-to-oven recipes like this. An ovenproof skillet / fry pan will also work, or a large oven-proof pot. No lid? Just use foil!');
		n.write('For a ceramic, glass or metal baking dish, start it in a skillet and follow the recipe through step 5, then transfer it to the baking dish:');
			n.sub('To do this, add the stock and tomato passata, bring it to a simmer and scrape the base clean so any brown bits gets mixed into the stock.');
			n.sub('Pour all the liquid into the baking dish and add corn and black beans.');
			n.sub('Top with chicken, cover with foil then proceed with recipe.');
	n.add('Leftover rice will keep for 2 days, and cooked chicken will keep for 3 – 4 days.');

n = new nutrition();
	n.serve = 442;
	n.energy.cals = 713;
	n.carbs.g = 61.2;
	n.protein.g = 40.8;
	n.fat.g = 33.9;
	n.sfat.g = 1.1;
	n.chol.mg = 144;
	n.Na.mg = 1612;
	n.K.mg = 793;
	n.fibre.g = 7.4;
	n.sugar.g = 6.1;
	n.vitA.IU = 1200;
	n.vitC.mg = 48.7;
	n.Ca.mg = 70;
	n.Fe.mg = 5;
n.show();


