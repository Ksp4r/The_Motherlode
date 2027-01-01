const recipeData = {"title":"Chickpea Salad","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chickpea Salad`,`Side`,`Chickpea salad is easy to make and comes together fast. It’s perfect for lunch since chickpeas are protein packed and leave you feeling satisfied for hours. We also love to serve garbanzo bean salad with roasted red potatoes and pork tenderloin for dinner.`);

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Natashas Kitchen');

i = new ingredient('');
	i.add(225, 'g cherry tomatoes<note-ref>, halved');
	i.add(1, ' English cucumber<note-ref>, halved and sliced');
	i.add(425, 'g chickpeas/garbanzo beans<note-ref>, rinsed and drained');
	i.add(0.5, ' medium red onion<note-ref>, thinly sliced');
	i.add(1, ' avocado<note-ref>, sliced');
	i.add(4, 'g cilantro<note-ref>, chopped');
	i.add(114, 'g feta cheese<note-ref>, diced');

i = new ingredient('Dressing:');
	i.add(3, ' tbsp extra virgin olive oil');
	i.add(3, ' tbsp lemon juice');
	i.add(1, ' clove garlic<note-ref>, crushed');
	i.add(0.5, ' tsp sea salt');
	i.add(0.125, ' tsp black pepper');

m = new method('');
	m.add('Combine the dressing ingredients in a small bowl and whisk to combine (or shake them together in a small mason jar).  ');
	m.add('Combine remaining chickpea salad ingredients in a salad bowl, add dressing to taste (we used all of it) and toss to coat. ');

n = new nutrition();
	n.energy = '302cal';
	n.protein.v = '10g';
	n.fat.v = '17g';
	n.sfat.v = '4g';
	n.chol.v = '16mg';
	n.carbs.v = '27g';
	n.sugar.v = '6g';
	n.fibre.v = '8g';
	n.Fe.v = '2.8mg';
	n.Na.v = '418mg';
	n.K.v = '556mg';
	n.Ca.v = '146mg';
	n.vitA.v = '425IU';
	n.vitC.v = '18.1mg';
n.show();
	


