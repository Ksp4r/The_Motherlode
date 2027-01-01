const recipeData = {"title":"Baked Cauliflower Cheese","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":["Vegetarian"],"hero":["Cauliflower","Cheese"],"keyword":["Fast","Simple"]}

//Version 3.0.0






new header(`Baked Cauliflower Cheese`,`Side`,``);

i = new info('Prep Time', '10 min');

i = new info('Cook Time','25 min');

i = new serving('Yield', 4, 'serves');

i = new info('Derivative','Woolworths Fresh Ideas');

i = new ingredient('');
	i.add(0.5, ' tbsp olive oil');
	i.add(0.5, ' tbsp flour');
	i.add(0.5, ' cup skim milk');
	i.add(0.25, ' cup mozzarella','shredded');
	i.add(0.5, ' tbsp mustard powder');
	i.add(1, ' pinch nutmeg');
	i.add(500, 'g cauliflower','~2cm slices');
	i.add(25, 'g parmesan','grated');
	i.add(20, 'g mozzarella','shredded, extra');


m = new method('');
	m.add('Preheat oven to 180&deg;C.');
	m.add('Heat oil in a small pot over medium-high heat. Add the flour and stir for 1 minute. Add milk and heat until almost boiling. Whisk in mozzarella, mustard and nutmeg.');
	m.add('Arrange cauliflower slices in a baking dish, pour in the cheese mixture and sprinkle with extra mozzarella and parmesan. Bake for 20-25 minutes or until golden brown. Serve and enjoy.');


