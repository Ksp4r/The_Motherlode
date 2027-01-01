const recipeData = {"title":"Jamaican Slaw","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Jamaican Slaw`,`Side`,`A refreshingly tangy side salad with unmistakable tropical vibes thanks to the vibrant yellow dressing and juicy little pops of pineapple. The perfect accompaniment to bold flavoured Jamaican mains like ` + lnk(`Jamaican Jerk Fish`,`Jerk Fish`) + `!`);
	
i = new info('Prep Time', '15 min');
	
i = new info('Cook Time', '1, ' hr');
	
i = new serving('Yield', 5, 'Serves');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('Jamaican Slaw:');
	i.add(360, 'g green cabbage<note-ref>, finely shredded</note-ref>');
	i.add(200, 'g carrot<note-ref>, shredded</note-ref>');
	i.add(250, 'g pineapple<note-ref>, diced</note-ref>');
	i.add(150, 'g raisins<notre-ref>, or sultanas</note-ref>');
	
i = new ingredient('Dressing:');
	i.add(3, ' tbsp yellow mustard<note-ref>, note 2</note-ref>');
	i.add(80, 'ml apple cider vinegar');
	i.add(80, 'ml extra virgin olive oil');
	i.add(1, ' tbsp jalape√±o<note-ref>, deseeded, finely minced</note-ref>');
	i.add(0.25, ' cup green onion<note-ref>, finely chopped</note-ref>');
	i.add(0.5, ' tsp cooking salt');
	i.add(0.25, ' tsp black pepper');
	
m = new method('Combine the Dressing:');
	m.add('Shake the dressing ingredients in a jar until combined.');
	m.add('Place all the Slaw ingredients in a large bowl. Pour over Dressing and toss. Leave to wilt for at least 1 hour.');
	m.add('Toss well to coat in the juices & dressing pooled at the bottom of the bowl. Transfer to bowl and serve!');
	
n = new notes();
	n.add('Fresh pineapple is fabulous if you can get your hands on really ripe ones. Else, use canned in juice (not syrup, too sweet).');
	n.add('You want the bright yellow mustard! I use American mustard which is not spicy. Donít use hot English mustard - it will be WAY too spicy! Dijon and other smooth mustards will work as well but the dressing colour wonít have the same tropical, vibrant yellow colour.');
	n.add('To finely chop green onion, finely slice then run your knife through to finely chop. <note-ref>...If you can understand what the hell that means</note-ref>');
	n.add('Keeps well for a day, after this the pineapple tends to get a bit soft (in my opinion) but is still very tasty!');
	n.add('Toss slaw together except the pineapple. Will keep well like this for 2 days in the fridge. Then add the pineapple before serving.');
	
n = new nutrition();
	n.energy = '222cal';
	n.protein.v = '2g';
	n.fat.v = '13g';
	n.sfat.v = '2g';
	n.carbs.v = '28g';
	n.sugar.v = '8g';
	n.fibre.v = '5g';
	n.Fe.v = '1mg';
	n.Na.v = '324mg';
	n.K.v = '473mg';
	n.Ca.v = '58mg';
	n.vitA.v = '7,285IU';
	n.vitC.v = '49mg';
n.show();
	


