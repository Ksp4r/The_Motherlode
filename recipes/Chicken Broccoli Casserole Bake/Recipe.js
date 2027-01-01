const recipeData = {"title":"Chicken Broccoli Casserole Bake","version":"2.4.0","type":"Main","meal":["Main"],"style":["Australian"],"diet":["Keto","Low Carb"],"hero":["Chicken","Broccoli"],"keyword":["Fast","Simple"]}

//Version 2.4.0






h = new header(`Chicken Broccoli Casserole Bake`);
	h.add(`This cheesy keto chicken broccoli casserole recipe is super easy to throw together. It’s a decadent, cheesy, quick dinner for a weeknight feast. Low-carb and high in protein, fiber, and vitamins, this delicious bake is perfect for meal prep, too.`);

new info('Style');

new info('Prep Time', '5 min');

new info('Cook Time','25 min');

new serving('Yield', 8, 'Serves');;

new info('Derivative',`My Keto Kitchen`);

i = new ingredient();
	i.add(454, 'g broccoli','cut into florets');
	i.add(1, ' rotisserie chicken','meat shredded');
	i.add(227, 'g cream cheese');
	i.add(0.25, ' cup heavy cream');
	i.add(0.5, ' cup almmond milk','unsweetened');
	i.add(1, ' tbsp dijon mustard');
	i.add(1, ' tsp garlic powder');
	i.add(0.5, ' tsp salt');
	i.add(0.25, ' tsp pepper','ground');
	i.add(0.25, ' cup fresh basil','chopped');
	i.add(1, ' cup cheddar cheese','shredded');

m = new method();
	m.add(`Preheat the oven to 200&deg;C. Place a saucepan of water over high heat and boil the broccoli al dente. Drain well and add to a large mixing bowl with the chicken.`);
	m.add(`In a small saucepan, add the cream cheese, heavy cream, almond milk, dijon mustard, garlic powder, salt and pepper and place over low heat. Whisk until smooth.`);
	m.add(`Pour the warm sauce onto the broccoli and chicken mixture, add the basil and mix well.`);
	m.add(`Pour the mixture into a casserole dish and top with the shredded cheese.`);
	m.add(`Bake in the oven for 20 - 30 minutes, until warmed through and the cheese has browned.`);
	m.add(`Serve immediately`);

n = new notes();
	n.add(`Store in the fridge for up to 4 days, or freeze for up to 3 months.`);

n = new nutrition();
	n.serve = '250g';
	n.energy.cals = 416;
	n.carbs.g = 6;
	n.protein.g = 31;
	n.fat.g = 30;
	n.sfat = 15;
	n.chol.mg = 160;
	n.Na.mg = 696;
	n.K.mg = 506;
	n.fibre.g = 2;
	n.sugar.g = 2;
	n.vitA.IU = 1280;
	n.vitC.mg = 50.8;
	n.Ca.mg = 204;
	n.Fe.mg = 1.2;
	n.show();


