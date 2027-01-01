const recipeData = {"title":"Garyâ€™s Favourite Meatballs","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Gary’s Favourite Meatballs`,`Main`);

i = new info('Prep Time', '30 min');

i = new info('Cook Time', '1, ' hr');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Gary Mehigan');

i = new ingredient('');
	i.add(1, ' small carrot<note-ref>, finely grated</note-ref>');
	i.add(30, 'g unsalted butter');
	i.add(400, 'g veal mince');
	i.add(400, 'g pork mince');
	i.add(100, 'g fresh breadcrumbs');
	i.add(0.25, ' cup flat leaf parsley<note-ref>, chopped, optional</note-ref>');
	i.add(0.25, ' cup extra virgin olive oil');
	i.add(1, ' onion<note-ref>, finely chopped</note-ref>');
	i.add(2, ' cloves garlic<note-ref>, chopped</note-ref>');
	i.add(800, 'g chopped tomatoes<note-ref>, 2 cans</note-ref> ');
	i.add(100, 'ml chicken stock');
	i.add(2, ' tbsp tomato paste');
	i.add(2, ' sprigs thyme');
	i.add(2, ' bay leaves');
	i.add(375, 'g long pasta<note-ref>, pappardelle ect.</note-ref>');
	i.add('Shaved pecorino / parmesan<note-ref>, to serve</note-ref>');

m = new method('');
	m.add('Place carrot, butter and 100ml water in a medium saucepan on low heat. Cover and cook, stirring occasionally, for 10 mins, until carrot is soft. Place in a food processor and process until a puree forms. Cool.');
	m.add('Mix minces, breadcrumbs, carrot puree and parsley, if using, in a large bowl. Season well. Using wet hands, shape mixture into meatballs.');
	m.add('Preheat oven to 185&deg;C. Heat oil in an ovenproof saucepan or flameproof casserole pan on high. Cook meatballs, turning, for 4-5 minutess, until browned all over. Remove from pan. In same pan, cook onion and garlic for 2-3 mins, until soft. Stir through tomato, stock and tomato paste. Return meatballs to pan. Add thyme and bay leaves. Season, reduce heat to medium and bring to a gentle simmer. Cover and bake, stirring occasionally, for 45 mins, until thickened.');
	m.add('Meanwhile, cook pasta according to packet directions. Drain.');
	m.add('Toss to combine meatballs and pasta. Top with shaved cheese and serve.');

n = new notes();
	n.add('if you\'re kilojoule conscious but can\'t resist this dish, nutrition expert Karen Kingham suggests stretching to serve six - easily done if you team it with a large bowl of salad greens.');

n = new nutrition();
	n.energy = '3816kJ';
	n.protein.v = '58g';
	n.fat.v = '36g';	
	n.sfat.v = '12g';
	n.carbs.v = '85g';
	n.sugar.v = '10g';
	n.fibre.v = '8g';
	n.Na.v = '612mg';
n.show();
	


