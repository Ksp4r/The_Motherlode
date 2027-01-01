const recipeData = {"title":"Cinnamon French Toast Sticks","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Cinnamon French Toast Sticks`,`Dessert`,`French toast you can eat with your fingers and tastes like cinnamon doughnuts!`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 2, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(4, ' thick slices white bread<note-ref>, preferrably stale, note 1');
	i.add(2, ' eggs');
	i.add(0.25, ' cup milk');
	i.add('Salt');
	i.add(1/3, ' cup white sugar');
	i.add(1, ' tsp ground cinnamon');
	i.add(3, ' tbsp butter');
	i.add('Maple syrup<note-ref>, optional, to serve');

m = new method('');
	m.add('Remove the crust of each slice, then cut each into 3 equal thick batons.');
	m.add('Combine the eggs, milk and a pinch of salt in a bowl large enough to roll the bread sticks in.');
	m.add('Combine the cinnamon and sugar on a plate.');
	m.add('Melt 2 tbsp of the butter in a large pan over medium high heat.');
	m.add('Roll the sticks in the egg mixture quickly (do not soak them), shake off excess and place in pan. Cook in 2 batches.');
	m.add('Turn to cook each side until golden.');
	m.add('Immediately transfer to the plate with the cinnamon sugar and roll to coat. it’s important to do this quickly while they are hot straight out of the pan so it sticks.');
	m.add('Melt remaining butter and cook the remaining french toast sticks.');
	m.add('Serve immediately with maple syrup to dunk the sticks in.');

n = new notes();
	n.add('Cut the slices thick enough so when you cut the crusts off then cut into 3 batons, the slices are thick, square batons about 1.7cm thick. ');
	n.add('French toast is best made using stale bread. Fresh bread soaks up too much egg mixture, making it soggy on the inside and your sticks will flop when you pick them up.');
	n.add('It is best to use a loaf so you can cut thick slices as the thicker the sticks are (and the staler the bread is), the stiffer the sticks are (ie. they won’t flop when picked up using fingers).');

n = new nutrition();
	n.serve = '140g';
	n.energy = '332cal';
	n.protein.v = '9.2g';
	n.fat.v = '11.5g';
	n.sfat.v = '4.8g';
	n.chol.v = '126mg';
	n.carbs.v = '51.2g';
	n.sugar.v = '22.6g';
	n.fibre.v = '1.2g';
	n.Fe.rdi = '3%';
	n.Na.v = '449mg';
	n.K.v = '53mg';
	n.Ca.rdi = '28%';
	n.vitA.rdi = '6%';
n.show();
	


