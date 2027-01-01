const recipeData = {"title":"Chinese Chicken Salad","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chinese Chicken Salad`,`Side`,`This one is all about the fabulous Asian Dressing and the slaw-type shape of the ingredients. don’t skip the crunchy noodles, they totally make this! Alternative Dressing: Asian Sesame Dressing.`);

i = new info('Prep Time', '15 min');
	  
i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Salad:');
	i.add(8, ' cups Chinese cabbage<note-ref>, finely shredded, note 2');
	i.add(3, ' cups red cabbage<note-ref>, finely shredded');
	i.add(2, ' cups carrot<note-ref>, finely julienned');
	i.add(4, ' cups chicken<note-ref>, shredded');
	i.add(1, ' cup shallots/scallions<note-ref>, finely sliced diagonally');

i = new ingredient('Garnish:');
	i.add(2, ' cups crunchy noodles<note-ref>, note 3');
	i.add(4, ' tsp sesame seeds');

i = new ingredient('Asian Dressing:');
	i.add(4, ' tbsp light soy sauce<note-ref>, note 1');
	i.add(6, ' tbsp rice vinegar / cider vinegar');
	i.add(2, ' tbsp sesame oil<note-ref>, toasted');
	i.add(4, ' tbsp grapeseed oil<note-ref>, or any neutral flavoured oil');
	i.add(2, ' tsp sugar');
	i.add(3, ' tsp fresh ginger<note-ref>, grated');
	i.add(2, ' cloves garlic<note-ref>, minced');
	i.add(1, ' tsp black pepper');

m = new method('');
	m.add('Combine the Dressing ingredients in a jar and shake. Set aside for 10 minutes or so for the flavours to meld.');
	m.add('Place the Salad ingredients together in a large bowl along with half the crunchy noodles. Drizzle over dressing then toss.<note-ref> Note 4');
	m.add('Divide between serving bowls. Top with more crunchy noodles and a good sprinkle of sesame seeds. Serve immediately!');

n = new notes();
	n.add('Light soy sauce is lighter in colour and flavor than ordinary soy sauce. Ordinary soy sauce is fine to use too. Do not use dark or sweet soy sauce. Sesame oil - use toasted sesame oil (ie dark brown colour, not light yellowy untoasted sesame oil). In Australia, we don’t get regular untoasted sesame oil at supermarkets, we only have toasted.');
	n.add('Chinese Cabbage is my favourite in this because it’s softer than other green cabbages. If you use another green cabbage (or all red cabbage), what I’d do is to toss salad with dressing WITHOUT noodles, leave for 10 minutes to let cabbage soften slightly. Then proceed with recipe.');
	n.add('You can buy crunchy fried noodles in the Asian section of supermarkets. I don’t even know if you can get them in Asian grocery stores! They are cheap - just over $1 for a packet. You can use any crunchy fried noodles - thick or thin. I use a brand called Chang’s (yellow packet).');
	n.add('<strong>Make ahead:</Strong> Keep salad, dressing and garnishes separate until ready to serve. Chopped salad keeps for 5 days in an airtight container. Dressing keeps for 2 to 3 days in fridge, if keeping longer, add garlic and ginger before serving. Cooked chicken keeps for 3 days in the fridge - can also be frozen. ');

n = new nutrition();
	n.energy = '412cal';
	n.protein.v = '32.3g';
	n.fat.v = '23.2g';
	n.sfat.v = '3.7g';
	n.chol.v = '72mg';
	n.carbs.v = '17.3g';
	n.sugar.v = '6.2g';
	n.fibre.v = '3.6g';
	n.Fe.rdi = '15%';
	n.Na.v = '1,128mg';
	n.K.v = '673mg';
	n.Ca.rdi = '21%';
	n.vitA.rdi = '207%';
	n.vitC.rdi = '95%';
n.show();
	


