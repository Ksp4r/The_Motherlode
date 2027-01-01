const recipeData = {"title":"Broccoli Cauliflower Bake","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Broccoli Cauliflower Bake`,`Main`,`Broccoli and cauliflower are generously coated in a creamy white sauce, topped with cheese and bread crumbs, then baked until bubbly, melty and golden brown. This cheesy broccoli cauliflower bake is sure to be a favourite veggie side for Sunday supper or special occasion meals. So easy and ultra comforting!`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '55 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative', 'Girl Heart Food');

i = new ingredient('Sauce:');
	i.add(4, ' tbsp unsalted butter');
	i.add(1/3, ' cup all-purpose flour');
	i.add(2, ' cups whole milk');
	i.add(1, ' tsp garlic powder');
	i.add(0.75, ' tsp salt');
	i.add(0.5, ' tsp onion powder');
	i.add(0.5, ' tsp black pepper');
	i.add(0.25, ' tsp ground nutmeg');
	i.add(55, 'g mozzarella / provolone / parmesan / asiago / cheddar<note-ref>, shredded</note-ref>');
i = new ingredient('Bake:');
	i.add(340, 'g broccoli florets');
	i.add(340, 'g cauliflower florets');
	i.add(1, ' tbsp unsalted butter');
	i.add(115, 'g mozzarella / provolone / parmesan / asiago / cheddar<note-ref>, shredded</note-ref>');
	i.add(3, ' tbsp panko breadcrumbs');
	i.add('chives / green onions<note-ref>, chopped, to garnish</note-ref>');


m = new method('Prepare the Vegetables:');
	m.add('Preheat oven to 200&deg;C. Place broccoli and cauliflower in a steamer basket (one that will fit over the pot that you will be using) and steam for 6 to 8 minutes or until just tender crisp. Set aside.<note-ref>The veggies will soften a little as they bake, but still have a little bite/crunch.</note-ref> If you want them more well done, steam for a little longer before baking.');

m = new method('Make the Sauce:');
	m.add('Melt the butter in a heavy-bottomed saucepan over medium heat. Whisk in flour to form a paste and cook, stirring, for 1 to 2 minutes.');
	m.add('About &frac14; cup at a time, whisk in milk. Keep whisking until thickened and the mixture coats the back of a spoon. don’t add more milk until the previous batch has thickened. This could take about 8 to 10 minutes until your sauce is made.');
	m.add('Stir in garlic powder, salt, onion powder, black pepper and nutmeg.');
	m.add('Off heat, stir in &frac12; cup of the shredded cheese and mix until incorporated.');
	m.add('Stir in broccoli and cauliflower, stirring to coat in the sauce.');

m = new method('Make the Bake:');
	m.add('Grease a 25cm baking dish with butter. Pour in broccoli/sauce and spread out into an even layer.');
	m.add('Top with shredded cheese and bread crumbs. Bake for 35 to 40 minutes or until bubbly and the cheese has melted.');
	m.add('Garnish with freshly chopped chives. Serve and enjoy!');

n = new notes();
	n.add('A mixture of cheese is used in this broccoli cauliflower bake. You can use a good quality store-bought shredded cheese blend (I used an Italian-style cheese blend, which was a combination of provolone, mozzarella, parmesan and asiago) or, even better, grate your own. For convenience, the shredded blend allows you to use a variety of cheese without having to purchase a full block of each. Use what cheese you enjoy best. Just pick a good melting cheese (or cheeses), liked cheddar, low moisture mozzarella, provolone, asiago and/or Gouda. You can also add some parmesan for extra flavour.');
	n.add('Cut your florets into roughly equal-sized pieces so they cook evenly. If you have slightly more broccoli than cauliflower (or vice versa), no worries. You basically want about 680g worth. ');
	n.add('The florets still have a little texture after everything is cooked. If you want them to be a little softer, you can steam them a little more before baking.');
	n.add('Instead of steaming, you can easily boil the florets. If boiling, give them a little shock in cold water afterwards to stop the cooking process before they’re baked.');
	


