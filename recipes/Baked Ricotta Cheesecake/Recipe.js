const recipeData = {"title":"Baked Ricotta Cheesecake","version":"2.3.1","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian"],"hero":["Cheese","Blueberry"],"keyword":[]}

//Version 2.3.1






h = new header(`Baked Ricotta Cheesecake`,`Dessert`);
	h.add('Rich, smooth and creamy, sink your spoon into a thick slice of this decadent baked ricotta cheesecake. Topped with sweet, juicy blueberries, it is a beautiful dessert all your guests will enjoy.');

i = new info('Prep Time','20 min');

i = new info('Cook Time', '1 hr 15 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Women’s Weekly');

i = new ingredient('');
	i.add('Cooking oil spray');
	i.add(120, 'g mini chocolate cookies');
	i.add(350, 'g fresh low-fat ricotta');
	i.add(125, 'g light reduced-fat cream cheese');
	i.add(0.25, ' cup caster sugar');
	i.add(3, ' eggs');
	i.add(3, ' egg whites');
	i.add(1.25, ' cup low-fat vanilla yoghurt');
	i.add(1/3, ' cup fresh blueberries');
	i.add(1/3, ' cup diet jam','warmed');

m = new method('');
	m.add('Preheat oven to 170&deg;C. Spray a 20cm springform pan with oil then line with baking paper. Place biscuits in a single layer in base of pan, breaking to fit.');
	m.add('Using an electric mixer, beat ricotta, cream cheese and sugar in a medium bowl until smooth. Add eggs, one at a time, beating well after each addition. Beat in egg whites. Stir in yoghurt, then flour. Pour filling over base.');
	m.add('Bake for 1 hour 15 minutes, or until set. Turn off oven. Cool cake completely in oven with door ajar.');
	m.add('Arrange blueberries over top of cake, drizzle with jam. Chill 15 minutes to set glaze.');

n = new notes();
	n.add('This is a healthier style of cheesecake. We used reduced-fat cream cheese and low-fat yogurt and ricotta instead of regular cream cheese and sour cream. No butter is added to the biscuits.');
	n.add('You could use sponge finger biscuits (savoiardi) instead of the cookies. ');
	n.add('If fresh blueberries are not available, you can use frozen berries that have been defrosted.');




