const recipeData = {"title":"Avocado Pasta Salad","version":"2.3.1","type":"Side","meal":["Side","Salad"],"style":[],"diet":[],"hero":["Avocado","Chicken Breast"],"keyword":[]}

//Version 2.3.1






new header(`Avocado Pasta Salad`,`Side`,``);
  
i = new serving('Yield', 10, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Pasta:');
	i.add(500, 'g spiral pasta','or other of choice');
	i.add(1, ' tbsp cooking / cooking salt');

i = new ingredient('Creamy Avocado Ranch Dressing:');
	i.add(4/3, ' cups avocado','packed, ~1&frac12; avocados');
	i.add(0.5, ' cup ' + lnk('Buttermilk'),'Note 1');
	i.add(1/3, ' cup whole egg mayonnaise','Note 2');
	i.add(3, ' tbsp lemon juice','or cider vinegar');
	i.add(1.5, ' cloves garlic ','finely grated or minced');
	i.add(0.5, ' tsp onion powder');
	i.add(1.25, ' tsp cooking salt');
	i.add(0.5, ' tsp black pepper');
	i.add(0.25, ' cup dill','finely chopped, Note 3');

i = new ingredient('Seasoned Chicken:');
	i.add(2, ' x 250g chicken breasts','skinless, boneless');
	i.add(0.5, ' tsp paprika','smoked or plain');
	i.add(0.5, ' tsp cooking salt');
	i.add(0.25, ' tsp black pepper');
	i.add(2, ' tbsp extra virgin olive oil');

i = new ingredient('Add-ins:');
	i.add(250, 'g streaky bacon');
	i.add(6, ' eggs');
	i.add(250, 'g cherry tomato','halved');
	i.add(0.25, ' red onion','very finely sliced');
	i.add(1, ' stem celery','finely sliced ~&frac12;cm');
	i.add(0.25, ' cup dill','finely chopped, Note 3');

m = new method('Chicken & Crispy Bacon:');
	m.add('Preheat the oven to 220&deg;C.');
	m.add('Place bacon slices on a rack set on an oven tray. Bake 20 minutes or until deep golden and crispy, then remove from the oven and let it cool - it will get crispier. Then chop into 1cm pieces.');
	m.add('Cover chicken with baking paper then pound to 1.5cm even thickness using a meat mallet, rolling pin or cast iron pan.');
	m.add('Mix the paprika, salt and pepper in a small bowl. Place chicken on a baking tray, drizzle then rub with half the oil. Sprinkle with seasoning, then repeat on the other side.');
	m.add('Bake the chicken for 12 minutes or until the internal temperature is 67&deg;C. Remove from the tray and rest for 5 minutes then cut into 4 x 1cm pieces.');

m = new method('Pasta:');
	m.add('Bring a large pot of water to the boil then add the 1 tablespoon of salt. Cook the pasta per the packet time plus 2 minutes.<note-ref>, Note 4</note-ref>');
	m.add('Drain, rinse under water then leave to drain well and cool.');

m = new method('Boiled Egg:');
	m.add('Bring a large saucepan of water to boil. Lower eggs in using a slotted spoon then start the timer for 9 minutes. Reduce stove heat so eggs are not bouncing around so much that the shells crack.');
	m.add('Remove eggs using a slotted spoon into a large bowl or sink of cold water (iced water is best, but I never waste ice on eggs!). Leave for 5 minutes then peel while submerged under water, it’s easier.');
	m.add('Pat dry then cut eggs into quarters.');

m = new method('Dressing:');
	m.add('Place all ingredients except the dill into a container just large enough to fit the head of a stick blender. Blitz until the avocado is smooth.');
	m.add('Add dill and just blitz to mix through. Taste and adjust salt, if needed.');

m = new method('Toss:');
	m.add('Place the pasta and dressing in a very large bowl along with everything else EXCEPT the eggs. Toss gently to combine.');
	m.add('Add eggs, then toss gently to disperse. Serve!');

n = new notes();
	n.add('A near-perfect substitute in this recipe is to use half yogurt + half milk. I doubt anyone could tell the difference - I can’t!');
	n.add('I like whole egg mayonnaise, it’s got a smoother flavour than normal mayo. Kewpie mayonnaise is almost as great here! Substitute with sour cream or yogurt for a lighter version.');
	n.add('Coriander/cilantro and chives are also herbs use in ranch, but I like dill the best. Use the same quantity.');
	n.add('For pasta salads, I like to overcook the pasta until it’s extra-soft because pasta goes firm once cool. So if it’s overly soft when hot, it will be the perfect texture when cool!');
	n.add('Keeps for 4 days in the fridge, and stays green thanks to the lemon in the dressing!');

n = new nutrition();
	n.energy.cals = 522;
	n.protein.g = 30;
	n.fat.g = 25;
	n.sfat.g = 6;
	n.carbs.g = 43;
	n.sugar.g = 3;
	n.fibre.g = 3;
	n.Fe.mg = 2;
	n.Na.mg = 995;
	n.K.mg = 671;
	n.Ca.mg = 60;
	n.vitA.IU = 593;
	n.vitC.mg = 13;
n.show();



