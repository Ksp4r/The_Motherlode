const recipeData = {"title":"Loaded Potato Salad","version":"2.3.1","type":"Side","meal":["Side","Salad"],"style":[],"diet":["Gluten Free","Nut Free"],"hero":["Potato"],"keyword":["Fast","Simple"]}

//Version 2.3.1






h = new header(`Loaded Potato Salad`,`Side`);
	h.add('Loaded Potato Salad with all the fixings, bacon, cheese, and onion!');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','40 min');

i = new serving('Yield', 16, 'Serves');

i = new info('Derivative','Shugary Sweets');

i = new ingredient();
	i.add(1400, 'g red potatoes');
	i.add(850, 'g mayonnaise');
	i.add(500, 'g bacon','cooked and crumbled');
	i.add(1, ' cup colby-jack cheese','shredded');
	i.add(3, ' green onions','sliced');
	i.add(2, ' tsp cooking salt');
	i.add(0.5, ' tsp black pepper');

m = new method();
	m.add('Boil potatoes in a large pot, covered, until fork tender. Remove immediately and the skin should pinch right off. Let cool for 10 minutes, then dice the potatoes small. <note-ref>This keeps them from being mashed.</note-ref>');
	m.add('In a large bowl combine diced potatoes, mayonnaise, bacon, cheese, onion, salt and pepper.');
	m.add('Mix until blended. Refrigerate until ready to serve.');

n = new notes();
	n.add('Boil the potatoes whole unpeeled. After boiling, pinch the skin and it will slide right off. It’s such a time saver!');
	n.add('My grandma always cut her potatoes really tiny for her potato salad. It keeps them from getting mashed when you toss them with the other ingredients.');
	n.add('She also only used Hellman’s Real Mayonnaise. Trust me, it makes a difference.');
	n.add('Store in the refrigerator until ready to serve. I think it tastes best when it’s had an hour or so to chill. The flavors will blend beautifully.');

n = new nutrition();
	n.energy.cals = 604;
	n.carbs.g = 18;
	n.protein.g = 14;
	n.fat.g = 53;
	n.sfat.g = 11;
	n.chol.mg = 57;
	n.Na.mg = 1031;
	n.fibre.g = 2;
	n.sugar.g = 2;
n.show();


