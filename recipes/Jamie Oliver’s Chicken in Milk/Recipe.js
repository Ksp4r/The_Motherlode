const recipeData = {"title":"Jamie Oliverâ€™s Chicken in Milk","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Gluten Free","Nut Free"],"hero":["Chicken Whole"],"keyword":[]}

//Version 2.3.1






h = new header(`Jamie Oliver’s Chicken in Milk`,`Main`);
	h.add('Though the ingredients list might seem odd, this is actually one of the best chicken dishes I have ever had. Possibly the best roast chicken I’ve ever had. It’s incredibly easy to make and produces a very tender chicken with crispy skin on top. The braising liquid reduces to a fabulous sauce that has a hint of freshness from the lemon and muskiness from the sage and cinnamon. The whole cloves of garlic cook in the skin so they are soft and mushy (mild garlic flavour, much more sweet), perfect for popping out of the skin and eating with the chicken, or spread it on toast! The milk dissolves into bits of curd which remind me of bocconcini and taste like little bursts of creaminess.');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '1 hr 40 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(1800, 'g whole chicken');
	i.add(2, ' tsp salt','extra to taste');
	i.add('Black pepper');
	i.add(2, ' tbsp olive oil');
	i.add(0.5, ' stick cinnamon');
	i.add(0.25, ' cup fresh sage leaves','loosely packed');
	i.add(2, ' lemons','zested, avoid the pith');
	i.add(10, ' cloves garlic','whole, skin on');
	i.add(2.25, ' cups milk');

m = new method('');
	m.add('Preheat oven to 190&deg;C. Wash the chicken under water and pat dry with paper towels.');
	m.add('Sprinkle over the salt and 5 grinds of black pepper and pat all over the chicken, concentrating on the top and sides.');
	m.add('Heat oil in a heavy based pot over high heat. <note-ref>Note 1.</note-ref> Brown the chicken all over as best you can. I find the easiest way to do this <note-ref>(and minimising skin tearing)</note-ref> is with tongs stuck in the rear of the chicken and a wooden spoon to lift and leverage the chicken. Tilt the chicken as required to brown as much of the skin as you can. <note-ref>Note 2.</note-ref>');
	m.add('If you can manage it <note-ref>,or if you have a helper,</note-ref> pour the excess fat out of the pot with the chicken still in it. If you can’t, remove the chicken onto a plate, then drain the fat.');
	m.add('Add the remaining ingredients into the pot. <note-ref>Return the chicken to the pot if you removed it.</note-ref> Bake covered for 40 minutes, then bake uncovered for 50 minutes.');
	m.add('Let stand for 5 minutes or so before removing the chicken from the pot onto a serving plate. Serve the sauce on the side. <note-ref>I prefer not to strain it because I want the bits of curd and garlic on my chicken, as well as bits of sage.</note-ref>');

n = new notes();
	n.add('Choose a pot that fits the chicken fairly snugly. But not too snugly, otherwise it is very difficult to brown the chicken!');
	n.add('The browning of the chicken can be a bit difficult if you are using a very snug pot. But it is a key step for this recipe because browning results in flavour + crispy skin and also renders the fat. The fat that isn’t rendered out in this step ends up in the sauce and might be too fatty for your taste if you don’t brown the chicken enough.');
	n.add('The nutrition is for 6 people and has been adjusted to reflect that 1/4 cup of the chicken fat is rendered out and poured off while the chicken is browned. It also assumes that all the sauce is used which is probably not the case so the calories is slightly higher than it should be.');

n = new nutrition();
	n.serve = '303g';
	n.energy.cals = 466;
	n.protein.g = 61.3;
	n.fat.g = 20.4;
	n.sfat.g = 5.3;
	n.chol.mg = 183;
	n.carbs.g = 6.2;
	n.sugar.g = 4.8;
	n.Fe.rdi = '14%';
	n.Na.mg = 794;
	n.K.mg = 644;
	n.Ca.rdi = '15%';
	n.vitA.rdi = '6%';
	n.vitC.rdi = '3%';
n.show();



