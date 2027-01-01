const recipeData = {"title":"One Pan Spanish Chicken & Chorizo","version":"2.3.1","type":"Main","meal":["Main","Rice"],"style":[],"diet":["Nut Free","Gluten Free","Lactose Free"],"hero":["Chicken Thigh","Chorizo","Rice"],"keyword":["All in One"]}

//Version 2.3.1






h = new header(`One Pan Spanish Chicken and Chorizo`,`Main`);
	h.add('A one-pan dinner, chock full of flavour thanks to the chorizo! The active prep / cook time is only around 20 minutes so this is a super fast meal for midweek!');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '50 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(4, ' chicken thigh fillets','~250g each, note 1');
	i.add(8, ' - 12 baby potatoes','scrubbed and skin on, halved, note 2');
	i.add(200, 'g chorizo','sliced &frac13;cm, note 3');
	i.add(2, ' cloves garlic','minced');
	i.add(1, ' small red capsicum','sliced');
	i.add(1, ' small red onion','halved and sliced');
	i.add(400, 'g crushed tomatoes');
	i.add(1, ' tbsp dried oregano');
	i.add(250, 'g cherry tomato','note 4');

i = new ingredient('Rub:');
	i.add(2, ' tbsp lemon juice','note 5');
	i.add(1.5, ' tbsp paprika');
	i.add(0.5, ' tsp chilli powder','adjust to taste');
	i.add(1.5, ' tsp salt');
	i.add('Black pepper');

i = new ingredient('Garnish: ','(optional)');
	i.add('Fresh oregano leaves');

m = new method();
	m.add('Preheat the oven to 180&deg;C. Combine the rub ingredients in a small bowl and slather over the chicken.');
	m.add('Boil or microwave the potatoes until slightly undercooked.');
	m.add('Heat the oil in a large, deep frying pan or oven proof casserole dish over high heat.');
	m.add('Add the chicken, skin side down, and cook for 1&frac12; minutes until light brown. Turn and cook the other side 1&frac12; minutes until a slightly deeper brown. Remove into a big bowl.');
	m.add('Add the chorizo to the pan and fry for 1 minute on each side until light brown. Remove into the same bowl as the chicken. <note-ref>If the pan is looking dry, add 1 tbsp of olive oil.</note-ref>');
	m.add('Add the garlic, capsicum and onion and sauté for 2 minutes until the capsicum is slightly charred. <note-ref>It will be extra charred from the dark brown residue from the chorizo and chicken.</note-ref>');
	m.add('Add the canned tomatoes and oregano and stir to combine, scraping the bottom of the pan. Then add the potato, chicken, chorizo and cherry tomatoes. <note-ref>Nestle the chicken in so it is half submerged in the tomato.</note-ref>');
	m.add('Bring to simmer, then cover with a lid or foil and bake for 30 - 40 minutes until the chicken is cooked through and dark brown. Serve, garnished with fresh oregano leaves.');

n = new notes();
	n.add('I like to make this with bone in, skin on chicken thigh fillets. But it can be substituted with boneless, skinless chicken thigh fillets or drumsticks. Breast will also work but is not as juicy.');
	n.add('You can use as much or as little potato in this as you want.');
	n.add('This is made using the cured chorizo you get from delis. You can use raw chorizo (it looks like ordinary raw sausages, but much more red) but it will be harder to slice because it is like slicing raw sausages.');
	n.add('The pan I used was a tad too small so I could only squeeze in about &frac12; a punnet of tomatoes. I would have preferred to use a whole 250g.');
	n.add('You can substitute the lemon with wine vinegar, sherry vinegar or any other light vinegar. Otherwise, just use half ordinary vinegar (even balsamic is ok) and half water.');
	n.add('There’s no denying that this is not the lowest calorie meal in the world but as the rule generally goes, flavour = calories! 171 calories of the 773 calories is from the chorizo because they are like sausages - they are high in fat (which equals flavour!). You can use low fat chorizo if you can find them. Or use skinless, boneless chicken');

n = new nutrition();
	n.serve = 520;
	n.energy.cals = 773;
	n.fat.g = 45.2;
	n.sfat.g = 14.4;
	n.chol.mg = 201;
	n.Na.mg = 1690;
	n.K.mg = 904;
	n.carbs.g = 39.4;
	n.fibre.g = 8.4;
	n.sugar.g = 8;
	n.protein.g = 50.7;
	n.vitA.IU = 2850;
	n.vitC.mg = 66;
	n.Ca.mg = 130;
	n.Fe.mg = 6.3;
n.show();


