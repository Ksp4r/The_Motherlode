const recipeData = {"title":"Herby Dressing","version":"1.0.0","type":"Condiment","meal":["Condiment"],"style":[],"diet":["Keto"],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Herby Dressing`,`Condiment`,`This is one of my most favorite summer dressings. It is simply to make and keeps in the refrigerator for several weeks. Ensure all your are oils quality virgin, cold pressed oils.`);
  
i = new info('Derivative','Deborah Murtagh');

i = new ingredient('');
	i.add(1, ' egg');
	i.add(2, ' tbsp apple cider vinegar');
	i.add(1, ' tsp yacon<note-ref>, sub maple syrup or honey</note-ref>');
	i.add('Salt and pepper<note-ref>, to taste</note-ref>');
	i.add(2, ' cups fresh mixed herbs<note-ref>, basil / mint / sage / parsley ect.<note-ref>');
	i.add(0.5, ' cup extra virgin olive oil / avocado oil');
	i.add(0.25, ' cup flax / walnut oil<note-ref>, sub any omega 3 rich oils</note-ref>');
	i.add(0.25, ' cup macadamia');

m = new method('');
	m.add('Place all the ingredients into a high-powered blender and whiz until thick and creamy.');
	m.add('Place into glass bottle and store in the refrigerator.');



