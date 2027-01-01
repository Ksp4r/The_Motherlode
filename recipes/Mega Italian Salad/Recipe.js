const recipeData = {"title":"Mega Italian Salad","version":"2.3.1","type":"Side","meal":["Side","Salad"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Bread","Cheese"],"keyword":["No Cooker","Fast","Simple"]}

//Version 2.3.1






h = new header(`Mega Italian Salad`,`Side`);
	h.add('My favourite big Italian salad. The homemade dressing is seriously tasty! The croutons and dusting of parmesan is the perfect finishing touch that everybody loves. Serve with pasta, a cosy lasagne or big tray of cannelloni.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Croutons:');
	i.add(125, 'g white sandwich bread','crust off, cubed, note 1');
	i.add(1, ' tbsp extra virgin olive oil');
	i.add(2, ' pinches salt');

i = new ingredient('Italian Dressing: ','(combined in a jar)');
	i.add(60, 'ml extra virgin olive oil');
	i.add(2, ' tbsp red wine vinegar','note 2');
	i.add(4, ' tsp parmesan','freshly grated');
	i.add(2, ' tsp sugar');
	i.add(0.25, ' tsp garlic powder');
	i.add(0.25, ' tsp dried basil');
	i.add(0.25, ' tsp chilli flakes','optional');
	i.add(0.5, ' tsp cooking salt');
	i.add(0.125, ' tsp black pepper');

i = new ingredient('Salad:');
	i.add(1, ' head cos / romaine lettuce','chopped into bite sized pieces, note 3');
	i.add(0.5, ' green capsicum','cubed 1.5cm');
	i.add(0.5, ' red onion','finely sliced');
	i.add(150, 'g whole pitted kalamata olives','note 4');
	i.add(25, 'g parmesan','finely grated, extra to garnish');

m = new method();
	m.add('preheat oven to 200&deg;C. Toss bread with oil and salt. Spread on a tray and bake for 15 minutes, stirring twice, until golden and fully crisp. Let cool on the tray.');
	m.add('Place croutons and all salad ingredients in a large bowl. Pour dressing over and toss well.');
	m.add('Transfer salad into a serving bowl. Garnish with parmesan and serve.');

n = new notes();
	n.add('I like using everyday white sandwich bread here, not sourdough or other chewy artisan bread. I like the soft crumble of croutons in this salad. Use any bread you’ve got though – anything is better than no croutons!');
		n.write('Thicker slices make bigger croutons and bigger impact. But even worth making with everyday thin sandwich bread.');
	n.add('Red wine vinegar is my favourite vinegar to use. Can also be substituted with white wine vinegar, apple cider vinegar or sherry vinegar.');
	n.add('Best lettuce substitute is iceberg, else use any lettuce of choice (the crispier the better). Chop into bite-size pieces – I do large because I like voluminous salads. If you are feeding little people you may want to chop smaller.');
	n.add('I like whole kalamata olives for best flavour and texture. I find some other regular black olives too firm for my taste. But you can use any of your favourite olives.');
	n.add('Best made fresh! Once dressed, the lettuce will wilt and not be very nice after around 30 minutes. Best way to store is to keep the dressing separate from the salad. Keep croutons in the pantry, parmesan in a container, then remaining salad ingredients jumbled up together in the fridge. It will hold like this for 24 hours, 48 hours is still ok, but not great beyond this.');

n = new nutrition();
	n.energy.cals = 226;
	n.carbs.g = 15;
	n.protein.g = 4;
	n.fat.g = 17;
	n.sfat.g = 3;
	n.chol.mg = 3;
	n.Na.mg = 852;
	n.K.mg = 174;
	n.Ca.mg = 120;
	n.fibre.g = 2;
	n.sugar.g = 4;
	n.vitA.IU = 804;
	n.vitC.mg = 19;
	n.Fe.mg = 1;
n.show();


