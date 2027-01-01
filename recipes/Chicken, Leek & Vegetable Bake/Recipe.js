const recipeData = {"title":"Chicken, Leek & Vegetable Bake","version":"2.4.0","type":"Main","meal":["Main"],"style":["British"],"diet":["Nut Free"],"hero":["Chicken","Leek","Cauliflower"],"keyword":["Simple"]}

//Version 2.4.0






h = new header(`Chicken, Leek & Vegetable Bake`);

new info('Style');

new info('Prep Time', '10 min');

new info('Cook Time', '1 hr 10 min');

new serving('Yield', 6, 'Serves');

new info('Derivative',`Woolworths`);

i = new ingredient();
	i.add(3, ' tbsp plain flour');
	i.add(675, 'g Cauliflower florets');
	i.add(3, ' leek','washed, thinly sliced');
	i.add(1.5, ' tbsp wholegrain mustard');
	i.add(3, ' cups light milk');
	i.add(1.5, ' cups ricotta','reduced fat');
	i.add(3, ' tbsp olive oil');
	i.add(600, 'g skinless chicken breast fillets','cut 2cm pieces');
	i.add(3, ' cups corn kernels');
	i.add(2.25, ' cups frozen peas');

m = new method();
	m.add(`Preheat the oven to 200&deg;C.`);
	m.add(`Heat oil in a large, deep frying pan over medium heat. Add the chicken and cook for 6 minutes, or until light golden. Reduce the heat to low and add the leek and mustard. Cook, stirring, for 8 minutes or until golden and tender. Sprinkle over the flour and cook, stirring, for a further 1 minute.`);
	m.add(`Gradually stir in the milk and ricotta, the bring to a boil. Stir in the corn and season. Remove from heat and transfer to a 20 x 26cm roasting pan.`);
	m.add(`Place the peas in a food processor and process until roughly crushed. Transfer to a bowl and add the cauliflower, tossing to combine. Top the chicken mixture with the pea mixture, then bake for 55 minutes, or until golden. Serve.`);

n = new nutrition();
	n.energy.cals = 518;
	n.protein.g = 44;
	n.fat.g = 18.7;
	n.sfat.g = 8.2;
	n.carbs.g = 43;
	n.sugar.g = 19.1;
	n.fibre.g = 8.6;
	n.Na.mg = 392;
	n.show();


