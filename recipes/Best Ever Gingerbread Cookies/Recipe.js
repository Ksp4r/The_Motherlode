const recipeData = {"title":"Best Ever Gingerbread Cookies","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Best Ever Gingerbread Cookies`,`Dessert`,`My friend Michelle finally gave me her treasured gingerbread cookie recipe (which I’ve been hounding her for for months now). These are the chewiest, most delicious gingerbread cookies imaginable! She’s brought them into work a few times now, and we all go gaga over them. And every time someone tries them for the first time, they inevitably declare how these are the best gingerbread cookies they’ve ever tasted. So here it is for you to try. These kinds of recipes need to be shared!`);

i = new info('Cook Time', '10 min');

i = new info('Derivative', 'Hey, Lady Grey');

i = new ingredient('');
	i.add(0.5, ' cup granulated sugar');
	i.add(0.5, ' cup brown sugar');
	i.add(0.5, ' cup vegetable oil');
	i.add(1, ' egg');
	i.add(0.25, ' cup molasses');
	i.add(1.75, ' cup flour');
	i.add(1, ' tbsp cocoa powder');
	i.add(2, ' tsp baking soda');
	i.add(2, ' tsp ground ginger');
	i.add(1, ' tsp ground cinnamon');
	i.add(0.25, ' tsp salt');


m = new method('');
	m.add('Preheat the oven to 180&deg;C. Mix the sugars, oil, egg and molasses until well-combined then, using a wooden spoon, mix in the remaining ingredients until all the flour is absorbed. The dough will seem dry at first, but will come together. If necessary, add 1-2 tsp of water.');
	m.add('Use your hands to roll the dough into 4cm balls, then roll the balls in coarse sugar. Place balls on a parchment-lined baking sheet (no need to flatten them, they will spread out on their own), and bake for 10 minutes.<note-ref> don’t overbake these cookies! Max 1 extra minute... if you must</note-ref>');
	m.add('Allow the cookies to cool on their baking tray for 5 minutes, then transfer to a wire rack to cool completely. Enjoy!');


